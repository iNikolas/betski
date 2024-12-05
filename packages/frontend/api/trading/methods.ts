import { SeedRound } from "@/entities/stats";

export async function getCurrentSeedRound(): Promise<SeedRound> {
  await new Promise((resolve) => {
    setTimeout(resolve, 2000);
  });

  const totalTokens = Math.ceil(Math.random() * 500000 + 1000000);

  const now = Date.now();
  const roundStartedTimestamp = now - Math.floor(Math.random() * 3 * 60 * 1000);
  const roundFinishesTimestamp = roundStartedTimestamp + 60 * 2 * 1000;

  return {
    id: "mock-seed-round",
    roundNumber: Math.ceil(Math.random() * 50 + 1),
    phaseNumber: Math.ceil(Math.random() * 150 + 20),
    totalTokens,
    soldTokens: Math.floor(Math.random() * totalTokens),
    roundStartedTimestamp,
    roundFinishesTimestamp,
  };
}
