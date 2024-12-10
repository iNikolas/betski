import { getLeaderboard } from "@/api/leaderboard";
import { pollingIntervalMs } from "@/config/constants";
import { useInfiniteQuery } from "@tanstack/react-query";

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
