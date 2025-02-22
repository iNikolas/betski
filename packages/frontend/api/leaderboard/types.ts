import {
  ApiRecordIdentifier,
  LadderboardApiRecord,
  PaginatedApiData,
} from "../types";

export type LeaderboardApiResponse = PaginatedApiData<
  LadderboardApiRecord & ApiRecordIdentifier
>;

export interface UserLeaderboardApiResponse extends LadderboardApiRecord {
  position: number;
}
