import axios from "axios";
import { jwtDecode } from "jwt-decode";

import { SeedRound } from "@/entities/stats";
import { UserCredentials } from "@/entities/auth";
import { recentTransactionsAmount } from "@/config/constants";
import {
  BuyTokensOrder,
  Currency,
  Order,
  TokenPurchaseData,
  Transaction,
} from "@/entities/trading";

import { apiUrl } from "../config/constants";
import {
  BuyTokenApiResponse,
  BuyTokenDataApiResponse,
  CurrencyApiResponse,
  OrderApiResponse,
  StatsApiResponse,
  TransactionApiResponse,
} from "./types";
import { JwtApiPayload } from "../profile/types";
import { parseApiOrderData } from "./utils/helpers";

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
  const { data } = await axios.get<StatsApiResponse>(`${apiUrl}/stats`);

  return {
    id: data._id,
    roundNumber: 1,
    phaseNumber: 1,
    totalTokens: data.totalTokenSales,
    soldTokens: data.totalTokensSold,
    roundProgressPercentage: data.soldTokensInPercentage,
    poolAvailableUsd: data.availableTokensInUsdNow,
    poolAvailable: data.availableTokensNow,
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
    ...parseApiOrderData(data.payment),
    qrCode: data.qr,
    tx: data.tx,
  };
}

export async function getOrderDetails({
  orderId,
  accessToken,
}: UserCredentials & { orderId: string }): Promise<Order> {
  const { data } = await axios.get<OrderApiResponse>(
    `${apiUrl}/payments/${orderId}`,
    {
      headers: { Authorization: `Bearer ${accessToken}` },
    }
  );

  return parseApiOrderData(data);
}

export async function getWaitingOrders({
  accessToken,
}: UserCredentials): Promise<Order> {
  const payload = jwtDecode<JwtApiPayload>(accessToken);

  const { data } = await axios.get<OrderApiResponse>(
    `${apiUrl}/payments/user/${payload.id}/get-waiting-order`,
    {
      headers: { Authorization: `Bearer ${accessToken}` },
    }
  );

  return parseApiOrderData(data);
}

export async function sendSignedTx({
  accessToken,
  signedTx,
  paymentId,
}: { signedTx: string; paymentId: string } & UserCredentials): Promise<{
  success: boolean;
  signature: string;
}> {
  const { data } = await axios.post<{ success: boolean; signature: string }>(
    `${apiUrl}/payments/submit-sol-tx`,
    { signedTx, paymentId },
    {
      headers: { Authorization: `Bearer ${accessToken}` },
    }
  );

  return {
    success: data.success,
    signature: data.signature,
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
    .map((transaction, index) => ({
      id: `${transaction.account}-${transaction.amountReised}-${transaction.leaderboard.position}-${transaction.recentPurchases}-record-no-${index}`,
      wallet: transaction.account,
      amount: transaction.amountReised,
      leaderboardPos: transaction.leaderboard.position,
      recentTokenPurchasesAmount: transaction.recentPurchases,
    }))
    .slice(0, recentTransactionsAmount);
}

export async function getTokenPurchaseData(): Promise<TokenPurchaseData> {
  const { data } = await axios.get<BuyTokenDataApiResponse>(`${apiUrl}/config`);

  return {
    tokenPriceDollars: data.betskiTokenPrice,
    purchaseThresholdUSD: data.minPurchaseAmountInUsd,
  };
}
