export interface BalanceDetails {
  tokens: number;
}

export interface ProfileDetails {
  name: string;
  email: string;
  discordAccount: string;
}

export interface UserDetails extends ProfileDetails {
  address: string;
}
