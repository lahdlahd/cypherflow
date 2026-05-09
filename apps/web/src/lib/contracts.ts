import type { Abi } from "viem";

export const cipherFlowTreasuryAbi = [
  {
    type: "function",
    name: "depositEncryptedTreasury",
    stateMutability: "nonpayable",
    inputs: [{ name: "amount", type: "bytes" }],
    outputs: [],
  },
  {
    type: "function",
    name: "updateEncryptedAllocation",
    stateMutability: "nonpayable",
    inputs: [{ name: "allocationPct", type: "bytes" }],
    outputs: [],
  },
  {
    type: "function",
    name: "rebalanceEncryptedTreasury",
    stateMutability: "nonpayable",
    inputs: [{ name: "newAllocationPct", type: "bytes" }],
    outputs: [],
  },
  {
    type: "function",
    name: "updateEncryptedAnalytics",
    stateMutability: "nonpayable",
    inputs: [
      { name: "score", type: "bytes" },
      { name: "risk", type: "bytes" },
    ],
    outputs: [],
  },
  {
    type: "function",
    name: "storeEncryptedMemory",
    stateMutability: "nonpayable",
    inputs: [{ name: "memorySlot", type: "bytes" }],
    outputs: [],
  },
  {
    type: "function",
    name: "grantViewer",
    stateMutability: "nonpayable",
    inputs: [{ name: "viewer", type: "address" }],
    outputs: [],
  },
  {
    type: "function",
    name: "getTreasuryState",
    stateMutability: "view",
    inputs: [],
    outputs: [
      { name: "balance", type: "bytes" },
      { name: "allocationPct", type: "bytes" },
      { name: "treasuryScore", type: "bytes" },
      { name: "riskLevel", type: "bytes" },
      { name: "memorySlot", type: "bytes" },
    ],
  },
  {
    type: "function",
    name: "getBalance",
    stateMutability: "view",
    inputs: [],
    outputs: [{ name: "balance", type: "bytes" }],
  },
] as const satisfies Abi;
