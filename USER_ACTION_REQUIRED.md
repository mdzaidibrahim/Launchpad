# ACTION REQUIRED: What YOU Need to Do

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
Once the `.env.local` is set up and your dependencies are installed (which you already fixed using `--legacy-peer-deps`), run the frontend server:
1. Open your terminal in the `Launchpad` directory.
2. Run: `npm run dev`
3. Open `http://localhost:3000` in your browser.

## 4. Deploy the Factory Contract (One-time setup)
Before the Launchpad can actually deploy tokens, the main `LaunchpadFactory` contract needs to be on the blockchain.
1. Ensure your `.env` (note: not `.env.local`, just `.env` for hardhat) has a private key for deployment:
   ```text
   PRIVATE_KEY=your_metamask_private_key_with_test_bnb
   ```
2. Run the deployment script:
   `npx hardhat run scripts/deploy.ts --network opbnbTestnet`
3. Copy the deployed address and we will add it to your frontend code so the UI knows where to deploy new tokens.

---

**I have already started building the advanced features you requested (PLU, AMM Customization, Registration, AI Tokens). You just need to handle the above setup steps!**
