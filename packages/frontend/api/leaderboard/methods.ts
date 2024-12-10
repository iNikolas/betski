import { UserCredentials } from "@/entities/auth";
import { PaginatedResult } from "@/entities/generic";
import { leaderboardPageSize } from "@/config/constants";
import { LeaderboardPosition } from "@/entities/leaderboard";

// TODO: Remove mock function
const generateSolanaWallet = (): string => {
  const characters =
    "123456789ABCDEFGHJKLMNPQRSTUVWXYZabcdefghijkmnopqrstuvwxyz";
  return Array.from(
    { length: 44 },
    () => characters[Math.floor(Math.random() * characters.length)]
  ).join("");
};

// TODO: Remove mock function
const generateMockLeaderboard = (
  totalRecords: number
): LeaderboardPosition[] => {
  return Array.from({ length: totalRecords }, (_, index) => ({
    rank: index + 1,
    walletAddress: generateSolanaWallet(),
    transactionValueUSD: parseFloat((Math.random() * 100000).toFixed(2)),
    tokenHoldingsUSD:
      index === 0 ? parseFloat((Math.random() * 500000).toFixed(2)) : undefined,
  }));
};

//TODO : Remove mock constants
const totalRecords = 100;
const mockLeaderboard = generateMockLeaderboard(totalRecords);

export async function getLeaderboard({
  page = 1,
}): Promise<PaginatedResult<LeaderboardPosition>> {
  // TODO: Remove Simulate API delay, add real API call
  await new Promise((resolve) => setTimeout(resolve, 2000));

  const totalPages = Math.ceil(totalRecords / leaderboardPageSize);
  const startIndex = (page - 1) * leaderboardPageSize;
  const endIndex = page * leaderboardPageSize;

  const paginatedData = mockLeaderboard.slice(startIndex, endIndex);

  return {
    data: paginatedData,
    currentPage: page,
    totalPages,
    totalRecords: totalRecords,
    hasNextPage: page < totalPages,
    hasPreviousPage: page > 1,
  };
}

export async function getUserLeaderboardRank({
  accessToken,
}: UserCredentials): Promise<LeaderboardPosition> {
  // TODO: Remove Simulate API delay, add real API call
  await new Promise((resolve) => setTimeout(resolve, 2000));

  console.log(accessToken);

  // TODO: Write real implementation
  return generateMockLeaderboard(1)[0];
}
