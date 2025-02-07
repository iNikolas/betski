import axios from "axios";

import { UserCredentials } from "@/entities/auth";
import { sortOptions, tablePageSize } from "@/config/constants";
import { PaginatedResult } from "@/entities/generic";
import { ReferralPaymentActivityRecord, Referrals } from "@/entities/referral";

import {
  ReferralPaymentActivityRecordApiResponse,
  ReferralStatsApiResponse,
} from "./types";
import { apiUrl } from "../config/constants";
import { PaginatedApiData } from "../types";
import { ValueOf } from "next/dist/shared/lib/constants";

export async function getReferralStats({
  accessToken,
}: UserCredentials): Promise<Referrals> {
  const { data } = await axios.get<ReferralStatsApiResponse>(
    `${apiUrl}/referral`,
    {
      headers: { Authorization: `Bearer ${accessToken}` },
    }
  );

  return { amount: data.amount };
}

export async function getReferralStatsByWalletAddress({
  accessToken,
  address,
}: { address: string } & UserCredentials): Promise<Referrals> {
  const { data } = await axios.get<ReferralStatsApiResponse>(
    `${apiUrl}/referral/${address}`,
    {
      headers: { Authorization: `Bearer ${accessToken}` },
    }
  );

  return { amount: data.amount };
}

export async function getActivities({
  page = 1,
  pageSize = tablePageSize,
  order,
  accessToken,
}: UserCredentials & {
  page?: number;
  pageSize?: number;
  order: ValueOf<typeof sortOptions>;
}): Promise<PaginatedResult<ReferralPaymentActivityRecord>> {
  const { data } = await axios.get<
    PaginatedApiData<ReferralPaymentActivityRecordApiResponse>
  >(
    `${apiUrl}/referral/activities?currentPage=${page}&limit=${pageSize}&sortOrder=${
      order === sortOptions.asc ? "asc" : "desc"
    }`,
    {
      headers: { Authorization: `Bearer ${accessToken}` },
    }
  );

  return {
    data: data.data.map((record) => ({
      id: record._id,
      createdAt: record.createdAt ?? new Date().toISOString(),
      amount: record.amount,
      address: record.userAddress,
      rank: record.leaderboard.position,
    })),
    currentPage: data.currentPage,
    totalPages: data.totalPages,
    totalRecords: data.totalRecords,
    hasNextPage: data.hasNextPage,
    hasPreviousPage: data.hasPreviousPage,
  };
}
