import { ApiRecordIdentifier, PaginatedApiData } from "../types";

export interface LadderboardApiRecord {
  totalSales: number;
  totalTokens: number;
  walletAddress: string;
}

export interface LeaderboardApiResponse {
  topUsers: PaginatedApiData<LadderboardApiRecord & ApiRecordIdentifier>;
  thisUserPosition: LadderboardApiRecord & { position: number };
}
