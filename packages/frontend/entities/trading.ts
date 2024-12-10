export interface BuyTokensOrder {
  amount: number;
  currency: string;
}

export interface Currency {
  id: string;
  name: string;
  img: string;
}

export interface Transaction {
  id: string;
  wallet: string;
  amount: number;
  leaderboardPos: number;
  recentTokenPurchasesAmount: number;
}
