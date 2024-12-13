import { usePrivy } from "@privy-io/react-auth";

import { pollingIntervalMs } from "@/config/constants";
import { useInfiniteQuery } from "@tanstack/react-query";
import { getLeaderboard } from "@/api/leaderboard";
import { getApiAccessToken } from "@/api/auth";

export function useLeaderboardInfiniteQueryData() {
  const { user, getAccessToken } = usePrivy();

  const address = user?.wallet?.address;

  const query = useInfiniteQuery({
    queryKey: ["leaderboard", address],
    queryFn: async ({ pageParam }) => {
      const signature = await getAccessToken();

      if (!address || !signature) {
        throw new Error(
          "Can't update user details without actual access token"
        );
      }

      const accessToken = await getApiAccessToken({ address, signature });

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
