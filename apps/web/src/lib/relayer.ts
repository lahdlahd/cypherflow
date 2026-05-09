"use client";

import { createInstance, SepoliaConfig } from "@zama-fhe/relayer-sdk/web";
import { appConfig } from "./config";

export type RelayerInstance = Awaited<ReturnType<typeof createInstance>>;

let relayerPromise: Promise<RelayerInstance> | null = null;

export function clearRelayerInstance() {
  relayerPromise = null;
}

export async function getRelayerInstance(): Promise<RelayerInstance> {
  if (typeof window === "undefined") {
    throw new Error("Relayer SDK requires a browser context.");
  }

  if (!window.ethereum) {
    throw new Error("No wallet detected. Please connect a wallet.");
  }

  if (!relayerPromise) {
    relayerPromise = createInstance({
      ...SepoliaConfig,
      network: window.ethereum,
      relayerUrl: appConfig.relayerUrl,
      chainId: appConfig.chainId,
      gatewayChainId: appConfig.gatewayChainId,
    }) as Promise<RelayerInstance>;
  }

  return relayerPromise;
}
