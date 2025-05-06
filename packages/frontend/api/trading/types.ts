import { ValueOf } from "next/dist/shared/lib/constants";

import { apiPaymentStatuses } from "../config/constants";
import { LadderboardApiRecord } from "../types";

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

export type ApiPaumentStatuses = ValueOf<typeof apiPaymentStatuses>;

export interface OrderApiResponse {
  amount: number;
  betskiAmount: number;
  coinId: CurrencyApiResponse;
  createdAt: string;
  durationMinutes: number;
  expireAt: string;
  network: string;
  orderId: number;
  status: ApiPaumentStatuses;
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
  betskiBonus?: number;
  leaderboard: {
    position: number;
  } & LadderboardApiRecord;
  recentPurchases: number;
}

export interface StatsApiResponse {
  _id: string;
  __v: number;
  totalTokensSold: number;
  totalTokenSales: number;
  totalAvailableTokensInUsd: number;
  totalAvailableTokens: number;
  availableTokensInUsdNow: number;
  availableTokensNow: number;
  soldTokensInPercentage: number;
  createdAt: string;
  updatedAt: string;
}

export interface BuyTokenDataApiResponse {
  betskiTokenPrice: number;
  minPurchaseAmountInUsd: number;
}
