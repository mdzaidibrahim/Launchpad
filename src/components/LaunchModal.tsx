"use client";

import { useState } from "react";
import { Loader2, CheckCircle2, Bot, Lock, Code2, Plus } from "lucide-react";

export function LaunchModal({ aiRecommendations, onClose }: { transcript?: unknown[]; aiRecommendations: { plu: number; amm: number }; onClose: () => void }) {
    const [step, setStep] = useState(0); // 0 = Config, 1 = Uploading, 2 = Ready, 3 = Deploying, 4 = Deployed
    const [uri, setUri] = useState("");

    // Read-only Contract Configs dictated by AI
    const pluMonths = aiRecommendations.plu.toString();
    const ammConfig = aiRecommendations.amm.toString(); // Using the AI recommended percent
    const [aiType, setAiType] = useState("Claude-Inspired Autonomous");

    const handleStartLaunch = () => setStep(1);

    const handleUpload = async () => {
        // Mock Greenfield Upload
        setTimeout(() => {
            setUri("gnfd://socratic-launchpad/transcript.json");
            setStep(2); // Ready to deploy
        }, 2000);
    };

    const handleDeploy = async () => {
        setStep(3); // Deploying
        // Mock opBNB Factory execution
        setTimeout(() => {
            // Mock saving deployment data to localStorage for the dashboard
            const tokenDb = JSON.parse(localStorage.getItem('launched_tokens') || '[]');
            tokenDb.push({
                name: "My Socratic Token", // In real life, extract this from chat context or inputs
                symbol: "SOC",
                address: "0xMockSocraticTokenAddress999",
                pluMonths,
                ammConfig,
                aiType,
                uri,
                launchedAt: Date.now()
            });
            localStorage.setItem('launched_tokens', JSON.stringify(tokenDb));

            setStep(4); // Deployed
        }, 3000);
    };

    // Auto trigger upload once step 1 starts
    if (step === 1 && !uri) {
        handleUpload();
    }

    return (
        <div className="fixed inset-0 bg-black/80 flex items-center justify-center z-50 backdrop-blur-md p-4">
            <div className="bg-gray-900 border border-gray-700 rounded-3xl w-full max-w-xl overflow-hidden shadow-2xl">
                <div className="p-6 border-b border-gray-800 bg-gray-950">
                    <h2 className="text-xl font-bold text-white flex items-center">
                        <Rocket className="w-5 h-5 text-green-500 mr-2" />
                        Launch Initialization
                    </h2>
                    <p className="text-sm text-gray-400 mt-2">
                        The panel approved. Now configure your AMM liquidity, Progressive Liquidity Unlocks (PLU), and AI Type.
                    </p>
                </div>

                <div className="p-8 flex flex-col items-center space-y-6">

                    {/* STEP 0: Configuration Form */}
                    {step === 0 && (
                        <div className="w-full space-y-5 animate-in fade-in zoom-in duration-300">
                            {/* AMM Customizer */}
                            <div className="bg-gray-800/50 p-4 rounded-xl border border-gray-700">
                                <label className="flex items-center text-sm font-semibold text-blue-400 mb-2">
                                    <Plus className="w-4 h-4 mr-1" /> AI-Dictated Initial AMM Liquidity (%)
                                </label>
                                <p className="text-xs text-gray-400 mb-3">The AI panel has locked this based on your pitch.</p>
                                <input
                                    type="number"
                                    value={ammConfig}
                                    readOnly
                                    className="w-full bg-gray-950 border border-gray-800 rounded-lg px-3 py-2 text-gray-400 text-sm cursor-not-allowed"
                                />
                            </div>

                            {/* PLU Config */}
                            <div className="bg-gray-800/50 p-4 rounded-xl border border-gray-700">
                                <label className="flex items-center text-sm font-semibold text-purple-400 mb-2">
                                    <Lock className="w-4 h-4 mr-1" /> AI-Dictated Progressive Liquidity Unlock (PLU)
                                </label>
                                <p className="text-xs text-gray-400 mb-3">The AI panel has locked your vesting schedule.</p>
                                <input
                                    type="text"
                                    value={`${pluMonths} Months`}
                                    readOnly
                                    className="w-full bg-gray-950 border border-gray-800 rounded-lg px-3 py-2 text-gray-400 text-sm cursor-not-allowed"
                                />
                            </div>

                            {/* AI Token Type */}
                            <div className="bg-gray-800/50 p-4 rounded-xl border border-gray-700">
                                <label className="flex items-center text-sm font-semibold text-green-400 mb-2">
                                    <Bot className="w-4 h-4 mr-1" /> AI Token Personality
                                </label>
                                <p className="text-xs text-gray-400 mb-3">The underlying smart system embedded in the token metadata.</p>
                                <select
                                    value={aiType}
                                    onChange={e => setAiType(e.target.value)}
                                    className="w-full bg-gray-950 border border-gray-700 rounded-lg px-3 py-2 text-white text-sm"
                                >
                                    <option value="Claude-Inspired Autonomous">Claude-Inspired Smart Protocol</option>
                                    <option value="Grok-Inspired Social Agent">Grok-Inspired Social Agent</option>
                                    <option value="Classic Utility">Classic Utility (No AI)</option>
                                </select>
                            </div>

                            <button
                                onClick={handleStartLaunch}
                                className="w-full mt-4 py-3 cursor-pointer bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-500 hover:to-indigo-500 text-white rounded-xl font-bold tracking-wide shadow-lg transition-all"
                            >
                                Confirm & Finalize
                            </button>
                        </div>
                    )}

                    {/* Steps 1 & 2: Upload to Greenfield */}
                    {(step === 1 || step === 2) && (
                        <div className="text-center w-full animate-in fade-in duration-300">
                            <p className="text-sm text-gray-300 mb-6">
                                Uploading your promises and contract specs to BNB Greenfield decentralised storage to act as the ultimate source of truth...
                            </p>

                            <div className={`p-4 rounded-xl flex items-center justify-center border ${step === 2 ? 'bg-green-500/10 border-green-500/30' : 'bg-gray-800/50 border-gray-700'}`}>
                                {step === 1 ? (
                                    <><Loader2 className="w-5 h-5 mr-3 animate-spin text-purple-400" /> <span className="text-gray-300 text-sm">Uploading...</span></>
                                ) : (
                                    <><CheckCircle2 className="w-5 h-5 mr-3 text-green-500" /> <span className="text-green-400 text-sm truncate">{uri}</span></>
                                )}
                            </div>

                            {step === 2 && (
                                <button
                                    onClick={handleDeploy}
                                    className="w-full mt-8 py-3 bg-gradient-to-r from-green-500 to-emerald-600 hover:from-green-400 hover:to-emerald-500 text-white rounded-xl font-bold shadow-lg transition-all flex items-center justify-center"
                                >
                                    <Code2 className="w-5 h-5 mr-2" />
                                    Sign Transaction on opBNB
                                </button>
                            )}
                        </div>
                    )}

                    {/* Steps 3 & 4: Deploying & Deployed */}
                    {step >= 3 && (
                        <div className="text-center w-full animate-in zoom-in duration-500 space-y-6">
                            {step === 3 ? (
                                <>
                                    <Loader2 className="w-12 h-12 animate-spin text-blue-500 mx-auto mb-4" />
                                    <h3 className="text-xl font-bold text-white mb-2">Deploying to opBNB Testnet...</h3>
                                    <p className="text-sm text-gray-400">Locking PLU, seeding AMM liquidity, minting tokens.</p>
                                </>
                            ) : (
                                <div className="flex flex-col items-center">
                                    <div className="w-24 h-24 bg-gradient-to-br from-green-400 to-emerald-600 rounded-full flex items-center justify-center mb-6 shadow-[0_0_30px_rgba(34,197,94,0.4)]">
                                        <CheckCircle2 className="w-12 h-12 text-gray-900" />
                                    </div>
                                    <h3 className="text-2xl font-bold text-white mb-2">Launch Complete!</h3>
                                    <p className="text-gray-400 mb-6 text-sm">Your opBNB token is live with the &ldquo;{aiType}&rdquo; configuration.</p>

                                    <div className="flex gap-4 w-full">
                                        <button onClick={onClose} className="flex-1 py-3 bg-gray-800 hover:bg-gray-700 text-gray-300 rounded-xl font-semibold transition-colors">
                                            Back to Chat
                                        </button>
                                        <a href="/dashboard" className="flex-1 py-3 bg-blue-600 hover:bg-blue-500 text-white rounded-xl font-semibold text-center transition-colors">
                                            View Dashboard
                                        </a>
                                    </div>
                                </div>
                            )}
                        </div>
                    )}

                </div>
            </div>
        </div>
    );
}

// Inline Rocket icon to fix missing import
function Rocket(props: React.SVGProps<SVGSVGElement>) {
    return (
        <svg {...props} xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M4.5 16.5c-1.5 1.26-2 5-2 5s3.74-.5 5-2c.71-.84.7-2.13-.09-2.91a2.18 2.18 0 0 0-2.91-.09z" /><path d="m12 15-3-3a22 22 0 0 1 2-3.95A12.88 12.88 0 0 1 22 2c0 2.72-.78 7.5-6 11a22.35 22.35 0 0 1-4 2z" /><path d="M9 12H4s.55-3.03 2-4c1.62-1.08 5 0 5 0" /><path d="M12 15v5s3.03-.55 4-2c1.08-1.62 0-5 0-5" /></svg>
    );
}
