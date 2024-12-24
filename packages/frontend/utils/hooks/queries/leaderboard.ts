import { usePrivy } from "@privy-io/react-auth";

import { getAccessToken } from "@/utils/helpers";
import { getLeaderboard } from "@/api/leaderboard";
import { pollingIntervalMs } from "@/config/constants";
import { useInfiniteQuery } from "@tanstack/react-query";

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
