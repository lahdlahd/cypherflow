"use client";

import { useCallback, useMemo, useState } from "react";
import { type Address, type Hex } from "viem";
import { useAccount, useReadContract } from "wagmi";
import { appConfig } from "../lib/config";
import { cipherFlowTreasuryAbi } from "../lib/contracts";
import { decryptValue } from "../lib/relayer-helpers";

export type DecryptedTreasuryState = {
  balance: bigint;
  allocationPct: bigint;
  treasuryScore: bigint;
  riskLevel: bigint;
  memorySlot: bigint;
};

type EncryptedTreasuryState = readonly [Hex, Hex, Hex, Hex, Hex];

function resolveAddress(address: string): Address | undefined {
  if (!address || !address.startsWith("0x")) {
    return undefined;
  }
  return address as Address;
}

export function useTreasuryReads() {
  const { address } = useAccount();
  const [decrypted, setDecrypted] = useState<DecryptedTreasuryState | null>(null);
  const [isDecrypting, setIsDecrypting] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const contractAddress = useMemo(
    () => resolveAddress(appConfig.treasuryAddress),
    []
  );
  const isConfigured = Boolean(contractAddress);

  const { data, refetch, isLoading } = useReadContract({
    address: contractAddress as Address,
    abi: cipherFlowTreasuryAbi,
    functionName: "getTreasuryState",
    account: address,
    query: {
      enabled: Boolean(contractAddress && address),
    },
  });

  const decryptAll = useCallback(async () => {
    if (!data) {
      return;
    }

    setIsDecrypting(true);
    setError(null);

    try {
      const [balance, allocationPct, treasuryScore, riskLevel, memorySlot] =
        data as EncryptedTreasuryState;

      const [decBalance, decAllocation, decScore, decRisk, decMemory] =
        await Promise.all([
          decryptValue(balance),
          decryptValue(allocationPct),
          decryptValue(treasuryScore),
          decryptValue(riskLevel),
          decryptValue(memorySlot),
        ]);

      setDecrypted({
        balance: decBalance,
        allocationPct: decAllocation,
        treasuryScore: decScore,
        riskLevel: decRisk,
        memorySlot: decMemory,
      });
    } catch (err) {
      const message = err instanceof Error ? err.message : "Decryption failed.";
      setError(message);
    } finally {
      setIsDecrypting(false);
    }
  }, [data]);

  return {
    encryptedState: data as EncryptedTreasuryState | undefined,
    decrypted,
    isLoading,
    isDecrypting,
    error: error ?? (!isConfigured ? "Treasury contract address not configured." : null),
    decryptAll,
    refetch,
    isConfigured,
  };
}
