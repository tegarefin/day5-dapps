'use client';
import { useState } from 'react';
import { useAccount, useConnect, useDisconnect, useReadContract, useWriteContract } from 'wagmi';
import { injected } from 'wagmi/connectors';

const CONTRACT_ADDRESS = '0xD5e5907B2D7D4E11598A3780F8b4f77554DcE4a9';

const SIMPLE_STORAGE_ABI = [
  { inputs: [], name: 'getValue', outputs: [{ type: 'uint256' }], stateMutability: 'view', type: 'function' },
  { inputs: [{ name: '_value', type: 'uint256' }], name: 'setValue', outputs: [], stateMutability: 'nonpayable', type: 'function' }
];

export default function Page() {
  const { address, isConnected } = useAccount();
  const { connect, isPending: isConnecting } = useConnect();
  const { disconnect } = useDisconnect();
  const [inputValue, setInputValue] = useState('');
  const { data: value, isLoading: isReading, refetch } = useReadContract({
    address: CONTRACT_ADDRESS, abi: SIMPLE_STORAGE_ABI, functionName: 'getValue',
  });
  const { writeContract, isPending: isWriting } = useWriteContract();

  const handleSetValue = async () => {
    if (!inputValue) return;
    writeContract({ address: CONTRACT_ADDRESS, abi: SIMPLE_STORAGE_ABI, functionName: 'setValue', args: [BigInt(inputValue)] });
  };

  return (
    <main style={{ padding: '50px', textAlign: 'center', backgroundColor: '#111', color: '#fff', minHeight: '100vh', fontFamily: 'sans-serif' }}>
      <h1>Day 5 - Avalanche dApp</h1>
      <div style={{ border: '1px solid #444', padding: '20px', borderRadius: '10px', display: 'inline-block' }}>
        {!isConnected ? (
          <button onClick={() => connect({ connector: injected() })} style={{ padding: '10px 20px', cursor: 'pointer' }}>
            {isConnecting ? 'Connecting...' : 'Connect Wallet'}
          </button>
        ) : (
          <div>
            <p style={{ fontSize: '12px', color: '#00ff00' }}>Wallet Connected: {address}</p>
            <button onClick={() => disconnect()} style={{ color: '#ff4444', background: 'none', border: 'none', textDecoration: 'underline', cursor: 'pointer' }}>Disconnect</button>
            <hr style={{ margin: '20px 0', borderColor: '#333' }} />
            <p>Stored Value:</p>
            <h2 style={{ fontSize: '40px', margin: '10px 0' }}>{isReading ? '...' : value?.toString() || '0'}</h2>
            <button onClick={() => refetch()} style={{ marginBottom: '20px' }}>Refresh Data</button>
            <div style={{ marginTop: '10px' }}>
              <input type="number" value={inputValue} onChange={(e) => setInputValue(e.target.value)} style={{ padding: '8px', borderRadius: '4px', border: 'none', marginRight: '5px' }} placeholder="Enter new value" />
              <button onClick={handleSetValue} disabled={isWriting} style={{ padding: '8px 15px', backgroundColor: '#0070f3', color: '#fff', border: 'none', borderRadius: '4px', cursor: 'pointer' }}>
                {isWriting ? 'Processing...' : 'Set Value'}
              </button>
            </div>
          </div>
        )}
      </div>
    </main>
  );
}
