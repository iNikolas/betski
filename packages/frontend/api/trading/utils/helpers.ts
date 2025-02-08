import { Order } from "@/entities/trading";

import { OrderApiResponse, StatsApiResponse } from "../types";
import { SeedRound } from "@/entities/stats";

export function parseApiOrderData(data: OrderApiResponse): Order {
  return {
    id: data.orderId.toString(),
    paymentId: data._id,
    address: data.walletAddress,
    amount: data.amount,
    status: data.status,
    validUntill: data.expireAt,
    network: data.network,
    coin: data.coinId,
  };
}

export function parseApiCurrentSeedRoundData(
  data: StatsApiResponse
): SeedRound {
  return {
    id: data._id,
    roundNumber: 1,
    phaseNumber: 1,
    totalTokens: data.totalTokenSales,
    soldTokens: data.totalTokensSold,
    roundProgressPercentage: data.soldTokensInPercentage,
    poolAvailableUsd: data.availableTokensInUsdNow,
    poolAvailable: data.availableTokensNow,
    totalSupply: data.totalAvailableTokens,
    totalSupplyUsd: data.totalAvailableTokensInUsd,
  };
}
