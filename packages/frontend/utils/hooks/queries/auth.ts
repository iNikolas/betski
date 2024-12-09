import { usePrivy } from "@privy-io/react-auth";
import { useQuery } from "@tanstack/react-query";

import { getTokens } from "@/api/auth";

export function useBearerTokenQueryData() {
  const { user, getAccessToken } = usePrivy();

  const address = user?.wallet?.address;

  // TODO: Add polling mechanic to refresh accessToken befoere it expires
  const query = useQuery({
    queryKey: ["bearer-token", address],
    queryFn: async () => {
      if (!address) {
        throw new Error("Wallet address is required to authenticate");
      }

      const signature = await getAccessToken();

      if (!signature) {
        throw new Error("Failed to sign the message");
      }

      // TODO: Apply commented code to return real data from Backend
      // const data = await getTokens({
      //   address,
      //   signature,
      // });

      // TODO: Return real Tokens from Backend
      return {
        accessToken: signature,
        refreshToken: signature,
      };
    },
    enabled: !!address,
    staleTime: Infinity,
  });

  return query;
}
