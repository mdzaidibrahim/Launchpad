"use client";

import { useState, useEffect } from "react";
import { Loader2, CheckCircle2, Bot, Lock, Code2, Plus } from "lucide-react";
import { useWriteContract, useWaitForTransactionReceipt } from "wagmi";
import { parseEther } from "viem";
import { FACTORY_ADDRESS, FACTORY_ABI } from "@/contracts/LaunchpadFactory";

export function LaunchModal({ aiRecommendations, onClose }: { aiRecommendations: { plu: number; amm: number }; onClose: () => void }) {
    const [step, setStep] = useState(0); // 0 = Config, 1 = Signing, 2 = Mining, 3 = Deployed
    const [tokenName, setTokenName] = useState("My Socratic Token");
    const [tokenSymbol, setTokenSymbol] = useState("SOC");

    // Read-only Contract Configs dictated by AI
    const pluMonths = aiRecommendations.plu;
    const ammPercent = aiRecommendations.amm;
    const [aiType, setAiType] = useState("Claude-Inspired Autonomous");

    // REAL wagmi contract write hook
    const { data: txHash, writeContract, isPending: isSigning, error: writeError } = useWriteContract();

    // Wait for the transaction to be mined
    const { isLoading: isMining, isSuccess: isConfirmed, data: receipt } = useWaitForTransactionReceipt({
        hash: txHash,
    });

    // Watch for state transitions
    useEffect(() => {
        if (isSigning) setStep(1);
        if (isMining) setStep(2);
        if (isConfirmed) setStep(3);
    }, [isSigning, isMining, isConfirmed]);

    const handleDeploy = () => {
        // Convert PLU months to days for the smart contract
        const pluDays = BigInt(pluMonths * 30);

        // REAL smart contract call — this triggers MetaMask!
        writeContract({
            address: FACTORY_ADDRESS,
            abi: FACTORY_ABI,
            functionName: "deployToken",
            args: [
                tokenName,                          // name
                tokenSymbol,                        // symbol
                BigInt(100_000_000),                 // totalSupply (100M)
                BigInt(200),                         // buyTax (2% = 200 basis points)
                BigInt(200),                         // sellTax (2%)
                "gnfd://socratic-launchpad/demo",    // greenfieldTranscriptURI
                aiType,                              // aiTokenType
                pluDays,                             // pluDurationDays
            ],
            value: parseEther("0.001"),              // Small amount of tBNB for AMM seed
        });
    };

    // Get the token address from the transaction receipt logs
    const deployedTokenAddress = receipt?.logs?.[0]?.topics?.[1]
        ? `0x${receipt.logs[0].topics[1].slice(26)}`
        : null;

    return (
        <div className="fixed inset-0 bg-black/80 flex items-center justify-center z-50 backdrop-blur-md p-4">
            <div className="bg-gray-900 border border-gray-700 rounded-3xl w-full max-w-xl overflow-hidden shadow-2xl">
                <div className="p-6 border-b border-gray-800 bg-gray-950">
                    <h2 className="text-xl font-bold text-white flex items-center">
                        <RocketIcon className="w-5 h-5 text-green-500 mr-2" />
                        Launch on opBNB (REAL)
                    </h2>
                    <p className="text-sm text-gray-400 mt-2">
                        This will trigger a <strong className="text-yellow-400">real MetaMask transaction</strong> on opBNB Testnet.
                    </p>
                </div>

                <div className="p-8 flex flex-col items-center space-y-6">

                    {/* STEP 0: Configuration Form */}
                    {step === 0 && (
                        <div className="w-full space-y-5 animate-in fade-in zoom-in duration-300">
                            {/* Token Name & Symbol */}
                            <div className="grid grid-cols-2 gap-4">
                                <div className="bg-gray-800/50 p-4 rounded-xl border border-gray-700">
                                    <label className="text-xs font-semibold text-gray-400 mb-1 block">Token Name</label>
                                    <input
                                        type="text"
                                        value={tokenName}
                                        onChange={e => setTokenName(e.target.value)}
                                        className="w-full bg-gray-950 border border-gray-700 rounded-lg px-3 py-2 text-white text-sm"
                                    />
                                </div>
                                <div className="bg-gray-800/50 p-4 rounded-xl border border-gray-700">
                                    <label className="text-xs font-semibold text-gray-400 mb-1 block">Symbol</label>
                                    <input
                                        type="text"
                                        value={tokenSymbol}
                                        onChange={e => setTokenSymbol(e.target.value.toUpperCase())}
                                        maxLength={5}
                                        className="w-full bg-gray-950 border border-gray-700 rounded-lg px-3 py-2 text-white text-sm"
                                    />
                                </div>
                            </div>

                            {/* AMM — AI Locked */}
                            <div className="bg-gray-800/50 p-4 rounded-xl border border-gray-700">
                                <label className="flex items-center text-sm font-semibold text-blue-400 mb-2">
                                    <Plus className="w-4 h-4 mr-1" /> AI-Dictated AMM Liquidity (%)
                                </label>
                                <p className="text-xs text-gray-400 mb-3">Locked by the AI panel based on your pitch.</p>
                                <input type="number" value={ammPercent} readOnly className="w-full bg-gray-950 border border-gray-800 rounded-lg px-3 py-2 text-gray-400 text-sm cursor-not-allowed" />
                            </div>

                            {/* PLU — AI Locked */}
                            <div className="bg-gray-800/50 p-4 rounded-xl border border-gray-700">
                                <label className="flex items-center text-sm font-semibold text-purple-400 mb-2">
                                    <Lock className="w-4 h-4 mr-1" /> AI-Dictated PLU Lock
                                </label>
                                <p className="text-xs text-gray-400 mb-3">Vesting schedule locked by the AI panel.</p>
                                <input type="text" value={`${pluMonths} Months`} readOnly className="w-full bg-gray-950 border border-gray-800 rounded-lg px-3 py-2 text-gray-400 text-sm cursor-not-allowed" />
                            </div>

                            {/* AI Type — User Selectable */}
                            <div className="bg-gray-800/50 p-4 rounded-xl border border-gray-700">
                                <label className="flex items-center text-sm font-semibold text-green-400 mb-2">
                                    <Bot className="w-4 h-4 mr-1" /> AI Token Personality
                                </label>
                                <select value={aiType} onChange={e => setAiType(e.target.value)} className="w-full bg-gray-950 border border-gray-700 rounded-lg px-3 py-2 text-white text-sm">
                                    <option value="Claude-Inspired Autonomous">Claude-Inspired Smart Protocol</option>
                                    <option value="Grok-Inspired Social Agent">Grok-Inspired Social Agent</option>
                                    <option value="Classic Utility">Classic Utility (No AI)</option>
                                </select>
                            </div>

                            {/* Cost Warning */}
                            <div className="bg-yellow-500/10 border border-yellow-500/30 rounded-xl p-3 text-xs text-yellow-300">
                                ⚠️ This will cost ~0.001 tBNB in gas. Make sure your wallet has testnet BNB.
                            </div>

                            <button
                                onClick={handleDeploy}
                                disabled={isSigning}
                                className="w-full mt-4 py-3 cursor-pointer bg-gradient-to-r from-green-500 to-emerald-600 hover:from-green-400 hover:to-emerald-500 text-white rounded-xl font-bold tracking-wide shadow-lg transition-all disabled:opacity-50 flex items-center justify-center"
                            >
                                <Code2 className="w-5 h-5 mr-2" />
                                Deploy to opBNB (Real Transaction)
                            </button>
                        </div>
                    )}

                    {/* STEP 1: Waiting for MetaMask signature */}
                    {step === 1 && (
                        <div className="text-center w-full animate-in fade-in duration-300 space-y-4">
                            <Loader2 className="w-12 h-12 animate-spin text-yellow-500 mx-auto" />
                            <h3 className="text-xl font-bold text-white">Confirm in MetaMask</h3>
                            <p className="text-sm text-gray-400">Check your MetaMask popup and approve the transaction.</p>
                        </div>
                    )}

                    {/* STEP 2: Transaction mining */}
                    {step === 2 && (
                        <div className="text-center w-full animate-in fade-in duration-300 space-y-4">
                            <Loader2 className="w-12 h-12 animate-spin text-blue-500 mx-auto" />
                            <h3 className="text-xl font-bold text-white">Deploying on opBNB...</h3>
                            <p className="text-sm text-gray-400">Transaction submitted! Waiting for block confirmation.</p>
                            {txHash && (
                                <a href={`https://testnet.opbnbscan.com/tx/${txHash}`} target="_blank" className="text-xs text-blue-400 underline">
                                    View on Explorer →
                                </a>
                            )}
                        </div>
                    )}

                    {/* STEP 3: Deployed! */}
                    {step === 3 && (
                        <div className="text-center w-full animate-in zoom-in duration-500 space-y-6">
                            <div className="w-24 h-24 bg-gradient-to-br from-green-400 to-emerald-600 rounded-full flex items-center justify-center mb-6 mx-auto shadow-[0_0_30px_rgba(34,197,94,0.4)]">
                                <CheckCircle2 className="w-12 h-12 text-gray-900" />
                            </div>
                            <h3 className="text-2xl font-bold text-white">🎉 Token Deployed on opBNB!</h3>

                            {deployedTokenAddress && (
                                <div className="bg-gray-800 p-4 rounded-xl border border-green-500/30 text-left space-y-2">
                                    <p className="text-xs text-gray-400">Token Contract Address:</p>
                                    <p className="text-sm text-green-400 font-mono break-all">{deployedTokenAddress}</p>
                                    <a href={`https://testnet.opbnbscan.com/address/${deployedTokenAddress}`} target="_blank" className="text-xs text-blue-400 underline">
                                        View on Block Explorer →
                                    </a>
                                </div>
                            )}

                            {txHash && (
                                <div className="bg-gray-800 p-4 rounded-xl border border-gray-700 text-left space-y-2">
                                    <p className="text-xs text-gray-400">Transaction Hash:</p>
                                    <p className="text-xs text-gray-300 font-mono break-all">{txHash}</p>
                                </div>
                            )}

                            <div className="flex gap-4 w-full">
                                <button onClick={onClose} className="flex-1 py-3 bg-gray-800 hover:bg-gray-700 text-gray-300 rounded-xl font-semibold transition-colors">
                                    Back to Chat
                                </button>
                                <a href="/explore" className="flex-1 py-3 bg-blue-600 hover:bg-blue-500 text-white rounded-xl font-semibold text-center transition-colors">
                                    Explore Tokens
                                </a>
                            </div>
                        </div>
                    )}

                    {/* Error display */}
                    {writeError && (
                        <div className="w-full bg-red-500/10 border border-red-500/30 rounded-xl p-4 text-sm text-red-400">
                            <strong>Error:</strong> {writeError.message.slice(0, 200)}
                        </div>
                    )}

                </div>
            </div>
        </div>
    );
}

// Inline Rocket icon
function RocketIcon(props: React.SVGProps<SVGSVGElement>) {
    return (
        <svg {...props} xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M4.5 16.5c-1.5 1.26-2 5-2 5s3.74-.5 5-2c.71-.84.7-2.13-.09-2.91a2.18 2.18 0 0 0-2.91-.09z" /><path d="m12 15-3-3a22 22 0 0 1 2-3.95A12.88 12.88 0 0 1 22 2c0 2.72-.78 7.5-6 11a22.35 22.35 0 0 1-4 2z" /><path d="M9 12H4s.55-3.03 2-4c1.62-1.08 5 0 5 0" /><path d="M12 15v5s3.03-.55 4-2c1.08-1.62 0-5 0-5" /></svg>
    );
}
