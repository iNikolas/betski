"use client";

import { ReactNode } from "react";
import { WagmiProvider } from "wagmi";
import { createAppKit } from "@reown/appkit/react";
import { mainnet, solana } from "@reown/appkit/networks";
import { WagmiAdapter } from "@reown/appkit-adapter-wagmi";

const projectId = "4acf910234d1432627bbbcd43c4f7ca9";
const metadata = {
  name: "AppKit",
  description: "AppKit Example",
  url: "https://example.com",
  icons: ["https://avatars.githubusercontent.com/u/179229932"],
};

export const wagmiAdapter = new WagmiAdapter({
  networks: [mainnet, solana],
  projectId,
  ssr: true,
});

createAppKit({
  adapters: [wagmiAdapter],
  networks: [mainnet, solana],
  projectId,
  metadata,
  showWallets: false,
  allWallets: "HIDE",
  enableWalletConnect: false,
  features: {
    email: false,
    socials: [],
    swaps: false,
    analytics: false,
  },
});

export function ConnectProvider({ children }: { children: ReactNode }) {
  return (
    <WagmiProvider config={wagmiAdapter.wagmiConfig}>{children}</WagmiProvider>
  );
}
