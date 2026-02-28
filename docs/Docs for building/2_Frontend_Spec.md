# Frontend Specification

## 1. Technologies
- Next.js 14 App Router
- React (Hooks: useState, useEffect, useRef)
- Tailwind CSS
- framer-motion (for animations of the Consensus Meter)
- wagmi, viem, RainbowKit (Wallet connection & opBNB interaction)

## 2. Directory Structure
```
/src/app/
  page.tsx             # Main chat interface & launchpad UI
  layout.tsx           # Providers (WagmiProvider, etc.)
  globals.css          # Tailwind base
/src/components/
  ConnectWallet.tsx    # RainbowKit wrapper
  ChatPanel.tsx        # Scrollable area for the user pitch & AI responses
  AgentMessage.tsx     # Message UI based on Agent Type (Economist, Auditor, Degen)
  ConsensusMeter.tsx   # Visual progress bar (0% - 100%)
  LaunchModal.tsx      # Modal triggered when Score >= 80% to upload to Greenfield & Deploy
/src/providers/
  Web3Provider.tsx     # Wagmi + RainbowKit config (opBNB Testnet)
```

## 3. State Management (Client-Side)
- `messages`: Array of chat objects `{ role: 'user' | 'agent', agentType?: string, content: string, score?: number }`
- `consensusScore`: Current average score of the last round of evaluations.
- `isEvaluating`: Boolean for loading states while waiting for LLMs.
- `tokenParams`: Object tracking `{ name, symbol, supply, buyTax, sellTax }` extracted by the UI or defined upfront.

## 4. UI/UX Details
- **Theme**: "Cyberpunk / Hacker" mixed with sleek DeFi elements. Dark mode by default.
- **Consensus Meter**: High visibility. It turns Green/Glows when reaching >80%.
- **Parallel Responses**: When the user hits send, three distinct typing indicators should appear for the 3 agents, resolving as their API responses stream in or resolve.

## 5. Greenfield Integration (Client-Side)
When Consensus >= 80%:
1. Generate `transcript.json` locally.
2. Provide a "Sign to Upload Metadata" button.
3. Use `@bnb-chain/greenfield-js-sdk` to create a bucket/object storing the JSON.
4. Retrieve the public Greenfield URI for the deployed object.
5. Provide a "Deploy Token to opBNB" button, triggering the `writeContract` wagmi hook for `LaunchpadFactory.deployToken()`.
