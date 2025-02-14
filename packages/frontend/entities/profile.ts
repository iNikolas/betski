export interface BalanceDetails {
  tokens: number;
  referralTokens: number;
}

export interface ProfileDetails {
  name: string;
  email: string;
  discordAccount: string;
  referredBy: string;
}

export interface UserDetails extends ProfileDetails {
  address: string;
  referralCode: string;
  id: string;
}
