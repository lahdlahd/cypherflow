"use client";

import { useCallback, useMemo } from "react";
import { type Address, type Hex } from "viem";
import { useAccount, useWriteContract } from "wagmi";
import { appConfig } from "../lib/config";
import { cipherFlowTreasuryAbi } from "../lib/contracts";

function assertHex(value: unknown, label: string): Hex {
  if (typeof value !== "string" || !value.startsWith("0x")) {
    throw new Error(`${label} is not a hex string.`);
  }
  return value as Hex;
}

function resolveAddress(address: string): Address | undefined {
  if (!address || !address.startsWith("0x")) {
    return undefined;
  }
  return address as Address;
}

export function useTreasuryWrites() {
  const { address } = useAccount();
  const { writeContractAsync, isPending } = useWriteContract();

  const contractAddress = useMemo(
    () => resolveAddress(appConfig.treasuryAddress),
    []
  );
  const isConfigured = Boolean(contractAddress);

  const requireConfigured = () => {
    if (!contractAddress) {
      throw new Error("Treasury contract address not configured.");
    }
    return contractAddress;
  };

  const depositEncrypted = useCallback(
    async (encrypted: unknown) => {
      const value = assertHex(encrypted, "Encrypted deposit");
      const address = requireConfigured();
      return writeContractAsync({
        address,
        abi: cipherFlowTreasuryAbi,
        functionName: "depositEncryptedTreasury",
        args: [value],
      });
    },
    [contractAddress, writeContractAsync]
  );

  const updateAllocation = useCallback(
    async (encrypted: unknown) => {
      const value = assertHex(encrypted, "Encrypted allocation");
      const address = requireConfigured();
      return writeContractAsync({
        address,
        abi: cipherFlowTreasuryAbi,
        functionName: "updateEncryptedAllocation",
        args: [value],
      });
    },
    [contractAddress, writeContractAsync]
  );

  const rebalance = useCallback(
    async (encrypted: unknown) => {
      const value = assertHex(encrypted, "Encrypted rebalance");
      const address = requireConfigured();
      return writeContractAsync({
        address,
        abi: cipherFlowTreasuryAbi,
        functionName: "rebalanceEncryptedTreasury",
        args: [value],
      });
    },
    [contractAddress, writeContractAsync]
  );

  const updateAnalytics = useCallback(
    async (encryptedScore: unknown, encryptedRisk: unknown) => {
      const score = assertHex(encryptedScore, "Encrypted score");
      const risk = assertHex(encryptedRisk, "Encrypted risk");
      const address = requireConfigured();
      return writeContractAsync({
        address,
        abi: cipherFlowTreasuryAbi,
        functionName: "updateEncryptedAnalytics",
        args: [score, risk],
      });
    },
    [contractAddress, writeContractAsync]
  );

  const storeMemory = useCallback(
    async (encrypted: unknown) => {
      const value = assertHex(encrypted, "Encrypted memory");
      const address = requireConfigured();
      return writeContractAsync({
        address,
        abi: cipherFlowTreasuryAbi,
        functionName: "storeEncryptedMemory",
        args: [value],
      });
    },
    [contractAddress, writeContractAsync]
  );

  const grantViewer = useCallback(
    async (viewer: Address) => {
      const address = requireConfigured();
      return writeContractAsync({
        address,
        abi: cipherFlowTreasuryAbi,
        functionName: "grantViewer",
        args: [viewer],
      });
    },
    [contractAddress, writeContractAsync]
  );

  return {
    address,
    isPending,
    isConfigured,
    depositEncrypted,
    updateAllocation,
    rebalance,
    updateAnalytics,
    storeMemory,
    grantViewer,
  };
}
