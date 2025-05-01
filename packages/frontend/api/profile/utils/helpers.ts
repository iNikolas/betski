import { PaginatedApiData } from "@/api/types";
import { PurchaseRecord } from "@/entities/trading";
import { PaginatedResult } from "@/entities/generic";
import { BalanceDetails, UserDetails } from "@/entities/profile";

import { ProfileApiResponse, PurchaseHistoryRecordApiResponse } from "../types";

export function parseApiProfileData(
  data: ProfileApiResponse
): BalanceDetails & UserDetails {
  return {
    tokens: data.balance,
    name: data.name,
    email: data.email ?? "",
    address: data.address,
    discordAccount: data.discordAccount ?? "",
    referralCode: data.referralCode ?? "",
    referredBy: data.referredBy ?? "",
    referralTokens: data.referralsBalance,
    id: data._id,
  };
}

export function parseApiPurchaseHistoryData(
  data: PaginatedApiData<PurchaseHistoryRecordApiResponse>
): PaginatedResult<PurchaseRecord> {
  return {
    data: data.data.map((record) => ({
      id: `${record.orderId}-${record._id}-page:${data.currentPage}`,
      amountUSD: record.usdAmount,
      amountTokens: record.betskiAmount,
      bonusTokens: record.betskiBonus,
      createdAt: record.updatedAt ?? new Date().toISOString(),
      transactionHash: record.txHash ?? "",
      destinationWalletAddress: record.walletAddress,
    })),
    currentPage: data.currentPage,
    totalPages: data.totalPages,
    totalRecords: data.totalRecords,
    hasNextPage: data.hasNextPage,
    hasPreviousPage: data.hasPreviousPage,
  };
}
