"use client";

import { motion } from "framer-motion";

export function ConsensusMeter({ score }: { score: number }) {
    const isApproved = score >= 80;

    return (
        <div className="relative w-48 h-48 flex items-center justify-center">
            {/* Background circle */}
            <svg className="absolute w-full h-full transform -rotate-90">
                <circle
                    cx="96"
                    cy="96"
                    r="80"
                    stroke="currentColor"
                    strokeWidth="12"
                    fill="transparent"
                    className="text-gray-800"
                />
                <motion.circle
                    cx="96"
                    cy="96"
                    r="80"
                    stroke="currentColor"
                    strokeWidth="12"
                    fill="transparent"
                    strokeDasharray={2 * Math.PI * 80}
                    strokeDashoffset={2 * Math.PI * 80 * (1 - score / 100)}
                    className={isApproved ? "text-green-500 drop-shadow-[0_0_15px_rgba(34,197,94,0.5)]" : "text-blue-500"}
                    initial={{ strokeDashoffset: 2 * Math.PI * 80 }}
                    animate={{ strokeDashoffset: 2 * Math.PI * 80 * (1 - score / 100) }}
                    transition={{ duration: 1, ease: "easeOut" }}
                    strokeLinecap="round"
                />
            </svg>
            <div className="flex flex-col items-center">
                <span className={`text-5xl font-bold ${isApproved ? 'text-green-400' : 'text-white'}`}>
                    {score.toFixed(0)}<span className="text-2xl">%</span>
                </span>
                {isApproved && (
                    <span className="text-xs text-green-400 font-bold tracking-widest uppercase mt-2 drop-shadow-[0_0_5px_rgba(34,197,94,0.8)]">
                        Approved
                    </span>
                )}
            </div>
        </div>
    );
}
