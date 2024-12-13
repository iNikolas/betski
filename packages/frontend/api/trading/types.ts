import { LadderboardApiRecord } from "../leaderboard/types";

export interface CurrencyApiResponse {
  coinGeckoId: string;
  createdAt: string;
  decimals: number;
  image: string;
  isNative: boolean;
  name: string;
  nativeChain: string;
  symbol: string;
  updatedAt: string;
  __v: number;
  _id: string;
}

export interface OrderApiResponse {
  amount: number;
  betskiAmount: number;
  coinId: string;
  createdAt: string;
  durationMinutes: number;
  expireAt: string;
  network: string;
  orderId: number;
  status: string;
  updatedAt: string;
  usdAmount: number;
  userId: string;
  walletAddress: string;
  __v: number;
  _id: string;
}

export interface BuyTokenApiResponse {
  payment: OrderApiResponse;
  qr: string;
  tx?: string;
}

export interface TransactionApiResponse {
  account: string;
  amountReised: number;
  leaderboard: {
    position: number;
  } & LadderboardApiRecord;
  recentPurchases: number;
}

export interface StatsApiResponse {
  totalTokensSold: number;
  totalTokenSales: number;
}

export interface BuyTokenDataApiResponse {
  betskiTokenPrice: number;
  minPurchaseAmountInUsd: number;
}
