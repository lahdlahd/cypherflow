export const appConfig = {
  sepoliaRpcUrl: process.env.NEXT_PUBLIC_SEPOLIA_RPC_URL ?? "",
  relayerUrl:
    process.env.NEXT_PUBLIC_RELAYER_URL ?? "https://relayer.testnet.zama.org",
  chainId: Number(process.env.NEXT_PUBLIC_CHAIN_ID ?? "11155111"),
  gatewayChainId: Number(process.env.NEXT_PUBLIC_GATEWAY_CHAIN_ID ?? "10901"),
  treasuryAddress: (process.env.NEXT_PUBLIC_TREASURY_ADDRESS ?? "") as `0x${string}`,
};
