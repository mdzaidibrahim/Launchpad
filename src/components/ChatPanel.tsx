"use client";

import { useState, useRef, useEffect } from "react";
import { Send, Loader2 } from "lucide-react";
import { LaunchModal } from "./LaunchModal";

type Message = {
    role: "user" | "agent";
    agentType?: "economist" | "auditor" | "degen";
    content: string;
    score?: number;
};

export function ChatPanel({ onScoreUpdate, currentScore }: { onScoreUpdate: (score: number) => void, currentScore: number }) {
    const [input, setInput] = useState("");
    const [messages, setMessages] = useState<Message[]>([]);
    const [isLoading, setIsLoading] = useState(false);
    const scrollRef = useRef<HTMLDivElement>(null);
    const [showLaunchModal, setShowLaunchModal] = useState(false);
    const [aiRecommendations, setAiRecommendations] = useState({ plu: 12, amm: 50 });

    useEffect(() => {
        if (scrollRef.current) {
            scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
        }
    }, [messages, isLoading]);

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        if (!input.trim() || isLoading) return;

        const userMessage = input.trim();
        setInput("");

        // Add user message to UI
        const updatedMessages = [...messages, { role: "user", content: userMessage } as Message];
        setMessages(updatedMessages);
        setIsLoading(true);

        try {
            const response = await fetch("/api/evaluate", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({
                    messages: updatedMessages.map(m => ({ role: m.role, content: m.content })),
                }),
            });

            const data = await response.json();
            if (data.evaluations) {
                data.evaluations.forEach((evalData: any) => {
                    updatedMessages.push({
                        role: "agent",
                        agentType: evalData.agent,
                        content: evalData.dialogue,
                        score: evalData.score,
                    });
                });
                setMessages([...updatedMessages]);

                // Update Consensus
                const avgScore = data.evaluations.reduce((acc: number, curr: any) => acc + curr.score, 0) / 3;
                const avgPlu = Math.round(data.evaluations.reduce((acc: number, curr: any) => acc + (curr.plu || 12), 0) / 3);
                const avgAmm = Math.round(data.evaluations.reduce((acc: number, curr: any) => acc + (curr.amm || 50), 0) / 3);

                onScoreUpdate(avgScore);
                setAiRecommendations({ plu: avgPlu, amm: avgAmm });
            }
        } catch (error) {
            console.error("Evaluation failed:", error);
        } finally {
            setIsLoading(false);
        }
    };

    return (
        <>
            <div className="flex-1 overflow-y-auto mb-4 space-y-4 pr-2" ref={scrollRef}>
                {messages.length === 0 ? (
                    <div className="h-full flex flex-col items-center justify-center text-gray-500">
                        <p>Ready to pitch? Enter your token details below.</p>
                        <p className="text-sm mt-2 text-center max-w-sm">Example: "I'm launching a gaming token, supply is 100M with a 2% buy tax to fund tournament prizes."</p>
                    </div>
                ) : (
                    messages.map((msg, idx) => (
                        <div key={idx} className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}>
                            <div className={`max-w-[80%] rounded-2xl p-4 ${msg.role === 'user'
                                ? 'bg-blue-600/50 text-white rounded-tr-none border border-blue-500/50'
                                : 'bg-gray-800/80 text-gray-100 rounded-tl-none border ' + (
                                    msg.agentType === 'economist' ? 'border-purple-500/50 shadow-[0_0_10px_rgba(168,85,247,0.15)]' :
                                        msg.agentType === 'auditor' ? 'border-red-500/50 shadow-[0_0_10px_rgba(239,68,68,0.15)]' :
                                            'border-green-500/50 shadow-[0_0_10px_rgba(34,197,94,0.15)]'
                                )
                                }`}>
                                {msg.role === 'agent' && (
                                    <div className={`text-[10px] uppercase font-bold tracking-widest mb-3 flex justify-between ${msg.agentType === 'economist' ? 'text-purple-400' :
                                        msg.agentType === 'auditor' ? 'text-red-400' : 'text-green-400'
                                        }`}>
                                        <span>{msg.agentType}</span>
                                        <span>Score: {msg.score}/100</span>
                                    </div>
                                )}
                                <p className="whitespace-pre-wrap text-sm leading-relaxed">{msg.content}</p>
                            </div>
                        </div>
                    ))
                )}

                {isLoading && (
                    <div className="flex gap-3 text-gray-400 text-sm mt-4 items-center pl-2">
                        <Loader2 className="w-4 h-4 animate-spin text-blue-500" />
                        <span className="italic">The Shark panel is evaluating your pitch...</span>
                    </div>
                )}
            </div>

            <div className="relative pt-2 border-t border-gray-800">
                {currentScore >= 80 && (
                    <div className="absolute -top-16 left-0 right-0 flex justify-center backdrop-blur-sm pb-2">
                        <button
                            onClick={() => setShowLaunchModal(true)}
                            className="px-6 py-2.5 bg-gradient-to-r from-green-500 to-emerald-600 text-white rounded-full font-bold uppercase tracking-wider text-sm shadow-[0_0_20px_rgba(34,197,94,0.4)] hover:shadow-[0_0_30px_rgba(34,197,94,0.6)] transition-all transform hover:scale-105"
                        >
                            Deploy Contract
                        </button>
                    </div>
                )}

                <form onSubmit={handleSubmit} className="flex gap-3 relative mt-2">
                    <input
                        type="text"
                        value={input}
                        onChange={(e) => setInput(e.target.value)}
                        placeholder="Defend your tokenomics..."
                        disabled={isLoading}
                        className="flex-1 bg-gray-900/80 border border-gray-700/80 rounded-xl px-5 py-3.5 text-sm md:text-base focus:outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500 disabled:opacity-50 transition-all text-gray-100 placeholder:text-gray-600"
                    />
                    <button
                        type="submit"
                        disabled={isLoading || !input.trim()}
                        className="bg-blue-600/90 hover:bg-blue-600 text-white rounded-xl px-5 py-3.5 disabled:opacity-50 transition-colors flex items-center justify-center border border-blue-500/50 shadow-lg shadow-blue-500/20"
                    >
                        <Send className="w-5 h-5" />
                    </button>
                </form>
            </div>

            {showLaunchModal && (
                <LaunchModal
                    transcript={messages}
                    aiRecommendations={aiRecommendations}
                    onClose={() => setShowLaunchModal(false)}
                />
            )}
        </>
    );
}
