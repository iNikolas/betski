import { ApiPaumentStatuses, CurrencyApiResponse } from "@/api/trading/types";

export interface BuyTokensOrder {
  amount: number;
  currency: string;
}

export interface RevertPaymentData {
  transactionHash: string;
  handlePaymentResult: boolean;
  handleReferralReward: boolean;
}

export type ApplyPaymentData = BuyTokensOrder &
  RevertPaymentData & {
    wallet: string;
    tokenPriceUsd: number;
  };

export interface Currency {
  id: string;
  name: string;
  img: string;
}

export interface Transaction {
  id: string;
  wallet: string;
  amount: number;
  betskiBonus?: number;
  leaderboardPos: number;
  recentTokenPurchasesAmount: number;
}

export interface PurchaseRecord {
  id: string;
  amountUSD: number;
  amountTokens: number;
  bonusTokens?: number;
  createdAt: string;
  transactionHash: string;
  destinationWalletAddress: string;
}

export interface Order {
  id: string;
  paymentId: string;
  address: string;
  amount: number;
  status: ApiPaumentStatuses;
  validUntill: string;
  network: string;
  coin: CurrencyApiResponse;
  qrCode?: string;
  tx?: string;
}

export interface TokenPurchaseData {
  tokenPriceDollars: number;
  purchaseThresholdUSD: number;
}
