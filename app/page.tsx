'use client';

import { WagmiProvider, createConfig } from 'wagmi';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { RainbowKitProvider, ConnectButton, getDefaultWallets } from '@rainbow-me/rainbowkit';
import { http } from 'viem';
import { sepolia } from 'viem/chains';
import { useAccount, useReadContract, useWriteContract } from 'wagmi';
import { Address } from 'viem';
import '@rainbow-me/rainbowkit/styles.css';
import { rabbyWallet } from '@rainbow-me/rainbowkit/wallets';   // ← Added Rabby

const config = createConfig({
  chains: [sepolia],
    transports: { [sepolia.id]: http('https://ethereum-sepolia-rpc.publicnode.com') },
    });

    const queryClient = new QueryClient();

    const CONTRACT_ADDRESS: Address = '0x1BD97895772c9e5Ba4a69Df925aDc4258c56d66b';

    const ABI = [
      { "inputs": [], "name": "count", "outputs": [{ "internalType": "uint256", "name": "", "type": "uint256" }], "stateMutability": "view", "type": "function" },
        { "inputs": [], "name": "increment", "outputs": [], "stateMutability": "nonpayable", "type": "function" },
          { "inputs": [], "name": "decrement", "outputs": [], "stateMutability": "nonpayable", "type": "function" },
            { "inputs": [], "name": "reset", "outputs": [], "stateMutability": "nonpayable", "type": "function" },
              { "inputs": [], "name": "owner", "outputs": [{ "internalType": "address", "name": "", "type": "address" }], "stateMutability": "view", "type": "function" },
              ] as const;

              export default function Home() {
                return (
                    <WagmiProvider config={config}>
                          <QueryClientProvider client={queryClient}>
                                  <RainbowKitProvider>
                                            <div style={{ padding: '40px', maxWidth: '500px', margin: '0 auto', textAlign: 'center', fontFamily: 'system-ui' }}>
                                                        <h1 style={{ fontSize: '28px', marginBottom: '10px' }}>🔢 Counter dApp</h1>
                                                                    <p style={{ color: '#666', marginBottom: '30px' }}>Live on Sepolia</p>
                                                                                <ConnectButton />
                                                                                            <CounterUI />
                                                                                                      </div>
                                                                                                              </RainbowKitProvider>
                                                                                                                    </QueryClientProvider>
                                                                                                                        </WagmiProvider>
                                                                                                                          );
                                                                                                                          }

                                                                                                                          function CounterUI() {
                                                                                                                            const { address } = useAccount();
                                                                                                                              const { writeContract, isPending } = useWriteContract();

                                                                                                                                const { data: count } = useReadContract({
                                                                                                                                    abi: ABI,
                                                                                                                                        address: CONTRACT_ADDRESS,
                                                                                                                                            functionName: 'count',
                                                                                                                                              });

                                                                                                                                                const { data: owner } = useReadContract({
                                                                                                                                                    abi: ABI,
                                                                                                                                                        address: CONTRACT_ADDRESS,
                                                                                                                                                            functionName: 'owner',
                                                                                                                                                              });

                                                                                                                                                                const isOwner = address?.toLowerCase() === owner?.toLowerCase();

                                                                                                                                                                  return (
                                                                                                                                                                      <div style={{ marginTop: '40px' }}>
                                                                                                                                                                            <div style={{ fontSize: '48px', fontWeight: 'bold', margin: '20px 0' }}>
                                                                                                                                                                                    {count !== undefined ? count.toString() : '---'}
                                                                                                                                                                                          </div>

                                                                                                                                                                                                {address ? (
                                                                                                                                                                                                        <>
                                                                                                                                                                                                                  <p style={{ color: isOwner ? '#22c55e' : '#ef4444', fontWeight: '500' }}>
                                                                                                                                                                                                                              {isOwner ? '✅ You are the owner' : '👤 Not the owner'}
                                                                                                                                                                                                                                        </p>

                                                                                                                                                                                                                                                  <div style={{ display: 'flex', gap: '12px', justifyContent: 'center', marginTop: '30px', flexWrap: 'wrap' }}>
                                                                                                                                                                                                                                                              <button onClick={() => writeContract({ abi: ABI, address: CONTRACT_ADDRESS, functionName: 'increment' })} disabled={isPending}>
                                                                                                                                                                                                                                                                            Increment
                                                                                                                                                                                                                                                                                        </button>
                                                                                                                                                                                                                                                                                                    <button onClick={() => writeContract({ abi: ABI, address: CONTRACT_ADDRESS, functionName: 'decrement' })} disabled={isPending}>
                                                                                                                                                                                                                                                                                                                  Decrement
                                                                                                                                                                                                                                                                                                                              </button>
                                                                                                                                                                                                                                                                                                                                          <button onClick={() => writeContract({ abi: ABI, address: CONTRACT_ADDRESS, functionName: 'reset' })} disabled={isPending}>
                                                                                                                                                                                                                                                                                                                                                        Reset
                                                                                                                                                                                                                                                                                                                                                                    </button>
                                                                                                                                                                                                                                                                                                                                                                              </div>
                                                                                                                                                                                                                                                                                                                                                                                      </>
                                                                                                                                                                                                                                                                                                                                                                                            ) : (
                                                                                                                                                                                                                                                                                                                                                                                                    <p style={{ marginTop: '30px', color: '#888' }}>Connect your wallet to interact</p>
                                                                                                                                                                                                                                                                                                                                                                                                          )}
                                                                                                                                                                                                                                                                                                                                                                                                              </div>
                                                                                                                                                                                                                                                                                                                                                                                                                );
                                                                                                                                                                                                                                                                                                                                                                                                                }