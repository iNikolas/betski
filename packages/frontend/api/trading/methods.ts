import axios from "axios";

import { SeedRound } from "@/entities/stats";
import { UserCredentials } from "@/entities/auth";
import { orderStatuses, recentTransactionsAmount } from "@/config/constants";
import {
  BuyTokensOrder,
  Currency,
  Order,
  Transaction,
} from "@/entities/trading";

import { apiUrl } from "../config/constants";
import {
  BuyTokenApiResponse,
  CurrencyApiResponse,
  TransactionApiResponse,
} from "./types";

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

export async function buyTokens({
  accessToken,
  amount,
  currency,
}: BuyTokensOrder & UserCredentials): Promise<Order> {
  const { data } = await axios.post<BuyTokenApiResponse>(
    `${apiUrl}/payments`,
    { usdAmount: amount, coinId: currency },
    {
      headers: { Authorization: `Bearer ${accessToken}` },
    }
  );

  return {
    id: data.payment.orderId.toString(),
    address: data.payment.walletAddress,
    amount: data.payment.amount,
    status:
      data.payment.status.toLowerCase() === "pending"
        ? orderStatuses.waiting
        : orderStatuses.completed,
    validUntill: data.payment.expireAt,
    qrCode: data.qr,
  };
}

export async function getRecentTransactions({
  accessToken,
}: UserCredentials): Promise<Transaction[]> {
  const { data } = await axios.get<TransactionApiResponse[]>(
    `${apiUrl}/payments/last-activities`,
    {
      headers: { Authorization: `Bearer ${accessToken}` },
    }
  );

  return data
    .map((transaction) => ({
      id: `${transaction.account}-${transaction.amountReised}-${transaction.leaderboard}-${transaction.recentPurchases}`,
      wallet: transaction.account,
      amount: transaction.amountReised,
      leaderboardPos: transaction.leaderboard,
      recentTokenPurchasesAmount: transaction.recentPurchases,
    }))
    .slice(0, recentTransactionsAmount);
}
