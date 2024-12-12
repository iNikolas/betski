import axios from "axios";

import { UserCredentials } from "@/entities/auth";
import { tablePageSize } from "@/config/constants";
import { PaginatedResult } from "@/entities/generic";
import { LeaderboardPosition } from "@/entities/leaderboard";

import { apiUrl } from "../config/constants";
import { LeaderboardApiResponse } from "./types";

export async function getLeaderboard({
  page = 1,
  accessToken,
}: UserCredentials & { page?: number }): Promise<{
  top: PaginatedResult<LeaderboardPosition>;
  user: LeaderboardPosition;
}> {
  const { data } = await axios.get<LeaderboardApiResponse>(
    `${apiUrl}/leaderboard?currentPage=${page}&limit=${tablePageSize}`,
    {
      headers: { Authorization: `Bearer ${accessToken}` },
    }
  );

  return {
    top: {
      data: data.topUsers.data.map((record, index) => ({
        rank: index + 1 + (page - 1) * tablePageSize,
        walletAddress: record.walletAddress,
        transactionValueUSD: record.totalSales,
        tokenHoldingsUSD: record.totalTokens,
      })),
      currentPage: data.topUsers.currentPage,
      totalPages: data.topUsers.totalPages,
      totalRecords: data.topUsers.totalRecords,
      hasNextPage: data.topUsers.hasNextPage,
      hasPreviousPage: data.topUsers.hasPreviousPage,
    },
    user: {
      rank: data.thisUserPosition.position,
      walletAddress: data.thisUserPosition.walletAddress,
      transactionValueUSD: data.thisUserPosition.totalSales,
      tokenHoldingsUSD: data.thisUserPosition.totalTokens,
    },
  };
}
