import { SeedRoundUpdateProperties } from "@/entities/stats";

import {
  AddTransactionFormValues,
  RevertTransactionFormValues,
} from "../types";

export const editView: Record<string, SeedRoundUpdateProperties> = {
  totalSoldUsd: "totalTokens",
  totalSoldToken: "soldTokens",
  totalAvailableTokens: "poolAvailable",
  totalAvailableTokensUsd: "poolAvailableUsd",
  totalSupply: "totalSupply",
  totalSupplyUsd: "totalSupplyUsd",
} as const;

export const revertTransactionDefaulsFormValues: RevertTransactionFormValues = {
  handlePaymentResult: false,
  applyReferralReward: false,
};

export const addTransactionDefaulsFormValues: AddTransactionFormValues = {
  amount: "",
  wallet: "",
  transactionHash: "",
  tokenPriceUsd: "",
  ...revertTransactionDefaulsFormValues,
};
