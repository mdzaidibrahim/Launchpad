// SPDX-License-Identifier: MIT
pragma solidity ^0.8.20;

import "./SocraticToken.sol";

contract LaunchpadFactory {
    event TokenLaunched(
        address indexed tokenAddress,
        address indexed creator,
        string greenfieldURI,
        string aiTokenType,
        uint256 pluDurationDays,
        uint256 initialAMMLiquidityBNB
    );

    // AMM Customization: Accept BNB directly into the factory to fund the LP automatically.
    // In a real opBNB net, you would interface with PancakeSwap V3 Router. Here we mock liquidity tracking.

    function deployToken(
        string memory name,
        string memory symbol,
        uint256 totalSupply,
        uint256 buyTax,
        uint256 sellTax,
        string memory greenfieldTranscriptURI,
        string memory aiTokenType,
        uint256 pluDurationDays
    ) public payable returns (address) {
        require(buyTax <= 500, "Tax cannot exceed 5%");
        require(sellTax <= 500, "Tax cannot exceed 5%");
        require(totalSupply >= 10000, "Supply too low");

        SocraticToken newToken = new SocraticToken(
            name,
            symbol,
            totalSupply,
            buyTax,
            sellTax,
            greenfieldTranscriptURI,
            aiTokenType,
            pluDurationDays,
            msg.sender
        );

        // Simulated AMM Integration -> normally we call IUniswapV2Router(router).addLiquidityETH{value: msg.value}(...)
        uint256 depositedAMM_BNB = msg.value;

        emit TokenLaunched(
            address(newToken),
            msg.sender,
            greenfieldTranscriptURI,
            aiTokenType,
            pluDurationDays,
            depositedAMM_BNB
        );

        return address(newToken);
    }
}
