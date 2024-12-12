import { pollingIntervalMs } from "@/config/constants";
import { useInfiniteQuery } from "@tanstack/react-query";
import { getLeaderboard } from "@/api/leaderboard";

import { useBearerTokenQueryData } from "./auth";

export function useLeaderboardInfiniteQueryData() {
  const { data: tokens } = useBearerTokenQueryData();

  const query = useInfiniteQuery({
    // eslint-disable-next-line @tanstack/query/exhaustive-deps
    queryKey: ["leaderboard"],
    queryFn: async ({ pageParam }) => {
      const accessToken = tokens?.accessToken;

      if (!accessToken) {
        throw new Error("Access token is required");
      }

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
