import React from "react";
import { jwtDecode } from "jwt-decode";
import { usePrivy } from "@privy-io/react-auth";
import { useQuery } from "@tanstack/react-query";

import { getTokens } from "@/api/auth";
import { prefetchToketTimeMs } from "@/config/constants";

export function useBearerTokenQueryData() {
  const [refetchInterval, setRefetchInterval] = React.useState(0);
  const { user, getAccessToken } = usePrivy();

  const address = user?.wallet?.address;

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

      const data = await getTokens({
        address,
        signature,
      });

      const expiresTimestampMs = (jwtDecode(data.accessToken).exp ?? 0) * 1000;

      if (expiresTimestampMs) {
        setRefetchInterval(
          expiresTimestampMs - Date.now() - prefetchToketTimeMs
        );
      }

      return data;
    },
    ...(!!refetchInterval && { refetchInterval }),
    enabled: !!address,
    staleTime: Infinity,
  });

  return query;
}
