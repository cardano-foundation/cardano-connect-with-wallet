import React, { useState } from 'react';
import { NetworkType } from '@cardano-foundation/cardano-connect-with-wallet-core';
import useCardano from './useCardano';

// Calls the hook from a component, because Playwright cannot mount hooks.
const UseCardanoHarness = () => {
  const { connect, getApi, signTx, submitTx } = useCardano({
    limitNetwork: NetworkType.TESTNET,
  });
  const [result, setResult] = useState('');

  const show = (call: Promise<unknown>) =>
    call.then(
      (value) => setResult(JSON.stringify(value)),
      (error) => setResult(error.name ?? JSON.stringify(error)),
    );

  return (
    <div>
      <button onClick={() => connect('eternl', () => setResult('connected'))}>
        connect
      </button>
      <button onClick={() => show(signTx('84a4', true))}>signTx</button>
      <button onClick={() => show(submitTx('84a4'))}>submitTx</button>
      <button onClick={() => show(getApi().then((api) => api.getUtxos()))}>
        getUtxos
      </button>
      <output>{result}</output>
    </div>
  );
};

export default UseCardanoHarness;
