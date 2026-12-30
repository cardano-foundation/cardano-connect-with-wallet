import { describe, it, expect, beforeEach, afterEach, vi } from 'vitest';
import { NetworkType } from '../types';
import { decodeHexAddress } from '../utils';

const ADDRESS_A = 'e0' + 'aa'.repeat(28);
const ADDRESS_B = 'e0' + 'bb'.repeat(28);

const createWallet = (name: string, rewardAddress: string) => {
  const api = {
    getRewardAddresses: vi.fn(async () => [rewardAddress]),
    signData: vi.fn(async () => ({
      signature: `signature-${name}`,
      key: `key-${name}`,
    })),
  };
  return { api, enable: vi.fn(async () => api) };
};

// Wallet keeps its session in static fields, so every test loads a fresh module.
let Wallet: typeof import('../index').Wallet;
let walleta: ReturnType<typeof createWallet>;
let walletb: ReturnType<typeof createWallet>;

const connect = async (walletName: string) => {
  const onError = vi.fn();
  await Wallet.connect(walletName, NetworkType.TESTNET, undefined, onError);
  expect(onError).not.toHaveBeenCalled();
};

beforeEach(async () => {
  vi.resetModules();
  window.localStorage.clear();
  walleta = createWallet('walleta', ADDRESS_A);
  walletb = createWallet('walletb', ADDRESS_B);
  (window as any).cardano = { walleta, walletb, typhoncip30: walletb };
  ({ Wallet } = await import('../index'));
});

afterEach(() => {
  delete (window as any).cardano;
});

// --------------------------------------------------------------------------
// Signing from an observer while the session changes
// --------------------------------------------------------------------------
describe('signing from a session observer', () => {
  it.each(['stakeAddress', 'enabledWallet', 'lastConnectedWallet'])(
    'uses the newly selected wallet when "%s" fires during a wallet switch',
    async (event) => {
      await connect('walleta');
      walleta.enable.mockClear();

      const signed: Array<Promise<void>> = [];
      const onSignMessage = vi.fn();
      Wallet.addEventListener(event, () => {
        signed.push(Wallet.signMessage('challenge', onSignMessage));
      });

      await connect('walletb');
      await Promise.all(signed);

      expect(signed).toHaveLength(1);
      expect(walleta.enable).not.toHaveBeenCalled();
      expect(walleta.api.signData).not.toHaveBeenCalled();
      expect(walletb.api.signData).toHaveBeenCalledTimes(1);
      expect(onSignMessage.mock.calls[0].slice(0, 2)).toEqual([
        'signature-walletb',
        'key-walletb',
      ]);
    },
  );

  it.each([
    'stakeAddress',
    'enabledWallet',
    'enabled',
    'connected',
    'lastConnectedWallet',
  ])('signs when "%s" fires on the first connect', async (event) => {
    const signed: Array<Promise<void>> = [];
    Wallet.addEventListener(event, () => {
      signed.push(Wallet.signMessage('challenge'));
    });

    await connect('walletb');
    await Promise.all(signed);

    expect(signed).toHaveLength(1);
    expect(walletb.api.signData).toHaveBeenCalledTimes(1);
  });
});

// --------------------------------------------------------------------------
// Session state visible to observers
// --------------------------------------------------------------------------
describe('session state visible to observers', () => {
  it.each([
    ['walletb', 'walletb', 'walletb'],
    ['typhon', 'typhoncip30', 'typhon'],
  ])(
    'is complete for every observer when switching to %s',
    async (walletName, enabledWallet, lastConnectedWallet) => {
      (window as any).cardano.typhon = walletb;
      await connect('walleta');

      const snapshots: Array<unknown> = [];
      for (const event of [
        'stakeAddress',
        'enabledWallet',
        'lastConnectedWallet',
      ]) {
        Wallet.addEventListener(event, () => {
          snapshots.push({
            stakeAddress: Wallet.stakeAddressObserver.get(),
            enabledWallet: Wallet.enabledWalletObserver.get(),
            enabled: Wallet.enabledObserver.get(),
            connected: Wallet.isConnected.get(),
            lastConnectedWallet: Wallet.lastConnectedWallet.get(),
            stored: window.localStorage.getItem('cf-last-connected-wallet'),
          });
        });
      }

      await connect(walletName);

      expect(snapshots).toEqual(
        Array(3).fill({
          stakeAddress: decodeHexAddress(ADDRESS_B),
          enabledWallet,
          enabled: true,
          connected: true,
          lastConnectedWallet,
          stored: lastConnectedWallet,
        }),
      );
    },
  );

  it('does not notify observers again when the same wallet reconnects', async () => {
    await connect('walleta');
    const observer = vi.fn();
    for (const event of ['stakeAddress', 'enabledWallet', 'enabled']) {
      Wallet.addEventListener(event, observer);
    }

    await connect('walleta');

    expect(observer).not.toHaveBeenCalled();
  });

  it('stays disconnected when an observer disconnects', async () => {
    Wallet.addEventListener('enabledWallet', (walletName) => {
      if (walletName) Wallet.disconnect();
    });

    await connect('walletb');

    expect(Wallet.enabledObserver.get()).toBe(false);
    expect(Wallet.isConnected.get()).toBe(false);
    expect(Wallet.enabledWalletObserver.get()).toBeNull();
    expect(Wallet.lastConnectedWallet.get()).toBe('');
    expect(window.localStorage.getItem('cf-last-connected-wallet')).toBeNull();
    expect(window.localStorage.getItem('cf-wallet-connected')).toBeNull();
  });
});

// --------------------------------------------------------------------------
// signMessage callback
// --------------------------------------------------------------------------
describe('signMessage', () => {
  it('passes the address used for signing to the callback', async () => {
    await connect('walletb');
    const onSignMessage = vi.fn();

    await Wallet.signMessage('challenge', onSignMessage);

    expect(walletb.api.signData).toHaveBeenCalledWith(
      ADDRESS_B,
      '6368616c6c656e6765',
    );
    expect(onSignMessage).toHaveBeenCalledExactlyOnceWith(
      'signature-walletb',
      'key-walletb',
      decodeHexAddress(ADDRESS_B),
    );
  });

  it.each([
    ['a line break', 'a\nb', '610a62'],
    ['an accent', 'é', 'c3a9'],
    ['Greek letters', 'Γειά', 'ce93ceb5ceb9ceac'],
    ['an emoji', '🎉', 'f09f8e89'],
  ])('encodes %s as UTF-8', async (_name, message, payload) => {
    await connect('walletb');

    await Wallet.signMessage(message);

    expect(walletb.api.signData).toHaveBeenCalledWith(ADDRESS_B, payload);
  });
});
