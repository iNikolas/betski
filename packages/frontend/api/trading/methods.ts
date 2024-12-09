import axios from "axios";

import { SeedRound } from "@/entities/stats";
import { UserCredentials } from "@/entities/auth";
import { BalanceDetails } from "@/entities/profile";
import { BuyTokensOrder, Currency } from "@/entities/trading";

import { apiUrl } from "../config/constants";
import { CurrencyApiResponse } from "./types";
import { getBalanceDetails } from "../profile";

export async function getCurrenciesList({
  accessToken,
}: UserCredentials): Promise<Currency[]> {
  const { data } = await axios.get<CurrencyApiResponse[]>(`${apiUrl}/coins`, {
    headers: { Authorization: `Bearer ${accessToken}` },
  });

  return data.map((currency) => ({
    id: currency._id,
    name: currency.symbol,
    img: currency.image,
  }));
}

export async function getCurrentSeedRound(): Promise<SeedRound> {
  await new Promise((resolve) => {
    setTimeout(resolve, 2000);
  });

  const totalTokens = Math.random() * 500000 + 1000000;

  const now = Date.now();
  const roundStartedTimestamp = now - Math.floor(Math.random() * 3 * 60 * 1000);
  const roundFinishesTimestamp = roundStartedTimestamp + 60 * 2 * 1000;

  return {
    id: "mock-seed-round",
    roundNumber: Math.ceil(Math.random() * 50 + 1),
    phaseNumber: Math.ceil(Math.random() * 150 + 20),
    totalTokens,
    soldTokens: Math.random() * totalTokens,
    roundStartedTimestamp,
    roundFinishesTimestamp,
  };
}

export async function buyTokens(
  data: BuyTokensOrder & UserCredentials
): Promise<BalanceDetails> {
  console.log(data);
  const newBalance = await getBalanceDetails();

  return newBalance;
}
