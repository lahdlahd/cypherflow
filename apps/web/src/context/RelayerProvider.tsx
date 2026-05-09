"use client";

import { createContext, useCallback, useContext, useEffect, useMemo, useState } from "react";
import { clearRelayerInstance, getRelayerInstance, type RelayerInstance } from "../lib/relayer";
import { ensureSepoliaChain, ensureWalletConnected } from "../lib/relayer-wallet";

type RelayerContextValue = {
  instance: RelayerInstance | null;
  isReady: boolean;
  isLoading: boolean;
  error: string | null;
  refresh: () => Promise<void>;
};

const RelayerContext = createContext<RelayerContextValue | undefined>(undefined);

const MAX_RETRIES = 2;
const RETRY_DELAY_MS = 800;

function wait(ms: number) {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

export default function RelayerProvider({
  children,
}: {
  children: React.ReactNode;
}) {
  const [instance, setInstance] = useState<RelayerInstance | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const initialize = useCallback(async () => {
    setIsLoading(true);
    setError(null);

    for (let attempt = 0; attempt <= MAX_RETRIES; attempt += 1) {
      try {
        clearRelayerInstance();
        await ensureWalletConnected();
        await ensureSepoliaChain();
        const next = await getRelayerInstance();
        setInstance(next);
        setIsLoading(false);
        return;
      } catch (err) {
        const message = err instanceof Error ? err.message : "Relayer init failed.";
        setError(message);
        if (attempt < MAX_RETRIES) {
          await wait(RETRY_DELAY_MS);
        }
      }
    }

    setIsLoading(false);
  }, []);

  useEffect(() => {
    void initialize();
  }, [initialize]);

  const value = useMemo(
    () => ({
      instance,
      isReady: Boolean(instance) && !isLoading && !error,
      isLoading,
      error,
      refresh: initialize,
    }),
    [instance, isLoading, error, initialize]
  );

  return <RelayerContext.Provider value={value}>{children}</RelayerContext.Provider>;
}

export function useRelayerContext() {
  const context = useContext(RelayerContext);
  if (!context) {
    throw new Error("useRelayerContext must be used inside RelayerProvider.");
  }
  return context;
}
