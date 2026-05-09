import { createConfig, http } from "wagmi";
import { sepolia } from "wagmi/chains";
import { appConfig } from "./config";

export const wagmiConfig = createConfig({
  chains: [sepolia],
  transports: {
    [sepolia.id]: http(appConfig.sepoliaRpcUrl || undefined),
  },
});
