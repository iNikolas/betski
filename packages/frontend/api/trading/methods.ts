import axios from "axios";
import { jwtDecode } from "jwt-decode";

import {
  ApplyPaymentData,
  BuyTokensOrder,
  Currency,
  Order,
  PurchaseRecord,
  RevertPaymentData,
  TokenPurchaseData,
  Transaction,
} from "@/entities/trading";
import { UserCredentials } from "@/entities/auth";
import {
  recentTransactionsAmount,
  sortOptions,
  tablePageSize,
} from "@/config/constants";
import { SeedRound, SeedRoundUpdateProperties } from "@/entities/stats";

import {
  BuyTokenApiResponse,
  BuyTokenDataApiResponse,
  CurrencyApiResponse,
  OrderApiResponse,
  StatsApiResponse,
  TransactionApiResponse,
} from "./types";
import {
  parseApiCurrentSeedRoundData,
  parseApiOrderData,
} from "./utils/helpers";
import {
  JwtApiPayload,
  PurchaseHistoryRecordApiResponse,
} from "../profile/types";
import { PaginatedApiData } from "../types";
import { apiUrl, currentSeedRoundPropertiesMapper } from "../config/constants";
import { parseApiPurchaseHistoryData } from "../profile/utils/helpers";
import { ValueOf } from "next/dist/shared/lib/constants";
import { PaginatedResult } from "@/entities/generic";

export async function getCurrenciesList(): Promise<Currency[]> {
  const { data } = await axios.get<CurrencyApiResponse[]>(`${apiUrl}/coins`);

  return data.map((currency) => ({
    id: currency._id,
    name: currency.symbol,
    img: currency.image,
  }));
}

export async function getCurrentSeedRound(): Promise<SeedRound> {
  const { data } = await axios.get<StatsApiResponse>(`${apiUrl}/stats`);

  return parseApiCurrentSeedRoundData(data);
}

export async function updateCurrentSeedRound({
  accessToken,
  field,
  value,
}: {
  field: SeedRoundUpdateProperties;
  value: number;
} & UserCredentials): Promise<SeedRound> {
  const apiField = currentSeedRoundPropertiesMapper[field];

  const { data } = await axios.patch<StatsApiResponse>(
    `${apiUrl}/stats`,
    { field: apiField, value },
    {
      headers: {
        Authorization: `Bearer ${accessToken}`,
      },
    }
  );

  return parseApiCurrentSeedRoundData(data);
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

export async function applyPayment({
  accessToken,
  amount,
  currency,
  wallet,
  transactionHash,
  tokenPriceUsd,
  handlePaymentResult,
  handleReferralReward,
}: ApplyPaymentData & UserCredentials): Promise<Order> {
  const { data } = await axios.post<OrderApiResponse>(
    `${apiUrl}/payments/apply`,
    {
      usdAmount: amount,
      coinId: currency,
      walletAddress: wallet,
      transactionHash,
      tokenPriceUsd,
      calculateStatistic: handlePaymentResult,
      applyReferralReward: handleReferralReward,
    },
    {
      headers: { Authorization: `Bearer ${accessToken}` },
    }
  );

  return {
    ...parseApiOrderData(data),
  };
}

export async function revertPayment({
  accessToken,
  transactionHash,
  handlePaymentResult,
  handleReferralReward,
}: RevertPaymentData & UserCredentials) {
  await axios.post(
    `${apiUrl}/payments/revert`,
    {
      transactionHash,
      calculateStatistic: handlePaymentResult,
      applyReferralReward: handleReferralReward,
    },
    {
      headers: { Authorization: `Bearer ${accessToken}` },
    }
  );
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

export async function getUserOrdersByWalletAddress({
  page,
  pageSize = tablePageSize,
  order = sortOptions.desc,
  address,
  accessToken,
}: {
  page: number;
  pageSize?: number;
  order?: ValueOf<typeof sortOptions>;
  address: string;
} & UserCredentials): Promise<PaginatedResult<PurchaseRecord>> {
  const { data } = await axios.get<
    PaginatedApiData<PurchaseHistoryRecordApiResponse>
  >(
    `${apiUrl}/payments/transactions/${address}?currentPage=${page}&limit=${pageSize}&sortBy=updatedAt&sortOrder=${
      order === sortOptions.asc ? "asc" : "desc"
    }`,
    {
      headers: { Authorization: `Bearer ${accessToken}` },
    }
  );

  return parseApiPurchaseHistoryData(data);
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

export async function getRecentTransactions(): Promise<Transaction[]> {
  const { data } = await axios.get<TransactionApiResponse[]>(
    `${apiUrl}/payments/last-activities`
  );

  return data
    .map((transaction, index) => ({
      id: `${transaction.account}-${transaction.amountReised}-${transaction.leaderboard.position}-${transaction.recentPurchases}-record-no-${index}`,
      wallet: transaction.account,
      amount: transaction.amountReised,
      betskiBonus: transaction.betskiBonus,
      leaderboardPos: transaction.leaderboard.position,
      recentTokenPurchasesAmount: transaction.recentPurchases,
    }))
    // .slice(0, recentTransactionsAmount);
}

export async function getTokenPurchaseData(): Promise<TokenPurchaseData> {
  const { data } = await axios.get<BuyTokenDataApiResponse>(`${apiUrl}/config`);

  return {
    tokenPriceDollars: data.betskiTokenPrice,
    purchaseThresholdUSD: data.minPurchaseAmountInUsd,
  };
}
