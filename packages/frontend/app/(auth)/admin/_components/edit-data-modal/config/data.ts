import { editView } from "@/app/(auth)/admin/_config/constants";

export const viewDetails = {
  [editView.totalAvailableTokens]: { title: "Total Available Tokens" },
  [editView.totalAvailableTokensUsd]: {
    title: "Total Available Tokens in USD",
  },
  [editView.totalSoldUsd]: { title: "Total Sold USD" },
  [editView.totalSoldToken]: { title: "Total Sold Token" },
  [editView.totalSupply]: { title: "Total Supply" },
  [editView.totalSupplyUsd]: { title: "Total Supply in USD" },
} as const;
