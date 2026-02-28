// LaunchpadFactory Contract Config
// Deployed to opBNB Testnet on 2026-02-28
export const FACTORY_ADDRESS = "0x2a8F244f2db756B0BE2aED2CA2CA5275884CC408" as const;

export const FACTORY_ABI = [
    {
        anonymous: false,
        inputs: [
            { indexed: true, internalType: "address", name: "tokenAddress", type: "address" },
            { indexed: true, internalType: "address", name: "creator", type: "address" },
            { indexed: false, internalType: "string", name: "greenfieldURI", type: "string" },
            { indexed: false, internalType: "string", name: "aiTokenType", type: "string" },
            { indexed: false, internalType: "uint256", name: "pluDurationDays", type: "uint256" },
            { indexed: false, internalType: "uint256", name: "initialAMMLiquidityBNB", type: "uint256" },
        ],
        name: "TokenLaunched",
        type: "event",
    },
    {
        inputs: [
            { internalType: "string", name: "name", type: "string" },
            { internalType: "string", name: "symbol", type: "string" },
            { internalType: "uint256", name: "totalSupply", type: "uint256" },
            { internalType: "uint256", name: "buyTax", type: "uint256" },
            { internalType: "uint256", name: "sellTax", type: "uint256" },
            { internalType: "string", name: "greenfieldTranscriptURI", type: "string" },
            { internalType: "string", name: "aiTokenType", type: "string" },
            { internalType: "uint256", name: "pluDurationDays", type: "uint256" },
        ],
        name: "deployToken",
        outputs: [{ internalType: "address", name: "", type: "address" }],
        stateMutability: "payable",
        type: "function",
    },
] as const;
