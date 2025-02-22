import {
  getLeaderboard,
  getLeaderboardPositionByWalletAddress,
  getUserLeaderboard,
} from "@/api/leaderboard";
import { getAccessToken } from "@/utils/helpers";
import { useSearchStore } from "@/app/(auth)/admin/store";
import { useInfiniteQuery, useQuery } from "@tanstack/react-query";
import { pollingIntervalMs, solanaAddressLength } from "@/config/constants";
import { useUserWallertAddress } from "../common";

export function useLeaderboardInfiniteQueryData() {
  const query = useInfiniteQuery({
    queryKey: ["leaderboard"],
    queryFn: async ({ pageParam }) => {
      return await getLeaderboard({ page: pageParam });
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

export function useUserLeaderboardPositionQueryData() {
  const address = useUserWallertAddress();

  const query = useQuery({
    queryKey: ["leaderboard-position-by-wallet-address", address],
    queryFn: async () => {
      const accessToken = getAccessToken();

      const data = await getUserLeaderboard({
        accessToken,
      });
      return data;
    },
    enabled: !!address,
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
