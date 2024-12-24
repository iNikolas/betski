import { useQuery } from "@tanstack/react-query";

import {
  getCurrenciesList,
  getCurrentSeedRound,
  getOrderDetails,
  getRecentTransactions,
  getTokenPurchaseData,
} from "@/api/trading";
import { getAccessToken } from "@/utils/helpers";
import { pollingIntervalMs, shortPollingIntervalMs } from "@/config/constants";
import { useActiveOrderStore } from "@/components/containers/order-modal/store";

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
  const query = useQuery({
    queryKey: ["currencies-list"],
    queryFn: async () => {
      const accessToken = getAccessToken();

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
  const query = useQuery({
    queryKey: ["recent-transactions"],
    queryFn: async () => {
      const accessToken = getAccessToken();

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

export function useOrderDetailsQueryData() {
  const { order } = useActiveOrderStore();
  const orderId = order?.paymentId;

  const query = useQuery({
    queryKey: ["order-details-data", orderId],

    queryFn: async () => {
      if (!orderId) {
        throw new Error(
          "Required data for order-details-data query is missing"
        );
      }

      const accessToken = getAccessToken();

      const data = await getOrderDetails({ accessToken, orderId });
      return data;
    },
    refetchInterval: shortPollingIntervalMs,
    enabled: !!orderId,
    retry: false,
    staleTime: Infinity,
  });

  return query;
}
