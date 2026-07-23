import { createConfig, http } from "wagmi";
import { defineChain } from "viem";

export const iopnTestnet = defineChain({
  id: 3939, // sementara, nanti kita verifikasi
  name: "IOPN Testnet",
  nativeCurrency: {
    name: "IOPN",
    symbol: "IOPN",
    decimals: 18,
  },
  rpcUrls: {
    default: {
      http: ["https://rpc.testnet.iopn.network"],
    },
  },
  blockExplorers: {
    default: {
      name: "IOPN Explorer",
      url: "https://testnet.iopn.tech",
    },
  },
});

export const config = createConfig({
  chains: [iopnTestnet],
  transports: {
    [iopnTestnet.id]: http(),
  },
});