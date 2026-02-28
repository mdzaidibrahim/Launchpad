"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { ArrowLeft, CheckCircle, ShieldCheck, ExternalLink, Bot, LineChart, Lock } from "lucide-react";
import { ConnectButton } from "@rainbow-me/rainbowkit";

export default function ExploreTokens() {
    const [tokens, setTokens] = useState<any[]>([]);

    useEffect(() => {
        // Mimic fetching from The Graph / Smart Contract / BNB Greenfield
        const loadedTokens = JSON.parse(localStorage.getItem('launched_tokens') || '[]');
        setTokens(loadedTokens);
    }, []);

    return (
        <main className="flex min-h-screen flex-col items-center bg-gray-950 p-6">
            <header className="w-full max-w-6xl flex justify-between items-center py-4 border-b border-gray-800 mb-8">
                <div className="flex items-center gap-6">
                    <Link href="/" className="text-xl font-black italic tracking-tighter text-white mr-4">
                        SOCRATIC<span className="text-blue-500">.🦈</span>
                    </Link>
                    <Link href="/" className="text-sm font-semibold text-gray-500 hover:text-white transition-colors">
                        Launch a Token
                    </Link>
                    <Link href="/explore" className="text-sm font-semibold text-blue-400">
                        Explore Tokens
                    </Link>
                </div>
                <div className="flex items-center gap-4">
                    <ConnectButton />
                </div>
            </header>

            <div className="w-full max-w-6xl space-y-8">
                <div className="flex flex-col md:flex-row items-start md:items-end justify-between gap-4">
                    <div>
                        <h1 className="text-4xl font-bold text-white mb-2">
                            Discover <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-emerald-400">AI-Verified</span> Tokens
                        </h1>
                        <p className="text-gray-400 max-w-xl">
                            Every token here survived the Socratic Shark Tank. Read their immutable AI audit transcripts from BNB Greenfield and trade safely with locked PLU and guaranteed AMM liquidity on opBNB.
                        </p>
                    </div>

                    <div className="flex gap-2">
                        <span className="px-3 py-1 bg-green-500/10 text-green-400 border border-green-500/20 rounded-full text-xs font-bold uppercase tracking-wide flex items-center">
                            <ShieldCheck className="w-3 h-3 mr-1" /> Audited
                        </span>
                        <span className="px-3 py-1 bg-blue-500/10 text-blue-400 border border-blue-500/20 rounded-full text-xs font-bold uppercase tracking-wide flex items-center">
                            <Lock className="w-3 h-3 mr-1" /> PLU Locked
                        </span>
                    </div>
                </div>

                {tokens.length === 0 ? (
                    <div className="border border-gray-800 bg-gray-900/50 rounded-3xl p-16 text-center shadow-xl">
                        <Bot className="w-16 h-16 text-gray-700 mx-auto mb-4" />
                        <h2 className="text-2xl font-bold text-gray-300">The Tank is Empty</h2>
                        <p className="text-gray-500 max-w-md mx-auto mt-2 mb-6">No tokens have yet survived the Socratic panel's rigorous interrogation.</p>
                        <Link href="/" className="px-8 py-4 bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-500 hover:to-indigo-500 text-white font-bold rounded-xl text-sm transition-all shadow-[0_0_20px_rgba(37,99,235,0.4)] hover:shadow-[0_0_30px_rgba(37,99,235,0.6)]">
                            Be the First to Launch
                        </Link>
                    </div>
                ) : (
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                        {tokens.map((token, idx) => (
                            <div key={idx} className="border border-gray-800 bg-gray-900 rounded-3xl overflow-hidden shadow-2xl relative flex flex-col hover:border-blue-500/50 transition-colors group">
                                {/* Header */}
                                <div className="p-6 pb-4 border-b border-gray-800">
                                    <div className="flex justify-between items-start mb-2">
                                        <h3 className="text-2xl font-black text-white">{token.name}</h3>
                                        <span className="px-2 py-1 bg-gray-800 text-gray-300 rounded text-xs font-bold uppercase">${token.symbol}</span>
                                    </div>
                                    <p className="text-xs text-green-400 flex items-center font-semibold">
                                        <CheckCircle className="w-3 h-3 mr-1" /> Panel Approved
                                    </p>
                                </div>

                                <div className="p-6 space-y-4 flex-1">
                                    {/* Security Stats dictated by AI */}
                                    <div className="grid grid-cols-2 gap-4">
                                        <div className="bg-gray-950 p-4 rounded-2xl border border-gray-800">
                                            <span className="text-xs text-gray-500 font-semibold uppercase block mb-1">PLU Lock</span>
                                            <span className="text-lg text-purple-400 font-bold">{token.pluMonths} Months</span>
                                        </div>
                                        <div className="bg-gray-950 p-4 rounded-2xl border border-gray-800">
                                            <span className="text-xs text-gray-500 font-semibold uppercase block mb-1">AMM Pool</span>
                                            <span className="text-lg text-blue-400 font-bold">{token.ammConfig}%</span>
                                        </div>
                                    </div>

                                    <div className="bg-gray-950 p-4 rounded-2xl border border-gray-800 flex items-center justify-between">
                                        <div>
                                            <span className="text-xs text-gray-500 font-semibold uppercase block mb-1">AI Protocol</span>
                                            <span className="text-sm text-gray-300">{token.aiType}</span>
                                        </div>
                                        <Bot className="w-6 h-6 text-gray-600" />
                                    </div>

                                    {/* Fake Transcript View */}
                                    <div className="mt-4 p-4 rounded-xl bg-blue-900/10 border border-blue-500/20">
                                        <p className="text-xs text-blue-300/80 mb-2 font-mono flex items-center">
                                            <ShieldCheck className="w-3 h-3 mr-1" />
                                            Greenfield URI: {token.uri}
                                        </p>
                                        <button className="text-sm text-blue-400 font-semibold hover:text-blue-300 transition-colors underline decoration-blue-500/30 underline-offset-4">
                                            Read AI Audit Transcript
                                        </button>
                                    </div>
                                </div>

                                <div className="p-4 bg-gray-950 border-t border-gray-800 mt-auto">
                                    <button className="w-full py-4 bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-500 hover:to-indigo-500 text-white rounded-xl font-bold tracking-wide shadow-lg transition-all flex items-center justify-center">
                                        Trade on PancakeSwap <LineChart className="w-5 h-5 ml-2" />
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
