import { useInfiniteQuery, useQuery } from "@tanstack/react-query";

import { getAccessToken } from "@/utils/helpers";
import { getActivities, getReferralStats } from "@/api/referral";
import { pollingIntervalMs } from "@/config/constants";
import { useSortTypeStore } from "@/app/(auth)/referral/store";

export function useReferralStatsQueryData() {
  const query = useQuery({
    queryKey: ["referral-stats"],
    queryFn: async () => {
      const accessToken = getAccessToken();

      const data = await getReferralStats({ accessToken });
      return data;
    },
    staleTime: Infinity,
    refetchInterval: pollingIntervalMs,
  });

  return query;
}

export function useReferralActivitiesInfiniteQueryData() {
  const { type: order } = useSortTypeStore();

  const query = useInfiniteQuery({
    queryKey: ["referral-activities", order],
    queryFn: async ({ pageParam }) => {
      const accessToken = getAccessToken();

      return await getActivities({ page: pageParam, accessToken, order });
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
