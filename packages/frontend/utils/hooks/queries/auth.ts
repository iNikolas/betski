import { usePrivy } from "@privy-io/react-auth";
import { useQuery } from "@tanstack/react-query";

import { getTokens } from "@/api/auth";
import { pollingIntervalMs } from "@/config/constants";

export function useBearerTokenQueryData() {
  const { user, getAccessToken } = usePrivy();

  const address = user?.wallet?.address;

  if (!address) {
    throw new Error(
      "Obtaining token is possible for authenticated users with wallet only"
    );
  }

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

      console.log(signature);

      const data = await getTokens({
        address,
        signature,
      });

      return data;
    },
    staleTime: Infinity,
    refetchInterval: pollingIntervalMs,
  });

  return query;
}
