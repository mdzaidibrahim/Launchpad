// SPDX-License-Identifier: MIT
pragma solidity ^0.8.20;

import "@openzeppelin/contracts/token/ERC20/ERC20.sol";
import "@openzeppelin/contracts/token/ERC20/extensions/ERC20Burnable.sol";

contract SocraticToken is ERC20, ERC20Burnable {
    string public greenfieldTranscriptURI;
    string public aiTokenType; // e.g. "Claude-Inspired", "Classic"

    uint256 public buyTax;
    uint256 public sellTax;
    address public creator;

    // Progressive Liquidity Unlock (PLU) Variables
    uint256 public pluStartTime;
    uint256 public pluDuration;
    uint256 public totalLockedCreatorTokens;
    uint256 public claimedCreatorTokens;

    constructor(
        string memory name,
        string memory symbol,
        uint256 totalSupply,
        uint256 _buyTax,
        uint256 _sellTax,
        string memory _greenfieldTranscriptURI,
        string memory _aiTokenType,
        uint256 _pluDurationDays,
        address _creator
    ) ERC20(name, symbol) {
        buyTax = _buyTax;
        sellTax = _sellTax;
        greenfieldTranscriptURI = _greenfieldTranscriptURI;
        aiTokenType = _aiTokenType;
        creator = _creator;

        uint256 totalTokens = totalSupply * 10 ** decimals();

        // If PLU is applied, lock 50% of supply
        if (_pluDurationDays > 0) {
            pluDuration = _pluDurationDays * 1 days;
            pluStartTime = block.timestamp;
            totalLockedCreatorTokens = totalTokens / 2;

            _mint(address(this), totalLockedCreatorTokens); // Lock in contract
            _mint(_creator, totalTokens - totalLockedCreatorTokens); // Initial liquid supply
        } else {
            _mint(_creator, totalTokens); // No PLU, full supply
        }
    }

    // Function to claim unlocked tokens progressively
    function claimPLUTokens() public {
        require(msg.sender == creator, "Only creator can claim");
        require(totalLockedCreatorTokens > 0, "No PLU active");

        uint256 timeElapsed = block.timestamp - pluStartTime;
        uint256 unlockedTokens = 0;

        if (timeElapsed >= pluDuration) {
            unlockedTokens = totalLockedCreatorTokens;
        } else {
            unlockedTokens =
                (totalLockedCreatorTokens * timeElapsed) /
                pluDuration;
        }

        uint256 availableToClaim = unlockedTokens - claimedCreatorTokens;
        require(availableToClaim > 0, "Nothing to claim yet");

        claimedCreatorTokens += availableToClaim;
        _transfer(address(this), creator, availableToClaim);
    }

    function getTranscriptURI() public view returns (string memory) {
        return greenfieldTranscriptURI;
    }
}
