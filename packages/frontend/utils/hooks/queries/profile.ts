import { useInfiniteQuery, useQuery } from "@tanstack/react-query";

import { getAccessToken } from "@/utils/helpers";
import { pollingIntervalMs } from "@/config/constants";
import { useSortTypeStore } from "@/app/(auth)/profile/store";
import { getProfileDetails, getPurchaseHistory } from "@/api/profile";

export function useProfileQueryData() {
  const query = useQuery({
    queryKey: ["balance-details"],
    queryFn: async () => {
      const accessToken = getAccessToken();

      const data = await getProfileDetails({ accessToken });
      return data;
    },
    staleTime: Infinity,
    refetchInterval: pollingIntervalMs,
  });

  return query;
}

export function usePurchaseHistoryInfiniteQueryData() {
  const { type: order } = useSortTypeStore();

  const query = useInfiniteQuery({
    queryKey: ["purchase-history", order],
    queryFn: async ({ pageParam }) => {
      const accessToken = getAccessToken();

      return await getPurchaseHistory({
        page: pageParam,
        accessToken,
        order,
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
    initialPageParam: 1,
    refetchInterval: pollingIntervalMs,
    staleTime: Infinity,
  });

  return query;
}
