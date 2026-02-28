"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { CheckCircle, ShieldCheck, Bot, LineChart, Lock, Loader2, ExternalLink } from "lucide-react";
import { ConnectButton } from "@rainbow-me/rainbowkit";
import { usePublicClient } from "wagmi";
import { FACTORY_ADDRESS, FACTORY_ABI } from "@/contracts/LaunchpadFactory";
import { parseAbiItem } from "viem";

interface LaunchedToken {
    tokenAddress: string;
    creator: string;
    greenfieldURI: string;
    aiTokenType: string;
    pluDurationDays: bigint;
    initialAMMLiquidityBNB: bigint;
    txHash: string;
    blockNumber: bigint;
}

export default function ExploreTokens() {
    const [tokens, setTokens] = useState<LaunchedToken[]>([]);
    const [isLoading, setIsLoading] = useState(true);
    const publicClient = usePublicClient();

    useEffect(() => {
        async function fetchTokensFromChain() {
            if (!publicClient) {
                setIsLoading(false);
                return;
            }
            try {
                // Read REAL TokenLaunched events from the blockchain
                const logs = await publicClient.getLogs({
                    address: FACTORY_ADDRESS,
                    event: parseAbiItem("event TokenLaunched(address indexed tokenAddress, address indexed creator, string greenfieldURI, string aiTokenType, uint256 pluDurationDays, uint256 initialAMMLiquidityBNB)"),
                    fromBlock: BigInt(0),
                    toBlock: "latest",
                });

                const parsedTokens: LaunchedToken[] = logs.map((log) => ({
                    tokenAddress: log.args.tokenAddress || "0x",
                    creator: log.args.creator || "0x",
                    greenfieldURI: log.args.greenfieldURI || "",
                    aiTokenType: log.args.aiTokenType || "",
                    pluDurationDays: log.args.pluDurationDays || BigInt(0),
                    initialAMMLiquidityBNB: log.args.initialAMMLiquidityBNB || BigInt(0),
                    txHash: log.transactionHash,
                    blockNumber: log.blockNumber,
                }));

                setTokens(parsedTokens);
            } catch (error) {
                console.error("Error fetching tokens from chain:", error);
            } finally {
                setIsLoading(false);
            }
        }

        fetchTokensFromChain();
    }, [publicClient]);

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
                            Discover <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-emerald-400">On-Chain</span> Tokens
                        </h1>
                        <p className="text-gray-400 max-w-xl">
                            Every token listed here was deployed via a <strong className="text-green-400">real smart contract transaction</strong> on opBNB Testnet after surviving the Socratic Shark Tank.
                        </p>
                    </div>

                    <div className="flex gap-2">
                        <span className="px-3 py-1 bg-green-500/10 text-green-400 border border-green-500/20 rounded-full text-xs font-bold uppercase tracking-wide flex items-center">
                            <ShieldCheck className="w-3 h-3 mr-1" /> On-Chain
                        </span>
                        <span className="px-3 py-1 bg-blue-500/10 text-blue-400 border border-blue-500/20 rounded-full text-xs font-bold uppercase tracking-wide flex items-center">
                            <Lock className="w-3 h-3 mr-1" /> PLU Locked
                        </span>
                    </div>
                </div>

                {isLoading ? (
                    <div className="border border-gray-800 bg-gray-900/50 rounded-3xl p-16 text-center shadow-xl">
                        <Loader2 className="w-12 h-12 text-blue-500 mx-auto mb-4 animate-spin" />
                        <h2 className="text-xl font-bold text-gray-300">Reading from opBNB Blockchain...</h2>
                        <p className="text-gray-500 mt-2">Fetching TokenLaunched events from the factory contract.</p>
                    </div>
                ) : tokens.length === 0 ? (
                    <div className="border border-gray-800 bg-gray-900/50 rounded-3xl p-16 text-center shadow-xl">
                        <Bot className="w-16 h-16 text-gray-700 mx-auto mb-4" />
                        <h2 className="text-2xl font-bold text-gray-300">The Tank is Empty</h2>
                        <p className="text-gray-500 max-w-md mx-auto mt-2 mb-6">No tokens have been deployed on-chain yet. Be the first to pitch and launch!</p>
                        <Link href="/" className="px-8 py-4 bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-500 hover:to-indigo-500 text-white font-bold rounded-xl text-sm transition-all shadow-[0_0_20px_rgba(37,99,235,0.4)]">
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
                                        <h3 className="text-lg font-black text-white truncate flex-1 mr-2">
                                            {token.tokenAddress.slice(0, 6)}...{token.tokenAddress.slice(-4)}
                                        </h3>
                                        <span className="px-2 py-1 bg-green-500/10 text-green-400 border border-green-500/20 rounded text-xs font-bold">
                                            ON-CHAIN ✓
                                        </span>
                                    </div>
                                    <p className="text-xs text-green-400 flex items-center font-semibold">
                                        <CheckCircle className="w-3 h-3 mr-1" /> Panel Approved & Deployed
                                    </p>
                                </div>

                                <div className="p-6 space-y-4 flex-1">
                                    {/* On-chain data */}
                                    <div className="grid grid-cols-2 gap-4">
                                        <div className="bg-gray-950 p-4 rounded-2xl border border-gray-800">
                                            <span className="text-xs text-gray-500 font-semibold uppercase block mb-1">PLU Lock</span>
                                            <span className="text-lg text-purple-400 font-bold">{(Number(token.pluDurationDays) / 30).toFixed(0)} Months</span>
                                        </div>
                                        <div className="bg-gray-950 p-4 rounded-2xl border border-gray-800">
                                            <span className="text-xs text-gray-500 font-semibold uppercase block mb-1">AMM Seed</span>
                                            <span className="text-lg text-blue-400 font-bold">{Number(token.initialAMMLiquidityBNB) / 1e18} BNB</span>
                                        </div>
                                    </div>

                                    <div className="bg-gray-950 p-4 rounded-2xl border border-gray-800 flex items-center justify-between">
                                        <div>
                                            <span className="text-xs text-gray-500 font-semibold uppercase block mb-1">AI Protocol</span>
                                            <span className="text-sm text-gray-300">{token.aiTokenType}</span>
                                        </div>
                                        <Bot className="w-6 h-6 text-gray-600" />
                                    </div>

                                    {/* Creator */}
                                    <div className="bg-gray-950 p-3 rounded-xl border border-gray-800">
                                        <span className="text-xs text-gray-500 block mb-1">Creator</span>
                                        <span className="text-xs text-gray-400 font-mono">{token.creator.slice(0, 6)}...{token.creator.slice(-4)}</span>
                                    </div>

                                    {/* Greenfield URI */}
                                    <div className="p-4 rounded-xl bg-blue-900/10 border border-blue-500/20">
                                        <p className="text-xs text-blue-300/80 mb-1 font-mono flex items-center">
                                            <ShieldCheck className="w-3 h-3 mr-1" />
                                            Transcript: {token.greenfieldURI}
                                        </p>
                                    </div>
                                </div>

                                <div className="p-4 bg-gray-950 border-t border-gray-800 mt-auto space-y-2">
                                    <a
                                        href={`https://testnet.opbnbscan.com/address/${token.tokenAddress}`}
                                        target="_blank"
                                        className="w-full py-3 bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-500 hover:to-indigo-500 text-white rounded-xl font-bold tracking-wide shadow-lg transition-all flex items-center justify-center text-sm"
                                    >
                                        View on Block Explorer <ExternalLink className="w-4 h-4 ml-2" />
                                    </a>
                                    <a
                                        href={`https://testnet.opbnbscan.com/tx/${token.txHash}`}
                                        target="_blank"
                                        className="w-full py-2 text-center text-xs text-gray-500 hover:text-gray-300 transition-colors block"
                                    >
                                        Tx: {token.txHash.slice(0, 10)}...{token.txHash.slice(-6)}
                                    </a>
                                </div>
                            </div>
                        ))}
                    </div>
                )}
            </div>
        </main>
    );
}
