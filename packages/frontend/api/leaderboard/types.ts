import {
  ApiRecordIdentifier,
  LadderboardApiRecord,
  PaginatedApiData,
} from "../types";

// export interface LeaderboardApiResponse {
//   topUsers: PaginatedApiData<LadderboardApiRecord & ApiRecordIdentifier>;
//   thisUserPosition: LadderboardApiRecord & { position: number };
// }

export type LeaderboardApiResponse = PaginatedApiData<
  LadderboardApiRecord & ApiRecordIdentifier
>;

export interface UserLeaderboardApiResponse extends LadderboardApiRecord {
  position: number;
}
