"use client";

import { PrivyProvider } from "@privy-io/react-auth";
import { toSolanaWalletConnectors } from "@privy-io/react-auth/solana";

const solanaConnectors = toSolanaWalletConnectors({
  shouldAutoConnect: false,
});

const appId = process.env.NEXT_PUBLIC_PRIVY_APP_ID;

export function AuthWalletProvider({
  children,
}: {
  children: React.ReactNode;
}) {
  if (!appId) {
    throw new Error("App ID is required to run Auth Wallet Provider");
  }

  return (
    <PrivyProvider
      appId={appId}
      config={{
        appearance: {
          theme: "dark",
          walletChainType: "solana-only",
        },
        // loginMethods: ["wallet", 'email'],
        loginMethods: ["wallet"],
        externalWallets: {
          solana: {
            connectors: solanaConnectors,
          },
        },
          // embeddedWallets: {createOnLogin: 'users-without-wallets'}
      }}
    >
      {children}
    </PrivyProvider>
  );
}
