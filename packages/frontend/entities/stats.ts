export interface SeedRound {
  id: string;
  roundNumber: number;
  phaseNumber: number;
  totalTokens: number;
  soldTokens: number;
  roundStartedTimestamp: number;
  roundFinishesTimestamp: number;
}
