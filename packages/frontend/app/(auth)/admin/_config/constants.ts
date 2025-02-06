import { SeedRoundUpdateProperties } from "@/entities/stats";

export const editView: Record<string, SeedRoundUpdateProperties> = {
  totalSoldUsd: "totalTokens",
  totalSoldToken: "soldTokens",
  totalAvailableTokens: "poolAvailable",
  totalAvailableTokensUsd: "poolAvailableUsd",
} as const;
