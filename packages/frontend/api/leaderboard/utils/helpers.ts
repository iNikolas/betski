import { LeaderboardPosition } from "@/entities/leaderboard";
import { UserLeaderboardApiResponse } from "../types";

export function parseApiLeaderboardPosition(
  data: UserLeaderboardApiResponse
): LeaderboardPosition {
  return {
    rank: data.position,
    walletAddress: data.walletAddress,
    transactionValueUSD: data.totalSales,
    tokenHoldingsUSD: data.totalTokens,
  };
}
