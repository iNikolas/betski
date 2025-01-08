import {
  ApiRecordIdentifier,
  LadderboardApiRecord,
  PaginatedApiData,
} from "../types";

export interface LeaderboardApiResponse {
  topUsers: PaginatedApiData<LadderboardApiRecord & ApiRecordIdentifier>;
  thisUserPosition: LadderboardApiRecord & { position: number };
}
