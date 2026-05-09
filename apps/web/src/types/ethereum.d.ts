type EthereumRequestArgs = {
  method: string;
  params?: unknown[] | object;
};

type EthereumProvider = {
  request: (args: EthereumRequestArgs) => Promise<unknown>;
};

declare global {
  interface Window {
    ethereum?: EthereumProvider;
  }
}

export {};
