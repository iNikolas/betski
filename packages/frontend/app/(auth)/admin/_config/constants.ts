import { SeedRoundUpdateProperties } from "@/entities/stats";

import { AddTransactionFormValues } from "../types";

export const editView: Record<string, SeedRoundUpdateProperties> = {
  totalSoldUsd: "totalTokens",
  totalSoldToken: "soldTokens",
  totalAvailableTokens: "poolAvailable",
  totalAvailableTokensUsd: "poolAvailableUsd",
  totalSupply: "totalSupply",
  totalSupplyUsd: "totalSupplyUsd",
} as const;

export const addTransactionDefaulsFormValues: AddTransactionFormValues = {
  amount: "",
  wallet: "",
  transactionHash: "",
  tokenPriceUsd: "",
  handlePaymentResult: false,
  applyReferralReward: false,
};
