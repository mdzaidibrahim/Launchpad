"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { ArrowLeft, Rocket, Lock, ExternalLink, Bot, LineChart } from "lucide-react";
import { ConnectButton } from "@rainbow-me/rainbowkit";

export default function Dashboard() {
    const [tokens, setTokens] = useState<any[]>([]);
    const [founder, setFounder] = useState<{ name: string, bio: string } | null>(null);

    useEffect(() => {
        const loadedTokens = JSON.parse(localStorage.getItem('launched_tokens') || '[]');
        setTokens(loadedTokens);

        // Simplistic hack to get just any registered founder from local storage keys
        const lsKeys = Object.keys(localStorage);
        const regKey = lsKeys.find(k => k.startsWith('registered_'));
        if (regKey) {
            setFounder(JSON.parse(localStorage.getItem(regKey) || '{}'));
        }
    }, []);

    return (
        <main className="flex min-h-screen flex-col items-center bg-gray-950 p-6">
            <header className="w-full max-w-6xl flex justify-between items-center py-4 border-b border-gray-800 mb-8">
                <Link href="/" className="flex items-center text-gray-400 hover:text-white transition-colors">
                    <ArrowLeft className="w-4 h-4 mr-2" />
                    Back to Launchpad
                </Link>
                <div className="flex items-center gap-4">
                    {founder && <span className="text-sm font-semibold text-blue-400">{founder.name}'s Dashboard</span>}
                    <ConnectButton />
                </div>
            </header>

            <div className="w-full max-w-6xl space-y-8">
                <div className="flex items-center justify-between">
                    <h1 className="text-3xl font-bold text-white flex items-center gap-3">
                        <Rocket className="text-green-500 w-8 h-8" />
                        Post-Launch Growth Hub
                    </h1>
                </div>

                {tokens.length === 0 ? (
                    <div className="border border-gray-800 bg-gray-900/50 rounded-2xl p-16 text-center shadow-xl">
                        <Bot className="w-16 h-16 text-gray-700 mx-auto mb-4" />
                        <h2 className="text-xl font-bold text-gray-300">No AI Tokens Launched Yet</h2>
                        <p className="text-gray-500 max-w-md mx-auto mt-2 mb-6">Return to the Socratic Shark Tank, defend your token parameters, and deploy your first AI-integrated Smart Contract.</p>
                        <Link href="/" className="px-6 py-3 bg-blue-600 hover:bg-blue-500 text-white font-semibold rounded-xl text-sm transition-colors shadow-[0_0_15px_rgba(37,99,235,0.3)]">
                            Pitch to the Panel
                        </Link>
                    </div>
                ) : (
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                        {tokens.map((token, idx) => (
                            <div key={idx} className="border border-gray-700 bg-gray-900 rounded-2xl overflow-hidden shadow-2xl relative group">
                                {/* Decorative Header */}
                                <div className="h-24 bg-gradient-to-r from-blue-900/40 to-purple-900/40 border-b border-gray-800 p-6 flex flex-col justify-end">
                                    <h3 className="text-xl font-bold text-white tracking-wide">{token.name} <span className="text-sm text-blue-400 opacity-80">${token.symbol}</span></h3>
                                </div>

                                <div className="p-6 space-y-5">

                                    {/* PLU Setup */}
                                    <div className="flex items-start justify-between bg-gray-950/50 p-3 rounded-xl border border-gray-800">
                                        <div>
                                            <span className="text-xs text-purple-400 font-bold uppercase tracking-wider block mb-1">PLU Active</span>
                                            <span className="text-sm text-gray-300">Vesting over {token.pluMonths} Months</span>
                                        </div>
                                        <Lock className="w-6 h-6 text-purple-500/50" />
                                    </div>

                                    {/* AMM Setup */}
                                    <div className="flex items-start justify-between bg-gray-950/50 p-3 rounded-xl border border-gray-800">
                                        <div>
                                            <span className="text-xs text-green-400 font-bold uppercase tracking-wider block mb-1">PancakeSwap V3</span>
                                            <span className="text-sm text-gray-300">Pool Funded: {token.ammConfig} tBNB</span>
                                        </div>
                                        <LineChart className="w-6 h-6 text-green-500/50" />
                                    </div>

                                    {/* AI Mode */}
                                    <div className="flex items-start justify-between bg-gray-950/50 p-3 rounded-xl border border-gray-800">
                                        <div>
                                            <span className="text-xs text-blue-400 font-bold uppercase tracking-wider block mb-1">AI Smart Integration</span>
                                            <span className="text-sm text-gray-300">{token.aiType}</span>
                                        </div>
                                        <Bot className="w-6 h-6 text-blue-500/50" />
                                    </div>
                                </div>

                                <div className="p-4 border-t border-gray-800 bg-gray-950 flex justify-between items-center">
                                    <a href={`https://opbnb-testnet.bscscan.com/address/${token.address}`} target="_blank" className="text-xs text-gray-500 hover:text-blue-400 flex items-center gap-1 transition-colors">
                                        opBNB Explorer <ExternalLink className="w-3 h-3" />
                                    </a>

                                    <button className="text-xs font-semibold px-4 py-2 bg-purple-600/20 text-purple-400 border border-purple-600/50 rounded-lg hover:bg-purple-600/40 transition-colors">
                                        Engage Protocol
                                    </button>
                                </div>
                            </div>
                        ))}
                    </div>
                )}
            </div>
        </main>
    );
}
