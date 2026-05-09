"use client";

import { WagmiProvider } from "wagmi";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { wagmiConfig } from "../src/lib/wagmi";
import RelayerProvider from "../src/context/RelayerProvider";

const queryClient = new QueryClient();

export default function Providers({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <WagmiProvider config={wagmiConfig}>
      <QueryClientProvider client={queryClient}>
        <RelayerProvider>{children}</RelayerProvider>
      </QueryClientProvider>
    </WagmiProvider>
  );
}
