# Smart Contract Specification

## 1. Smart Contract Details
**Language**: Solidity ^0.8.20
**Framework**: Hardhat
**Network**: opBNB Testnet
**Key Contracts**:
1. `SocraticToken.sol` (The actual ERC20 token deployed for the user)
2. `LaunchpadFactory.sol` (The factory that mints standard tokens)

## 2. LaunchpadFactory.sol
This serves as the main entry point to generate verifiable tokens tied to Greenfield transcripts.

**Features:**
- Emits an event `TokenLaunched(address indexed tokenAddress, address indexed creator, string greenfieldURI)`.
- Reverts if parameters are severely toxic (mathematical guardrails override the AI if hallucinations occur).

**Required Guardrails in `deployToken`:**
```solidity
require(buyTax <= 500, "Buy tax cannot exceed 5%"); // Using 10000 basis points
require(sellTax <= 500, "Sell tax cannot exceed 5%");
require(totalSupply >= 10000, "Supply too low");
```

**Function Signature:**
```solidity
function deployToken(
    string memory name, 
    string memory symbol, 
    uint256 totalSupply, 
    uint256 buyTax, 
    uint256 sellTax, 
    string memory greenfieldTranscriptURI
) public returns (address)
```

## 3. SocraticToken.sol
A standard ERC20 token (can optionally inherit from OpenZeppelin `ERC20`, `ERC20Burnable`).
- Takes all supply at mint time and assigns it to the `msg.sender` (the project creator).
- Stores the `greenfieldTranscriptURI` immutably inside the contract so it can be queried directly via a read function `getTranscriptURI()`.

## 4. Deployment Pipeline
- Setup `hardhat.config.ts` with opBNB Testnet RPC: `https://opbnb-testnet-rpc.bnbchain.org`
- Chain ID: 5611
- Deploy script `scripts/deployFactory.ts` that will print out the single `LaunchpadFactory` address to be placed into the Next.js `contracts/` config folder.
