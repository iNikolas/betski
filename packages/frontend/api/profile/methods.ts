import axios from "axios";
import { jwtDecode } from "jwt-decode";
import { ValueOf } from "next/dist/shared/lib/constants";

import {
  BalanceDetails,
  ProfileDetails,
  UserDetails,
} from "@/entities/profile";
import { UserCredentials } from "@/entities/auth";
import { PurchaseRecord } from "@/entities/trading";
import { PaginatedResult } from "@/entities/generic";
import { sortOptions, tablePageSize } from "@/config/constants";

import { PaginatedApiData } from "../types";
import { apiUrl } from "../config/constants";
import {
  JwtApiPayload,
  ProfileApiResponse,
  PurchaseHistoryRecordApiResponse,
} from "./types";
import { parseApiProfileData } from "./utils/helpers";

export async function getProfileDetails({
  accessToken,
}: UserCredentials): Promise<BalanceDetails & UserDetails> {
  const { data } = await axios.get<ProfileApiResponse>(`${apiUrl}/user`, {
    headers: { Authorization: `Bearer ${accessToken}` },
  });

  return parseApiProfileData(data);
}

export async function updateProfile({
  accessToken,
  name,
  email,
  discordAccount,
  referredBy,
}: UserCredentials & Partial<ProfileDetails>): Promise<
  BalanceDetails & UserDetails
> {
  const { data } = await axios.patch<ProfileApiResponse>(
    `${apiUrl}/user`,
    { name, email, discordAccount, referralCode: referredBy },
    {
      headers: { Authorization: `Bearer ${accessToken}` },
    }
  );

  return parseApiProfileData(data);
}

export async function getPurchaseHistory({
  page,
  pageSize = tablePageSize,
  order,
  accessToken,
}: {
  page: number;
  pageSize?: number;
  order: ValueOf<typeof sortOptions>;
} & UserCredentials): Promise<PaginatedResult<PurchaseRecord>> {
  const user = jwtDecode<JwtApiPayload>(accessToken);

  const { data } = await axios.get<
    PaginatedApiData<PurchaseHistoryRecordApiResponse>
  >(
    `${apiUrl}/user/${user.id}/payments?currentPage=${page}&limit=${pageSize}&sortBy=expireAt&sortOrder=${order === sortOptions.asc ? "asc" : "desc"}`,
    {
      headers: { Authorization: `Bearer ${accessToken}` },
    }
  );

  return {
    data: data.data.map((record) => ({
      id: `${record.orderId}-${record._id}-page:${data.currentPage}`,
      amountUSD: record.usdAmount,
      amountTokens: record.betskiAmount,
      createdAt: record.updatedAt ?? new Date().toISOString(),
    })),
    currentPage: data.currentPage,
    totalPages: data.totalPages,
    totalRecords: data.totalRecords,
    hasNextPage: data.hasNextPage,
    hasPreviousPage: data.hasPreviousPage,
  };
}
