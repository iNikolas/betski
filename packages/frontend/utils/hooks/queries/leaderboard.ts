import { usePrivy } from "@privy-io/react-auth";

import {
  getLeaderboard,
  getLeaderboardPositionByWalletAddress,
} from "@/api/leaderboard";
import { getAccessToken } from "@/utils/helpers";
import { useSearchStore } from "@/app/(auth)/admin/store";
import { useInfiniteQuery, useQuery } from "@tanstack/react-query";
import { pollingIntervalMs, solanaAddressLength } from "@/config/constants";

export function useLeaderboardInfiniteQueryData() {
  const { user } = usePrivy();

  const address = user?.wallet?.address;

  const query = useInfiniteQuery({
    queryKey: ["leaderboard", address],
    queryFn: async ({ pageParam }) => {
      const accessToken = getAccessToken();

      return await getLeaderboard({ page: pageParam, accessToken });
    },
    getNextPageParam: (lastPage) => {
      if (lastPage.top.hasNextPage) {
        return lastPage.top.currentPage + 1;
      }
    },
    getPreviousPageParam: (firstPage) => {
      if (firstPage.top.hasPreviousPage) {
        return firstPage.top.currentPage - 1;
      }
    },
    initialPageParam: 1,
    refetchInterval: pollingIntervalMs,
    staleTime: Infinity,
  });

  return query;
}

export function useLeaderboardPositionByWalletAddressQueryData() {
  const address = useSearchStore((store) => store.value);

  const query = useQuery({
    queryKey: ["leaderboard-position-by-wallet-address", address],
    queryFn: async () => {
      const accessToken = getAccessToken();

      const data = await getLeaderboardPositionByWalletAddress({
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
