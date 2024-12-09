import { BalanceDetails } from "@/entities/profile";

export async function getBalanceDetails(): Promise<BalanceDetails> {
  await new Promise((resolve) => setTimeout(resolve, 1500));

  const tokens = Math.random() * 10000;

  const mockData: BalanceDetails = {
    tokens,
    tokenPriceDollars: 0.035,
    tokensBoughtAllTime: tokens + Math.random() * 20000,
  };

  return mockData;
}
