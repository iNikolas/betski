import { useInfiniteQuery, useQuery } from "@tanstack/react-query";

import {
  getActivities,
  getReferralStats,
  getReferralStatsByWalletAddress,
} from "@/api/referral";
import { getAccessToken } from "@/utils/helpers";
import { useSearchStore } from "@/app/(auth)/admin/store";
import { useSortTypeStore } from "@/app/(auth)/referral/store";
import { pollingIntervalMs, solanaAddressLength } from "@/config/constants";

import { useUserWallertAddress } from "../common";

export function useReferralStatsQueryData() {
  const address = useUserWallertAddress();

  const query = useQuery({
    queryKey: ["referral-stats", address],
    queryFn: async () => {
      const accessToken = getAccessToken();

      const data = await getReferralStats({ accessToken });
      return data;
    },
    staleTime: Infinity,
    refetchInterval: pollingIntervalMs,
    enabled: !!address,
  });

  return query;
}

export function useReferralStatsByWalletAddressQueryData() {
  const address = useSearchStore((store) => store.value);

  const query = useQuery({
    queryKey: ["referral-stats-by-wallet-address", address],
    queryFn: async () => {
      const accessToken = getAccessToken();

      const data = await getReferralStatsByWalletAddress({
        accessToken,
        address,
      });
      return data;
    },
    enabled: address.length >= solanaAddressLength.min,
    staleTime: Infinity,
  });

  return query;
}

export function useReferralActivitiesInfiniteQueryData() {
  const { type: order } = useSortTypeStore();
  const address = useUserWallertAddress();

  const query = useInfiniteQuery({
    queryKey: ["referral-activities", order, address],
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
    enabled: !!address,
  });

  return query;
}
