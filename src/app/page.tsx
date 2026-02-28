"use client";

import { ConnectButton } from "@rainbow-me/rainbowkit";
import { ChatPanel } from "@/components/ChatPanel";
import { ConsensusMeter } from "@/components/ConsensusMeter";
import { useState, useEffect } from "react";
import { useAccount } from "wagmi";
import Link from "next/link";
import { UserCircle, Rocket } from "lucide-react";

export default function Home() {
  const { isConnected, address } = useAccount();
  const [consensusScore, setConsensusScore] = useState(0);

  // Registration Flow
  const [isRegistered, setIsRegistered] = useState(false);
  const [founderName, setFounderName] = useState("");
  const [founderBio, setFounderBio] = useState("");

  useEffect(() => {
    // Basic mock check if they've registered before locally
    if (address && localStorage.getItem(`registered_${address}`)) {
      setIsRegistered(true);
    }
  }, [address]);

  const handleRegister = (e: React.FormEvent) => {
    e.preventDefault();
    if (founderName && address) {
      localStorage.setItem(`registered_${address}`, JSON.stringify({ name: founderName, bio: founderBio }));
      setIsRegistered(true);
    }
  };

  return (
    <main className="flex min-h-screen flex-col items-center justify-between p-6 max-w-6xl mx-auto h-screen">
      <header className="w-full flex justify-between items-center py-4 border-b border-gray-800">
        <div className="flex items-center gap-6">
          <Link href="/" className="text-xl font-black italic tracking-tighter text-white mr-4">
            SOCRATIC<span className="text-blue-500">.🦈</span>
          </Link>
          <Link href="/" className="text-sm font-semibold text-blue-400">
            Launch a Token
          </Link>
          <Link href="/explore" className="text-sm font-semibold text-gray-500 hover:text-white transition-colors">
            Explore Tokens
          </Link>
          {isRegistered && (
            <Link href="/dashboard" className="text-gray-400 hover:text-white flex items-center text-sm font-medium transition-colors ml-4 border-l border-gray-700 pl-4">
              <Rocket className="w-4 h-4 mr-1" />
              Founder Dashboard
            </Link>
          )}
        </div>
        <div className="flex items-center gap-4">
          <ConnectButton />
        </div>
      </header>

      {!isConnected ? (
        <div className="flex-grow flex items-center justify-center">
          <div className="text-center">
            <h2 className="text-4xl font-bold mb-4 text-white">Defend your tokenomics.</h2>
            <p className="text-gray-400 mb-8 max-w-lg mx-auto text-lg pt-2 leading-relaxed">
              Pitch your token to an AI panel of Sharks. Negotiate AMM liquidity, Progressive Liquidity Unlocks (PLU), and AI Tokens.
              Only an 80% consensus unlocks your opBNB Smart Contract.
            </p>
            <div className="flex justify-center">
              <ConnectButton />
            </div>
          </div>
        </div>
      ) : !isRegistered ? (
        // Registration View
        <div className="flex-grow flex items-center justify-center w-full">
          <div className="bg-gray-900 border border-gray-800 rounded-2xl p-8 max-w-md w-full shadow-2xl">
            <div className="flex justify-center mb-6">
              <UserCircle className="w-16 h-16 text-blue-500" />
            </div>
            <h2 className="text-2xl font-bold text-center text-white mb-2">Founder Registration</h2>
            <p className="text-center text-gray-400 mb-6 text-sm">Register your on-chain persona before pitching the sharks.</p>

            <form onSubmit={handleRegister} className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-400 mb-1">Founder Alias / Name</label>
                <input
                  required
                  type="text"
                  value={founderName}
                  onChange={e => setFounderName(e.target.value)}
                  className="w-full bg-gray-950 border border-gray-700 rounded-xl px-4 py-3 text-white focus:ring-2 focus:ring-blue-500 focus:outline-none"
                  placeholder="e.g. Satoshi Nakamoto"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-400 mb-1">Project Vision (Bio)</label>
                <textarea
                  value={founderBio}
                  onChange={e => setFounderBio(e.target.value)}
                  rows={3}
                  className="w-full bg-gray-950 border border-gray-700 rounded-xl px-4 py-3 text-white focus:ring-2 focus:ring-blue-500 focus:outline-none"
                  placeholder="Why are you launching tokens?"
                />
              </div>
              <button type="submit" className="w-full py-3 bg-blue-600 hover:bg-blue-700 text-white rounded-xl font-bold mt-4 transition-colors">
                Enter the Tank
              </button>
            </form>
          </div>
        </div>
      ) : (
        // Launchpad / Chat View
        <div className="flex w-full flex-grow gap-6 mt-6 pb-6 h-[calc(100vh-120px)]">
          {/* Chat Interface */}
          <div className="flex-1 border border-gray-800 rounded-2xl bg-gray-900/50 p-4 flex flex-col hide-scrollbar overflow-hidden">
            <ChatPanel onScoreUpdate={setConsensusScore} currentScore={consensusScore} />
          </div>

          {/* Right Sidebar */}
          <div className="w-80 flex flex-col gap-6">
            <div className="border border-gray-800 rounded-2xl bg-gray-900/50 p-6 flex flex-col items-center justify-center">
              <h2 className="text-lg font-semibold mb-6 text-center text-white">Consensus Meter</h2>
              <ConsensusMeter score={consensusScore} />
              <p className="text-xs text-gray-400 mt-6 text-center tracking-wide leading-relaxed">
                Score <strong className="text-green-400 text-sm">80%+</strong> to unlock opBNB Smart Contract Deployment & PLU configuration.
              </p>
            </div>

            <div className="border border-gray-800 rounded-2xl bg-gray-900/50 p-5">
              <h3 className="font-semibold mb-3 text-sm text-blue-400 uppercase tracking-wider">Panel of Judges</h3>
              <ul className="text-sm text-gray-300 space-y-4 mt-2">
                <li className="flex flex-col"><strong className="text-purple-400 mb-1">📈 Economist</strong> Evaluates PLU vesting & supply.</li>
                <li className="flex flex-col"><strong className="text-red-400 mb-1">🛡️ Auditor</strong> Scrutinizes AMM liquidity & rugs.</li>
                <li className="flex flex-col"><strong className="text-green-400 mb-1">🚀 Degen</strong> Analyzes AI functionality & hype.</li>
              </ul>
            </div>
          </div>
        </div>
      )}
    </main>
  );
}
