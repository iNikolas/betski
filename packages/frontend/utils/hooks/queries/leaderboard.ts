import { pollingIntervalMs } from "@/config/constants";
import { useInfiniteQuery, useQuery } from "@tanstack/react-query";
import { getLeaderboard, getUserLeaderboardRank } from "@/api/leaderboard";

import { useBearerTokenQueryData } from "./auth";

export function useLeaderboardInfiniteQueryData() {
  const query = useInfiniteQuery({
    queryKey: ["leaderboard"],
    queryFn: ({ pageParam }) => getLeaderboard({ page: pageParam }),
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

export function useUserLeaderboardRankQueryData() {
  const { data: tokens } = useBearerTokenQueryData();

  const query = useQuery({
    // eslint-disable-next-line @tanstack/query/exhaustive-deps
    queryKey: ["user-leaderboard-rank"],
    queryFn: async () => {
      const accessToken = tokens?.accessToken;

      if (!accessToken) {
        throw new Error("Access token is required");
      }

      const data = await getUserLeaderboardRank({ accessToken });
      return data;
    },
    staleTime: Infinity,
    refetchInterval: pollingIntervalMs,
  });

  return query;
}
