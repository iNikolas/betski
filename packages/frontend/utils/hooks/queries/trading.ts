import { usePrivy } from "@privy-io/react-auth";
import { useQuery } from "@tanstack/react-query";

import { getApiAccessToken } from "@/api/auth";
import { pollingIntervalMs } from "@/config/constants";
import {
  getCurrenciesList,
  getCurrentSeedRound,
  getRecentTransactions,
  getTokenPurchaseData,
} from "@/api/trading";

export function useCurrentSeedRoundQueryData() {
  const query = useQuery({
    queryKey: ["current-seed"],
    queryFn: async () => {
      const data = await getCurrentSeedRound();
      return data;
    },
    staleTime: Infinity,
    refetchInterval: pollingIntervalMs,
  });

  return query;
}

export function useCurrenciesListDataQuery() {
  const { user, getAccessToken } = usePrivy();
  const address = user?.wallet?.address;

  const query = useQuery({
    queryKey: ["currencies-list", address],
    queryFn: async () => {
      const signature = await getAccessToken();

      if (!address || !signature) {
        throw new Error("Access token is required");
      }

      const accessToken = await getApiAccessToken({ address, signature });

      const data = await getCurrenciesList({
        accessToken,
      });
      return data;
    },
    staleTime: Infinity,
  });

  return query;
}

export function useRecentTransactionsQueryData() {
  const { user, getAccessToken } = usePrivy();
  const address = user?.wallet?.address;

  const query = useQuery({
    queryKey: ["recent-transactions", address],
    queryFn: async () => {
      const signature = await getAccessToken();

      if (!address || !signature) {
        throw new Error("Access token is required");
      }

      const accessToken = await getApiAccessToken({ address, signature });

      const data = await getRecentTransactions({
        accessToken,
      });
      return data;
    },
    staleTime: Infinity,
    refetchInterval: pollingIntervalMs,
  });

  return query;
}

export function useTokenPurchaseQueryData() {
  const query = useQuery({
    queryKey: ["token-purchase-data"],

    queryFn: async () => {
      const data = await getTokenPurchaseData();
      return data;
    },
    staleTime: Infinity,
  });

  return query;
}
