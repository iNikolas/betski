import axios from "axios";

import { UserCredentials } from "@/entities/auth";
import { tablePageSize } from "@/config/constants";
import { PaginatedResult } from "@/entities/generic";
import { LeaderboardPosition } from "@/entities/leaderboard";

import { apiUrl } from "../config/constants";
import { LeaderboardApiResponse, UserLeaderboardApiResponse } from "./types";
import { parseApiLeaderboardPosition } from "./utils/helpers";

export async function getLeaderboard({
  page = 1,
}: {
  page?: number;
}): Promise<PaginatedResult<LeaderboardPosition>> {
  const { data } = await axios.get<LeaderboardApiResponse>(
    `${apiUrl}/leaderboard?currentPage=${page}&limit=${tablePageSize}`
  );

  return {
    data: data.data.map((record, index) => ({
      rank: index + 1 + (page - 1) * tablePageSize,
      walletAddress: record.walletAddress,
      transactionValueUSD: record.totalSales,
      tokenHoldingsUSD: record.totalTokens,
    })),
    currentPage: data.currentPage,
    totalPages: data.totalPages,
    totalRecords: data.totalRecords,
    hasNextPage: data.hasNextPage,
    hasPreviousPage: data.hasPreviousPage,
  };
}

export async function getUserLeaderboard({
  accessToken,
}: UserCredentials): Promise<LeaderboardPosition> {
  const { data } = await axios.get<UserLeaderboardApiResponse>(
    `${apiUrl}/leaderboard/user`,
    {
      headers: { Authorization: `Bearer ${accessToken}` },
    }
  );

  return parseApiLeaderboardPosition(data);
}

export async function getLeaderboardPositionByWalletAddress({
  accessToken,
  address,
}: { address: string } & UserCredentials & {
    page?: number;
  }): Promise<LeaderboardPosition> {
  const { data } = await axios.get<UserLeaderboardApiResponse>(
    `${apiUrl}/leaderboard/${address}`,
    {
      headers: { Authorization: `Bearer ${accessToken}` },
    }
  );

  return parseApiLeaderboardPosition(data);
}
