import { useInfiniteQuery, useQuery } from "@tanstack/react-query";

import {
  getCurrenciesList,
  getCurrentSeedRound,
  getOrderDetails,
  getRecentTransactions,
  getTokenPurchaseData,
  getUserOrdersByWalletAddress,
} from "@/api/trading";
import {
  pollingIntervalMs,
  shortPollingIntervalMs,
  solanaAddressLength,
} from "@/config/constants";
import { getAccessToken } from "@/utils/helpers";
import { useSearchStore } from "@/app/(auth)/admin/store";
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

export function useUserOrdersByWalletAddressInfiniteQueryData() {
  const address = useSearchStore((store) => store.value);

  const query = useInfiniteQuery({
    queryKey: ["user-orders-by-wallet-address", address],
    queryFn: async ({ pageParam }) => {
      const accessToken = getAccessToken();

      return await getUserOrdersByWalletAddress({
        page: pageParam,
        accessToken,
        address,
      });
    },
    getNextPageParam: (lastPage) => {
      if (lastPage.hasNextPage) {
        return lastPage.currentPage + 1;
      }
    },
    getPreviousPageParam: (firstPage) => {
      if (firstPage.hasPreviousPage) {
        return firstPage.currentPage - 1;
      }
    },
    enabled: address.length >= solanaAddressLength.min,
    initialPageParam: 1,
    refetchInterval: pollingIntervalMs,
    staleTime: Infinity,
  });

  return query;
}
