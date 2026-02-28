"use client";

import { WagmiProvider, createConfig, http } from "wagmi";
import { opBNBTestnet } from "wagmi/chains";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { RainbowKitProvider, getDefaultConfig } from "@rainbow-me/rainbowkit";
import '@rainbow-me/rainbowkit/styles.css';

const config = getDefaultConfig({
    appName: 'Socratic Shark Tank',
    projectId: 'YOUR_PROJECT_ID',
    chains: [opBNBTestnet],
    transports: {
        [opBNBTestnet.id]: http("https://opbnb-testnet-rpc.bnbchain.org"),
    },
});

const queryClient = new QueryClient();

export function Web3Provider({ children }: { children: React.ReactNode }) {
    return (
        <WagmiProvider config={config}>
            <QueryClientProvider client={queryClient}>
                <RainbowKitProvider>
                    {children}
                </RainbowKitProvider>
            </QueryClientProvider>
        </WagmiProvider>
    );
}
