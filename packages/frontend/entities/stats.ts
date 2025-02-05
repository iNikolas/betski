export interface SeedRound {
  id: string;
  roundNumber: number;
  phaseNumber: number;
  totalTokens: number;
  soldTokens: number;
  roundProgressPercentage: number;
  poolAvailableUsd: number;
  poolAvailable: number;
}
