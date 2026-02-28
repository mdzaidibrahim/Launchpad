<div align="center">

# 🦈 Socratic Launchpad

### AI-Gated Token Launchpad on opBNB — "Shark Tank for Web3"

[![Built with Next.js](https://img.shields.io/badge/Next.js-14-black?logo=next.js)](https://nextjs.org/)
[![Blockchain](https://img.shields.io/badge/opBNB-Testnet-F0B90B?logo=binance)](https://opbnb.bnbchain.org/)
[![AI Powered](https://img.shields.io/badge/Gemini-2.5_Flash-4285F4?logo=google)](https://ai.google.dev/)
[![Smart Contracts](https://img.shields.io/badge/Solidity-0.8.20-363636?logo=solidity)](https://soliditylang.org/)

**The first launchpad where AI judges decide if your token deserves to exist.**

[Live Demo](#) · [Smart Contract](https://testnet.opbnbscan.com/address/0x2a8F244f2db756B0BE2aED2CA2CA5275884CC408) · [Architecture](#architecture)

</div>

---

## 🎯 The Problem

The crypto space is plagued by **rug pulls, scam tokens, and zero-utility meme coins**. On most launchpads, anyone can deploy a token — there is zero quality gate. Investors are left to do their own due diligence, often losing funds to bad actors.

## 💡 The Solution

**Socratic Launchpad** introduces an **AI-Gated** launch process inspired by ABC's Shark Tank:

1. **Creators pitch** their token idea in a live chat
2. **3 AI Agents** (Economist, Auditor, Degen) interrogate the creator using the Socratic method
3. **Consensus must reach 80%+** before deployment is allowed
4. **AI dictates the security parameters** — not the creator
5. **All transcripts are immutably stored** for investor transparency

> The creator doesn't decide how much liquidity to lock. **The AI does.**

---

## ✨ Key Features

### 🤖 Socratic Shark Tank (3 AI Agents)

| Agent | Role | What They Evaluate |
|-------|------|-------------------|
| 📈 **Economist** | Market Analyst | Token supply, inflation, vesting, economic sustainability |
| 🛡️ **Auditor** | Security Expert | Rug-pull risks, tax exploitation, smart contract safety |
| 🚀 **Degen** | Community Pulse | Meme potential, community hype, narrative strength |

Each agent independently scores the pitch (0-100). The **consensus score** must hit **80%+** for the "Deploy" button to unlock.

### 🔒 AI-Dictated Security Parameters

The AI sets these parameters — the creator **cannot override them**:

- **PLU (Progressive Liquidity Unlock)** — How many months the creator's tokens are vested
- **AMM Liquidity %** — Minimum liquidity that must be locked in the pool

### ⛓️ Real On-Chain Deployment

When approved, the token is deployed via a **real MetaMask transaction** to the `LaunchpadFactory` smart contract on opBNB Testnet. No mocks. No localStorage.

### 📜 Transparent Audit Trail

Every AI conversation transcript is stored (designed for BNB Greenfield integration) so investors can verify exactly what was said before launch.

---

## 🏗️ Architecture

```
┌──────────────────────────────────────────────────────────────┐
│                        FRONTEND                              │
│  Next.js 14 + React 18 + TailwindCSS                        │
│  ┌──────────┐ ┌──────────────┐ ┌─────────────┐             │
│  │ Chat     │ │ Launch Modal │ │ Explore     │             │
│  │ Panel    │ │ (Real wagmi) │ │ (On-chain)  │             │
│  └────┬─────┘ └──────┬───────┘ └──────┬──────┘             │
│       │              │                │                     │
│  ┌────┴──────────────┴────────────────┴──────┐              │
│  │         Web3Provider (Wagmi + RainbowKit)  │              │
│  └────────────────────┬──────────────────────┘              │
└───────────────────────┼──────────────────────────────────────┘
                        │
        ┌───────────────┼───────────────┐
        ▼               ▼               ▼
┌──────────────┐ ┌─────────────┐ ┌─────────────────┐
│ Gemini 2.5   │ │   opBNB     │ │  BNB Greenfield │
│ Flash API    │ │  Testnet    │ │  (Planned)      │
│ (3 Agents)   │ │  Blockchain │ │  Storage        │
└──────────────┘ └──────┬──────┘ └─────────────────┘
                        │
              ┌─────────┴─────────┐
              │ LaunchpadFactory  │
              │ 0x2a8F...CC408   │
              └─────────┬─────────┘
                        │
              ┌─────────┴─────────┐
              │  SocraticToken    │
              │  (ERC-20 + PLU)  │
              └───────────────────┘
```

---

## 🛠️ Tech Stack

| Layer | Technology | Purpose |
|-------|-----------|---------|
| **Frontend** | Next.js 14, React 18 | Server-side rendering, routing |
| **Styling** | TailwindCSS | Responsive dark mode UI |
| **Web3** | Wagmi v2, RainbowKit v2, Viem | Wallet connection, contract interaction |
| **AI Engine** | Google Gemini 2.5 Flash | 3 independent AI evaluator agents |
| **AI SDK** | Vercel AI SDK + Zod | Structured JSON output from AI |
| **Blockchain** | opBNB Testnet (Chain 5611) | Low-cost L2 for token deployment |
| **Smart Contracts** | Solidity 0.8.20, Hardhat | LaunchpadFactory + SocraticToken |
| **Token Standard** | OpenZeppelin ERC-20 | Industry-standard token with PLU extension |

---

## 📂 Project Structure

```
Launchpad/
├── contracts/                      # Solidity smart contracts
│   ├── LaunchpadFactory.sol        # Factory that deploys new tokens
│   └── SocraticToken.sol           # ERC-20 token with PLU vesting
├── scripts/
│   └── deploy.js                   # Hardhat deployment script
├── src/
│   ├── app/
│   │   ├── page.tsx                # Home — Chat + Founder Registration
│   │   ├── explore/page.tsx        # Explore — On-chain token discovery
│   │   ├── dashboard/page.tsx      # Dashboard — Founder's launched tokens
│   │   └── api/evaluate/route.ts   # AI API — 3 Gemini agents endpoint
│   ├── components/
│   │   ├── ChatPanel.tsx           # Shark Tank chat interface
│   │   ├── ConsensusMeter.tsx      # Live consensus score visualization
│   │   └── LaunchModal.tsx         # Real contract deployment modal
│   ├── contracts/
│   │   └── LaunchpadFactory.ts     # ABI + deployed contract address
│   └── providers/
│       └── Web3Provider.tsx        # Wagmi + RainbowKit config
├── hardhat.config.ts               # Hardhat configuration for opBNB
├── .env.local                      # API keys (not committed)
└── package.json
```

---

## 🚀 Quick Start

### Prerequisites

- [Node.js](https://nodejs.org/) v18+
- [MetaMask](https://metamask.io/) browser extension
- opBNB Testnet configured in MetaMask
- Testnet tBNB ([Faucet](https://opbnb-testnet-bridge.bnbchain.org/deposit))

### 1. Clone & Install

```bash
git clone https://github.com/YOUR_USERNAME/Launchpad.git
cd Launchpad
npm install --legacy-peer-deps
```

### 2. Environment Variables

Create a `.env.local` file:

```env
# AI API Keys (Google Gemini)
GEMINI_API_KEY_ECONOMIST=your_gemini_key_1
GEMINI_API_KEY_AUDITOR=your_gemini_key_2
GEMINI_API_KEY_DEGEN=your_gemini_key_3

# Blockchain
WALLET_PRIVATE_KEY=your_private_key
NEXT_PUBLIC_OPBNB_RPC_URL=https://opbnb-testnet-rpc.bnbchain.org
NEXT_PUBLIC_WALLET_CONNECT_PROJECT_ID=your_walletconnect_id

# Block Explorer
OPBNB_SCAN_API_KEY=your_opbnbscan_key
```

### 3. Run Development Server

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

### 4. Deploy Smart Contract (Optional — already deployed)

```bash
npx hardhat compile
npx hardhat run scripts/deploy.js --network opbnbTestnet
```

The factory is already deployed at: [`0x2a8F244f2db756B0BE2aED2CA2CA5275884CC408`](https://testnet.opbnbscan.com/address/0x2a8F244f2db756B0BE2aED2CA2CA5275884CC408)

---

## 🎮 How to Use

### For Token Creators (Founders)

1. **Connect** your MetaMask wallet (opBNB Testnet)
2. **Register** as a founder (name + bio)
3. **Pitch** your token idea in the Shark Tank chat
4. **Defend** your tokenomics against 3 AI agents
5. **Reach 80%** consensus score
6. **Deploy** your token with a single click (real MetaMask tx)
7. **View** your token on the block explorer

### For Investors (Buyers)

1. **Connect** your wallet
2. **Browse** the **Explore** page — all tokens are verified on-chain
3. **Read** the AI audit transcript for any token
4. **Check** the PLU lock and AMM liquidity guarantees
5. **Trade** with confidence knowing the AI approved this project

---

## 📊 Smart Contract Details

### LaunchpadFactory.sol

| Function | Description |
|----------|-------------|
| `deployToken(name, symbol, totalSupply, buyTax, sellTax, greenfieldURI, aiType, pluDays)` | Creates a new SocraticToken ERC-20 with PLU vesting |
| `TokenLaunched` event | Emitted on every deployment with full token metadata |

**Constraints enforced on-chain:**
- `buyTax` and `sellTax` cannot exceed 5% (500 basis points)
- `totalSupply` must be ≥ 10,000
- All parameters are immutable after deployment

### SocraticToken.sol (ERC-20)

| Feature | Detail |
|---------|--------|
| Standard | OpenZeppelin ERC-20 + ERC-20Burnable |
| PLU Vesting | 50% of supply locked in contract, released linearly |
| `claimPLUTokens()` | Creator can claim vested tokens over time |
| `getTranscriptURI()` | Returns the Greenfield transcript link |
| On-chain metadata | `aiTokenType`, `greenfieldTranscriptURI`, `buyTax`, `sellTax` |

---

## 🔐 Security Features

- ✅ **AI-gated deployment** — No token launches without 80%+ consensus
- ✅ **PLU vesting** — Creator liquidity locked for AI-determined duration
- ✅ **On-chain immutability** — Tax rates, supply, and URI cannot be changed post-deploy
- ✅ **Tax caps** — Smart contract rejects any tax > 5%
- ✅ **Transparent audit trail** — Every pitch conversation stored on-chain
- ✅ **No admin keys** — Factory has no owner function or upgrade mechanism

---

## 🌐 Deployed Contracts

| Contract | Address | Network |
|----------|---------|---------|
| LaunchpadFactory | [`0x2a8F...CC408`](https://testnet.opbnbscan.com/address/0x2a8F244f2db756B0BE2aED2CA2CA5275884CC408) | opBNB Testnet |

---

## 🤝 Built For

**BNB Chain Hackathon** — Leveraging opBNB's low-cost L2 infrastructure and BNB Greenfield's decentralized storage for a new paradigm in token launching.

---

## 📄 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

---

<div align="center">

**Made with 🦈 by the Socratic Team**

*"In the Shark Tank, only the truth survives."*

</div>
