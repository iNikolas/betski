import { usePrivy } from "@privy-io/react-auth";
import { useInfiniteQuery, useQuery } from "@tanstack/react-query";

import { pollingIntervalMs } from "@/config/constants";
import { useSortTypeStore } from "@/app/(auth)/profile/store";
import { getProfileDetails, getPurchaseHistory } from "@/api/profile";
import { getApiAccessToken } from "@/api/auth";

export function useProfileQueryData() {
  const { user, getAccessToken } = usePrivy();
  const address = user?.wallet?.address;

  const query = useQuery({
    queryKey: ["balance-details", address],
    queryFn: async () => {
      const signature = await getAccessToken();

      if (!address || !signature) {
        throw new Error("Access token is required");
      }

      const accessToken = await getApiAccessToken({ address, signature });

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
  const { user, getAccessToken } = usePrivy();

  const address = user?.wallet?.address;

  const query = useInfiniteQuery({
    queryKey: ["purchase-history", order, address],
    queryFn: async ({ pageParam }) => {
      const signature = await getAccessToken();

      if (!signature || !address) {
        throw new Error("Access token is required");
      }

      const accessToken = await getApiAccessToken({ address, signature });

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
