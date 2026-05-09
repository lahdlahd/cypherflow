"use client";

import { useRelayerContext } from "../context/RelayerProvider";

export function useRelayer() {
  return useRelayerContext();
}
