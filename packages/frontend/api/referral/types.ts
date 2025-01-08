import { ApiRecordIdentifier, LadderboardApiRecord } from "../types";

export interface ReferralStatsApiResponse {
  amount: number;
}

export interface ReferralPaymentActivityRecordApiResponse
  extends ApiRecordIdentifier {
  orderId: number;
  referralId: string;
  amount: number;
  userAddress: string;
  leaderboard: LadderboardApiRecord & { position: number };
}
