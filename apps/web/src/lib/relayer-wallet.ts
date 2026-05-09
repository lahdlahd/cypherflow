"use client";

import { appConfig } from "./config";

export async function ensureWalletConnected() {
  if (typeof window === "undefined" || !window.ethereum) {
    throw new Error("Wallet not available in this environment.");
  }

  await window.ethereum.request({ method: "eth_requestAccounts" });
}

export async function ensureSepoliaChain() {
  if (typeof window === "undefined" || !window.ethereum) {
    throw new Error("Wallet not available in this environment.");
  }

  const chainIdHex = `0x${appConfig.chainId.toString(16)}`;

  try {
    await window.ethereum.request({
      method: "wallet_switchEthereumChain",
      params: [{ chainId: chainIdHex }],
    });
  } catch (err) {
    const error = err as { code?: number } | undefined;
    if (error?.code !== 4902) {
      throw err;
    }

    await window.ethereum.request({
      method: "wallet_addEthereumChain",
      params: [
        {
          chainId: chainIdHex,
          chainName: "Sepolia",
          nativeCurrency: {
            name: "Sepolia ETH",
            symbol: "ETH",
            decimals: 18,
          },
          rpcUrls: [appConfig.sepoliaRpcUrl],
          blockExplorerUrls: ["https://sepolia.etherscan.io"],
        },
      ],
    });
  }
}
