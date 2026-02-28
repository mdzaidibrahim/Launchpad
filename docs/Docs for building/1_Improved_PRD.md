# Socratic Shark Tank Launchpad - Improved PRD

## 1. Project Overview
**Name**: Socratic Shark Tank Launchpad
**Objective**: Build a decentralized Web3 launchpad where users must successfully defend their tokenomics against a panel of three AI Agents (Economist, Auditor, Degen). Tokens are deployed to the opBNB Testnet only if the user achieves a minimum of 80% Consensus Score. The AI interview transcript and token parameters are permanently stored on BNB Greenfield for absolute transparency.
**Target Chain**: opBNB Testnet (Chain ID: 5611)

## 2. Improved Technology Stack
Based on recent research into AI agent frameworks and Next.js architectures, the following tech stack has been refined for optimal performance, simplicity, and hackathon delivery:

- **Frontend Framework**: Next.js 14 (App Router) with TypeScript & Tailwind CSS. Using Vercel's Fluid UI/UX paradigms for rapid feedback during streaming text.
- **Web3 Integration**: `viem` and `wagmi` (with RainbowKit for simplified wallet connection to opBNB Testnet).
- **Backend/AI Orchestration**: **Vercel AI SDK** instead of ElizaOS.
  *Rationale*: ElizaOS is powerful for asynchronous, autonomous background social agents (like Twitter bots). However, for synchronous, concurrent chat panel evaluation within a web UI, Next.js API Routes using Vercel AI SDK's `Promise.all` parallel processing pattern is significantly faster, simpler to deploy, and easier to maintain.
- **AI Models**:
  - *The Economist*: Google Gemini API (`@google/generative-ai`)
  - *The Auditor*: Google Gemini API (`@google/generative-ai`)
  - *The Degen*: Google Gemini API (`@google/generative-ai`)
- **Smart Contracts**: Solidity ^0.8.20, tested via Hardhat layout.
- **Storage**: `@bnb-chain/greenfield-js-sdk` for publishing immutable JSON transcripts to BNB Greenfield Testnet.

## 3. Core User Flow
1. **Wallet Connection**: User connects MetaMask (prompted to switch to opBNB Testnet).
2. **The Pitch**: User posts their initial tokenomics (name, symbol, supply, tax plan, and utility) in the main chat.
3. **Multi-Agent Evaluation**: The frontend calls `POST /api/evaluate`, where the backend runs a concurrent `Promise.all` against the 3 LLMs.
4. **Real-time Scoring & Display**: The three responses and their `approval_score` are returned. The UI calculates the Current Consensus Score.
5. **Iteration**: User answers objections from the Agents.
6. **Execution (The Climax)**: Once the rolling or final Consensus Score >= 80%:
   - The UI compiles the chat history into a JSON object.
   - The frontend uploads the JSON to BNB Greenfield Testnet and gets a URI.
   - The UI prompts the user to sign the `deployToken` transaction on opBNB, passing all token parameters + the Greenfield URI.
   - The new token is minted to the user.

## 4. Required Architecture Adjustments
Instead of 3 distinct API routes on the frontend, we will use a unified backend orchestrator route `src/app/api/evaluate/route.ts` to manage the parallel generation, improving client latency and simplifying state management.
