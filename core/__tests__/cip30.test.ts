import { describe, it, expect, beforeEach, afterEach, vi } from 'vitest';
import { NetworkType } from '../types';

const REWARD_ADDRESS = 'e0' + 'aa'.repeat(28);

const createWallet = (name: string) => {
  const api = {
    getRewardAddresses: vi.fn(async () => [REWARD_ADDRESS]),
    getUtxos: vi.fn(async () => [`utxo-${name}`]),
    signTx: vi.fn(async () => `witness-set-${name}`),
    submitTx: vi.fn(async () => `tx-id-${name}`),
    cip95: { getPubDRepKey: vi.fn(async () => `drep-key-${name}`) },
  };
  return { api, enable: vi.fn(async () => api) };
};

// Wallet keeps its session in static fields, so every test loads a fresh module.
let Wallet: typeof import('../index').Wallet;
let WalletNotConnectedError: typeof import('../index').WalletNotConnectedError;
let walleta: ReturnType<typeof createWallet>;
let walletb: ReturnType<typeof createWallet>;

const connect = async (walletName: string, extensions?: { cip: number }[]) => {
  const onError = vi.fn();
  await Wallet.connect(
    walletName,
    NetworkType.TESTNET,
    undefined,
    onError,
    extensions,
  );
  expect(onError).not.toHaveBeenCalled();
};

beforeEach(async () => {
  vi.resetModules();
  window.localStorage.clear();
  walleta = createWallet('walleta');
  walletb = createWallet('walletb');
  (window as any).cardano = { walleta, walletb };
  ({ Wallet, WalletNotConnectedError } = await import('../index'));
});

afterEach(() => {
  delete (window as any).cardano;
});

describe('signTx', () => {
  it('returns the witness set and does not sign partially by default', async () => {
    await connect('walleta');

    await expect(Wallet.signTx('84a4')).resolves.toBe('witness-set-walleta');
    expect(walleta.api.signTx).toHaveBeenCalledExactlyOnceWith('84a4', false);
  });

  it('passes partialSign to the wallet', async () => {
    await connect('walleta');

    await Wallet.signTx('84a4', true);

    expect(walleta.api.signTx).toHaveBeenCalledExactlyOnceWith('84a4', true);
  });

  it('passes on the error of the wallet unchanged', async () => {
    await connect('walleta');
    const declined = { code: 2, info: 'user declined to sign tx' };
    walleta.api.signTx.mockRejectedValueOnce(declined);

    await expect(Wallet.signTx('84a4')).rejects.toBe(declined);
  });
});

describe('submitTx', () => {
  it('returns the transaction id', async () => {
    await connect('walleta');

    await expect(Wallet.submitTx('84a4')).resolves.toBe('tx-id-walleta');
    expect(walleta.api.submitTx).toHaveBeenCalledExactlyOnceWith('84a4');
  });

  it('passes on the error of the wallet unchanged', async () => {
    await connect('walleta');
    const failure = { code: 2, info: 'could not send the tx' };
    walleta.api.submitTx.mockRejectedValueOnce(failure);

    await expect(Wallet.submitTx('84a4')).rejects.toBe(failure);
  });
});

describe('getApi', () => {
  it('returns the CIP-30 API of the connected wallet', async () => {
    await connect('walleta');

    const api = await Wallet.getApi();

    await expect(api.getUtxos()).resolves.toEqual(['utxo-walleta']);
  });

  it('gives access to the requested extensions', async () => {
    await connect('walleta', [{ cip: 95 }]);

    const api = await Wallet.getApi();

    expect(walleta.enable).toHaveBeenLastCalledWith({
      extensions: [{ cip: 95 }],
    });
    await expect(api.cip95?.getPubDRepKey()).resolves.toBe('drep-key-walleta');
  });
});

describe('the connected wallet', () => {
  it('is the most recently connected one', async () => {
    await connect('walleta');
    await connect('walletb');

    await expect(Wallet.signTx('84a4')).resolves.toBe('witness-set-walletb');
    expect(walleta.api.signTx).not.toHaveBeenCalled();
  });

  it.each([
    ['getApi', () => Wallet.getApi()],
    ['signTx', () => Wallet.signTx('84a4')],
    ['submitTx', () => Wallet.submitTx('84a4')],
  ])('is required for %s', async (_name, call) => {
    await expect(call()).rejects.toThrow(WalletNotConnectedError);

    await connect('walleta');
    Wallet.disconnect();
    walleta.enable.mockClear();

    await expect(call()).rejects.toThrow(WalletNotConnectedError);
    expect(walleta.enable).not.toHaveBeenCalled();
  });
});
