import { useQuery } from "@tanstack/react-query";

import { pollingIntervalMs } from "@/config/constants";
import {
  getCurrenciesList,
  getCurrentSeedRound,
  getRecentTransactions,
  getTokenPurchaseData,
} from "@/api/trading";

import { useBearerTokenQueryData } from "./auth";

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
  const { data } = useBearerTokenQueryData();
  const accessToken = data?.accessToken;

  const query = useQuery({
    // eslint-disable-next-line @tanstack/query/exhaustive-deps
    queryKey: ["currencies-list"],
    queryFn: async () => {
      if (!accessToken) {
        throw new Error("Access token is required");
      }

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
  const { data } = useBearerTokenQueryData();
  const accessToken = data?.accessToken;

  const query = useQuery({
    // eslint-disable-next-line @tanstack/query/exhaustive-deps
    queryKey: ["recent-transactions"],
    queryFn: async () => {
      if (!accessToken) {
        throw new Error("Access token is required");
      }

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
