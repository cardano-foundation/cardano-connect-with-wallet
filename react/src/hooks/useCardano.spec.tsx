import { test, expect } from '@playwright/experimental-ct-react';
import React from 'react';
import UseCardanoHarness from './UseCardanoHarness';

test.beforeEach(async ({ page }) => {
  await page.evaluate(() => (window as any).__resetWallet__?.());
});

async function injectMockWallet(page: any) {
  await page.evaluate(() => {
    const api = {
      getRewardAddresses: async () => [
        'e0b83abf370a14870fdfd6ccb35f8b3e62a68e465ed1e096c5a6f5b9d6',
      ],
      getUtxos: async () => ['utxo'],
      signTx: async (tx: string, partialSign: boolean) =>
        `signed ${tx} ${partialSign}`,
      submitTx: async () => {
        throw { code: 2, info: 'could not send the tx' };
      },
    };
    (window as any).cardano = { eternl: { enable: async () => api } };
  });
}

test('signTx, submitTx and getApi use the connected wallet', async ({
  mount,
  page,
}) => {
  const component = await mount(<UseCardanoHarness />);
  await injectMockWallet(page);
  const click = (name: string) =>
    component.getByRole('button', { name, exact: true }).click();
  const output = component.locator('output');

  await click('connect');
  await expect(output).toHaveText('connected');

  await click('signTx');
  await expect(output).toHaveText('"signed 84a4 true"');

  await click('submitTx');
  await expect(output).toHaveText('{"code":2,"info":"could not send the tx"}');

  await click('getUtxos');
  await expect(output).toHaveText('["utxo"]');
});

test('signTx rejects when no wallet is connected', async ({ mount }) => {
  const component = await mount(<UseCardanoHarness />);

  await component.getByRole('button', { name: 'signTx', exact: true }).click();

  await expect(component.locator('output')).toHaveText(
    'WalletNotConnectedError',
  );
});
