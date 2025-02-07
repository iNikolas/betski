import { LeaderboardPosition } from "@/entities/leaderboard";
import { LeaderboardApiResponse } from "../types";

export function parseApiLeaderboardPosition(
  data: LeaderboardApiResponse["thisUserPosition"]
): LeaderboardPosition {
  return {
    rank: data.position,
    walletAddress: data.walletAddress,
    transactionValueUSD: data.totalSales,
    tokenHoldingsUSD: data.totalTokens,
  };
}
