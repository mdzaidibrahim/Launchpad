import { HardhatUserConfig } from "hardhat/config";
import "@nomicfoundation/hardhat-toolbox";
import * as dotenv from "dotenv";

// Load .env.local for API keys and private key
dotenv.config({ path: '.env.local' });

const config: HardhatUserConfig = {
  solidity: "0.8.20",
  networks: {
    opbnbTestnet: {
      url: process.env.NEXT_PUBLIC_OPBNB_RPC_URL || "https://opbnb-testnet-rpc.bnbchain.org",
      accounts: process.env.WALLET_PRIVATE_KEY ? [process.env.WALLET_PRIVATE_KEY] : [],
      chainId: 5611,
    },
  },
  etherscan: {
    apiKey: {
      opbnbTestnet: process.env.OPBNB_SCAN_API_KEY || "",
    },
    customChains: [
      {
        network: "opbnbTestnet",
        chainId: 5611,
        urls: {
          apiURL: "https://open-platform.nodereal.io/" + (process.env.OPBNB_SCAN_API_KEY || "") + "/op-bnb-testnet/contract/",
          browserURL: "https://testnet.opbnbscan.com/",
        },
      },
    ],
  },
};

export default config;