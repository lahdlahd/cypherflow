"use client";

import { getRelayerInstance } from "./relayer";

export type EncryptedInput = {
  add64?: (value: bigint) => void;
  encrypt?: () => Promise<unknown>;
};

export async function encryptUint64(value: bigint | number) {
  const instance = await getRelayerInstance();
  if (!("encrypt64" in instance)) {
    throw new Error("Relayer SDK does not expose encrypt64.");
  }

  const safeValue = typeof value === "number" ? assertSafeNumber(value) : value;
  return (instance as { encrypt64: (v: bigint) => Promise<unknown> }).encrypt64(
    safeValue
  );
}

export async function decryptValue(ciphertext: unknown) {
  const instance = await getRelayerInstance();
  if (!("decrypt" in instance)) {
    throw new Error("Relayer SDK does not expose decrypt.");
  }

  return (instance as { decrypt: (v: unknown) => Promise<bigint> }).decrypt(
    ciphertext
  );
}

export async function createEncryptedInput(
  contractAddress: string,
  userAddress: string
): Promise<EncryptedInput> {
  const instance = await getRelayerInstance();
  if (!("createEncryptedInput" in instance)) {
    throw new Error("Relayer SDK does not expose createEncryptedInput.");
  }

  return (instance as {
    createEncryptedInput: (contract: string, user: string) => EncryptedInput;
  }).createEncryptedInput(contractAddress, userAddress);
}

export async function encryptInput64(
  contractAddress: string,
  userAddress: string,
  value: bigint | number
) {
  const input = await createEncryptedInput(contractAddress, userAddress);
  if (!input.add64 || !input.encrypt) {
    throw new Error("Encrypted input helper is missing add64/encrypt.");
  }

  const safeValue = typeof value === "number" ? assertSafeNumber(value) : value;
  input.add64(safeValue);
  return input.encrypt();
}

function assertSafeNumber(value: number): bigint {
  if (!Number.isSafeInteger(value)) {
    throw new Error("Unsafe number supplied; use bigint for large values.");
  }
  return BigInt(value);
}
