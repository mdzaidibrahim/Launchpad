1. Project Overview
Name: Socratic Shark Tank Launchpad
Objective: Build an agentic Web3 launchpad where users must defend their tokenomics to a panel of three AI Agents (Economist, Auditor, Degen). Tokens are only deployed to the opBNB Testnet if the user achieves an 80% Consensus Score. The AI interview transcript and token metadata are permanently stored on BNB Greenfield to ensure absolute transparency.
Target Chain: opBNB Testnet (Chain ID: 5611)

2. Strict Technology Stack
Cursor IDE must strictly use these technologies. Do not deviate or assume alternatives.

Frontend/Fullstack Framework: Next.js 14 (App Router) with TypeScript and Tailwind CSS. (TypeScript ensures seamless integration with Web3 SDKs).

Web3 Library: viem and wagmi (or ethers.js v6) for wallet connection and opBNB Testnet interaction.

Smart Contracts: Solidity ^0.8.20, developed and tested using Hardhat.

Storage Integration: @bnb-chain/greenfield-js-sdk for uploading the JSON transcripts to BNB Greenfield Testnet.

AI API Endpoints (Heterogeneous Network):

Agent 1 (Economist): Google Gemini API (@google/generative-ai package).

Agent 2 (Auditor): OpenAI-compatible endpoint pointed to NVIDIA NIM / Build (DeepSeek V3).

Agent 3 (Degen): OpenAI-compatible endpoint pointed to Groq API (Llama 3 / Mixtral).

3. Required Folder Structure
To satisfy the hackathon judging criteria, the repository must be structured exactly like this:

/
├── src/                  # Next.js app, UI components, and API routes
│   ├── app/              # Next.js App Router pages
│   ├── components/       # Chat interface, Wallet Connect button, Progress bars
│   ├── lib/              # AI API callers, Greenfield upload logic, Web3 config
│   └── contracts/        # ABIs and contract addresses
├── docs/                 # Hackathon documentation
│   ├── architecture.md   # Mermaid diagrams and system flow
│   └── API_REFERENCE.md  # Agent endpoint logic
├── scripts/              # Hardhat deployment scripts
│   └── deploy.ts         # Script to deploy LaunchpadFactory to opBNB
├── contracts/            # Solidity source code
│   └── LaunchpadFactory.sol 
├── docker-compose.yml    # To launch the frontend locally for judges
└── README.md             # Project overview, team, and deployment links


4. Smart Contract Architecture (LaunchpadFactory.sol)
Rules for Cursor:

Create a simple factory contract that deploys standard ERC20 tokens.

Crucial Guardrails (Must Hardcode): The contract must enforce mathematical boundaries regardless of what the AI suggests.

require(maxTax <= 500, "Tax cannot exceed 5%"); (Assuming 10000 basis points).

require(initialSupply >= 10000, "Supply too low");

Function Signature: function deployToken(string memory name, string memory symbol, uint256 totalSupply, uint256 buyTax, uint256 sellTax, string memory greenfieldTranscriptURI) public returns (address)

The contract must emit a TokenLaunched event containing the newly deployed token address and the greenfieldTranscriptURI.

5. AI Agent Logic & System Prompts
Cursor must implement 3 separate API routes in src/app/api/chat/ to handle these concurrently.

Agent 1: The Economist (API: Gemini 3.1 Pro)

System Prompt: "You are the Economist Agent. Ask the user strict, analytical questions about their token's vesting schedule, total supply, and utility. Evaluate if their economic model is sustainable. Output your response in strict JSON format: { "dialogue": "your question/response to user", "approval_score": 0-100 }."

Agent 2: The Auditor (API: NVIDIA Build / DeepSeek V3)

System Prompt: "You are the Auditor Agent. Your job is to aggressively look for security flaws, rug-pull risks, or excessive developer taxes in the user's token pitch. Output your response in strict JSON format: { "dialogue": "your question/response to user", "approval_score": 0-100 }."

Agent 3: The Degen (API: Groq / Llama)

System Prompt: "You are the Degen Agent. You talk in crypto Twitter slang (WAGMI, based, anon). Evaluate the token's meme potential, community hype, and narrative. Output your response in strict JSON format: { "dialogue": "your question/response to user", "approval_score": 0-100 }."

6. Core User Flow (Step-by-Step for Cursor)
Connect Wallet: User arrives at the Next.js frontend and connects their MetaMask (must enforce opBNB Testnet switch).

The Pitch: User types their initial token idea into a chatbox (e.g., "I want to launch a gaming token with a 2% tax for marketing").

Parallel AI Processing: The frontend sends this input to the 3 distinct AI API routes concurrently using Promise.all().

Display & Score: The UI displays the three agent responses. It calculates the Consensus Score by averaging the three approval_score integers.

Iteration: The user continues defending their idea.

The Climax (Execution): Once the Average Consensus Score hits >= 80%:

The frontend compiles the entire chat history into a single JSON file.

Uploads the JSON to BNB Greenfield Testnet (returns a URI).

Prompts the user's MetaMask to call deployToken() on the opBNB smart contract, passing the AI-approved parameters and the Greenfield URI.

7. Instructions for the README.md (Mermaid Diagram)
Cursor must include this exact Mermaid diagram in the docs/architecture.md and README.md to satisfy the hackathon's "Clear user flow diagrams" judging criteria.


sequenceDiagram
    participant User
    participant NextJS_Frontend
    participant Gemini_Economist
    participant NVIDIA_Auditor
    participant Groq_Degen
    participant BNB_Greenfield
    participant opBNB_SmartContract

    User->>NextJS_Frontend: Submits Tokenomics Pitch
    NextJS_Frontend->>Gemini_Economist: Fetch Economic Eval
    NextJS_Frontend->>NVIDIA_Auditor: Fetch Security Eval
    NextJS_Frontend->>Groq_Degen: Fetch Hype Eval
    
    Gemini_Economist-->>NextJS_Frontend: JSON (Dialogue + Score)
    NVIDIA_Auditor-->>NextJS_Frontend: JSON (Dialogue + Score)
    Groq_Degen-->>NextJS_Frontend: JSON (Dialogue + Score)
    
    NextJS_Frontend->>User: Displays Panel Feedback & Consensus Score
    
    alt Consensus Score >= 80%
        NextJS_Frontend->>BNB_Greenfield: Upload Chat Transcript JSON
        BNB_Greenfield-->>NextJS_Frontend: Return Transcript URI
        NextJS_Frontend->>opBNB_SmartContract: Execute deployToken(params, URI)
        opBNB_SmartContract-->>User: Token Deployed to Wallet
    end



8. Docker Configuration
Cursor must generate a docker-compose.yml and a Dockerfile in the root directory that builds the Next.js app and exposes it on port 3000, ensuring judges can run it with a single docker compose up command.


