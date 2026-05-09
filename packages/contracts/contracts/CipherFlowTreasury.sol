// SPDX-License-Identifier: MIT
pragma solidity ^0.8.24;

import "fhevm/lib/TFHE.sol";
import "fhevm/config/ZamaFHEVMConfig.sol";

contract CipherFlowTreasury is SepoliaZamaFHEVMConfig {
    struct TreasuryState {
        euint64 balance;
        euint64 allocationPct;
        euint64 treasuryScore;
        euint64 riskLevel;
        euint64 memorySlot;
    }

    mapping(address => TreasuryState) private treasury;
    mapping(address => bool) private initialized;

    event TreasuryAction(address indexed user, bytes32 indexed action);
    event ViewerGranted(address indexed user, address indexed viewer);

    function depositEncryptedTreasury(euint64 amount) external {
        _ensureInitialized(msg.sender);
        treasury[msg.sender].balance = TFHE.add(treasury[msg.sender].balance, amount);
        TFHE.allowThis(treasury[msg.sender].balance);
        _allowViewer(msg.sender, msg.sender);
        emit TreasuryAction(msg.sender, "DEPOSIT");
    }

    function updateEncryptedAllocation(euint64 allocationPct) external {
        _ensureInitialized(msg.sender);
        euint64 maxPct = TFHE.asEuint64(100);
        ebool isValid = TFHE.le(allocationPct, maxPct);
        treasury[msg.sender].allocationPct = TFHE.select(
            isValid,
            allocationPct,
            treasury[msg.sender].allocationPct
        );
        TFHE.allowThis(treasury[msg.sender].allocationPct);
        _allowViewer(msg.sender, msg.sender);
        emit TreasuryAction(msg.sender, "ALLOC_UPDATE");
    }

    function rebalanceEncryptedTreasury(euint64 newAllocationPct) external {
        _ensureInitialized(msg.sender);
        euint64 maxPct = TFHE.asEuint64(100);
        ebool isValid = TFHE.le(newAllocationPct, maxPct);
        treasury[msg.sender].allocationPct = TFHE.select(
            isValid,
            newAllocationPct,
            treasury[msg.sender].allocationPct
        );
        TFHE.allowThis(treasury[msg.sender].allocationPct);
        _allowViewer(msg.sender, msg.sender);
        emit TreasuryAction(msg.sender, "REBALANCE");
    }

    function updateEncryptedAnalytics(euint64 score, euint64 risk) external {
        _ensureInitialized(msg.sender);
        treasury[msg.sender].treasuryScore = score;
        treasury[msg.sender].riskLevel = risk;
        TFHE.allowThis(treasury[msg.sender].treasuryScore);
        TFHE.allowThis(treasury[msg.sender].riskLevel);
        _allowViewer(msg.sender, msg.sender);
        emit TreasuryAction(msg.sender, "ANALYTICS");
    }

    function storeEncryptedMemory(euint64 memorySlot) external {
        _ensureInitialized(msg.sender);
        treasury[msg.sender].memorySlot = memorySlot;
        TFHE.allowThis(treasury[msg.sender].memorySlot);
        _allowViewer(msg.sender, msg.sender);
        emit TreasuryAction(msg.sender, "MEMORY");
    }

    function grantViewer(address viewer) external {
        _ensureInitialized(msg.sender);
        _allowViewer(msg.sender, viewer);
        emit ViewerGranted(msg.sender, viewer);
    }

    function getTreasuryState()
        external
        view
        returns (
            euint64 balance,
            euint64 allocationPct,
            euint64 treasuryScore,
            euint64 riskLevel,
            euint64 memorySlot
        )
    {
        TreasuryState storage state = treasury[msg.sender];
        return (
            state.balance,
            state.allocationPct,
            state.treasuryScore,
            state.riskLevel,
            state.memorySlot
        );
    }

    function getBalance() external view returns (euint64) {
        return treasury[msg.sender].balance;
    }

    function _ensureInitialized(address user) internal {
        if (!initialized[user]) {
            treasury[user] = TreasuryState({
                balance: TFHE.asEuint64(0),
                allocationPct: TFHE.asEuint64(0),
                treasuryScore: TFHE.asEuint64(0),
                riskLevel: TFHE.asEuint64(0),
                memorySlot: TFHE.asEuint64(0)
            });
            TFHE.allowThis(treasury[user].balance);
            TFHE.allowThis(treasury[user].allocationPct);
            TFHE.allowThis(treasury[user].treasuryScore);
            TFHE.allowThis(treasury[user].riskLevel);
            TFHE.allowThis(treasury[user].memorySlot);
            initialized[user] = true;
        }
    }

    function _allowViewer(address user, address viewer) internal {
        TreasuryState storage state = treasury[user];
        TFHE.allow(state.balance, viewer);
        TFHE.allow(state.allocationPct, viewer);
        TFHE.allow(state.treasuryScore, viewer);
        TFHE.allow(state.riskLevel, viewer);
        TFHE.allow(state.memorySlot, viewer);
    }
}
