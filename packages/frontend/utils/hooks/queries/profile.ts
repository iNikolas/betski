import { useInfiniteQuery, useQuery } from "@tanstack/react-query";

import { pollingIntervalMs } from "@/config/constants";
import { useSortTypeStore } from "@/app/(auth)/profile/store";
import { getProfileDetails, getPurchaseHistory } from "@/api/profile";

import { useBearerTokenQueryData } from "./auth";

export function useProfileQueryData() {
  const { data: tokens } = useBearerTokenQueryData();

  const query = useQuery({
    // eslint-disable-next-line @tanstack/query/exhaustive-deps
    queryKey: ["balance-details"],
    queryFn: async () => {
      const accessToken = tokens?.accessToken;

      if (!accessToken) {
        throw new Error("Access token is required");
      }

      const data = await getProfileDetails({ accessToken });
      return data;
    },
    staleTime: Infinity,
    refetchInterval: pollingIntervalMs,
  });

  return query;
}

export function usePurchaseHistoryInfiniteQueryData() {
  const { data: tokens } = useBearerTokenQueryData();
  const { type: order } = useSortTypeStore();

  const query = useInfiniteQuery({
    // eslint-disable-next-line @tanstack/query/exhaustive-deps
    queryKey: ["purchase-history", order],
    queryFn: async ({ pageParam }) => {
      const accessToken = tokens?.accessToken;

      if (!accessToken) {
        throw new Error("Access token is required");
      }

      return await getPurchaseHistory({ page: pageParam, accessToken, order });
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
    initialPageParam: 1,
    refetchInterval: pollingIntervalMs,
    staleTime: Infinity,
  });

  return query;
}
