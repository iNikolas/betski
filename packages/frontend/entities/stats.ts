export interface SeedRound {
  id: string;
  roundNumber: number;
  phaseNumber: number;
  totalTokens: number;
  soldTokens: number;
  roundProgressPercentage: number;
  poolAvailableUsd: number;
  poolAvailable: number;
  totalSupply: number;
  totalSupplyUsd: number;
}

export type SeedRoundUpdateProperties = keyof Omit<
  SeedRound,
  "id" | "roundNumber" | "phaseNumber"
>;
