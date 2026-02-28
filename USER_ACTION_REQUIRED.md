# ACTION REQUIRED: What YOU Need to Do

I have successfully updated the core business logic of the Socratic Shark Tank Launchpad. The AI now dictates the Progressive Liquidity Unlock (PLU) and AMM liquidity parameters, and a brand new "Explore Tokens" Buyer UI has been added!

To make this project fully functional on your local machine and to test it, you need to follow these exact steps:

## 1. Environment Variables (API Keys)
You need to set up your API keys so the AI agents can work.
1. Create a file named `.env.local` in the root of the `Launchpad` folder.
2. Add your Google Gemini API key to it:
   ```text
   GOOGLE_API_KEY=your_actual_gemini_api_key_here
   NEXT_PUBLIC_WALLET_CONNECT_PROJECT_ID=your_walletconnect_project_id_here
   ```
   *(To get a WalletConnect ID, go to cloud.walletconnect.com. This is required for RainbowKit / Wagmi to work smoothly).*

## 2. Wallet & Testnet Setup (opBNB)
1. Install the **MetaMask** extension in your browser if you haven't already.
2. Add the **opBNB Testnet** to your MetaMask:
   - Network Name: opBNB Testnet
   - RPC URL: `https://opbnb-testnet-rpc.bnbchain.org`
   - Chain ID: `5611`
   - Currency Symbol: `tBNB`
   - Explorer URL: `https://opbnb-testnet.bscscan.com/`
3. Get some **testnet tBNB** from the BNB Chain Discord or an opBNB faucet so you can pay for transaction fees when deploying your smart contract tokens.

## 3. Run the Development Server
Once the `.env.local` is set up and your dependencies are installed, run the frontend server:
1. Open your terminal in the `Launchpad` directory.
2. Run: `npm run dev`
3. Open `http://localhost:3000` in your browser.

## 4. How to Test the New "Creator vs Buyer" Flows
The Launchpad now fully supports the two distinct sides of Web3:

**Testing as a CREATOR:**
1. Go to `http://localhost:3000`.
2. Connect your wallet and "Register" your Founder Alias.
3. Pitch your token idea in the Chat Panel to the 3 AI Sharks.
4. Watch as the AI now dynamically dictates your **PLU Months** and **AMM Liquidity %**.
5. Once you achieve an 80% consensus, click "Deploy Contract". You will see that the PLU and AMM fields are locked to the AI's requirements.

**Testing as a BUYER/INVESTOR:**
1. On the top navigation bar, click **Explore Tokens**.
2. This will take you to `http://localhost:3000/explore`. 
3. Here you will see a public dashboard of all tokens that survived the Socratic panel.
4. Buyers can view the strict locked PLU and AMM stats (enforced by the AI), check the Token's AI Type, and click "Trade on PancakeSwap" to simulate engaging with the seeded liquidity pool.

## 5. Deploy the Factory Contract (Optional / One-time setup later)
When you are ready to actually write to the blockchain (instead of the current UI simulation):
1. Ensure your `.env` (note: not `.env.local`, just `.env` for hardhat) has a private key for deployment:
   ```text
   PRIVATE_KEY=your_metamask_private_key_with_test_bnb
   ```
2. Run the deployment script:
   `npx hardhat run scripts/deploy.ts --network opbnbTestnet`
3. Copy the deployed address and we will add it to your frontend code so the UI knows where to deploy new tokens.
