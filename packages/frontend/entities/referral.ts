export interface Referrals {
  amount: number;
}

export interface ReferralPaymentActivityRecord {
  id: string;
  createdAt: string;
  amount: number;
  address: string;
  rank: number;
}
