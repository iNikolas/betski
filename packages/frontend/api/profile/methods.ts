import axios from "axios";
import { jwtDecode } from "jwt-decode";
import { ValueOf } from "next/dist/shared/lib/constants";

import { UserCredentials } from "@/entities/auth";
import { PurchaseRecord } from "@/entities/trading";
import { PaginatedResult } from "@/entities/generic";
import { sortOptions, tablePageSize } from "@/config/constants";
import { BalanceDetails, UserDetails } from "@/entities/profile";

import { PaginatedApiData } from "../types";
import { apiUrl } from "../config/constants";
import {
  JwtApiPayload,
  ProfileApiResponse,
  PurchaseHistoryRecordApiResponse,
} from "./types";

export async function getProfileDetails({
  accessToken,
}: UserCredentials): Promise<BalanceDetails & UserDetails> {
  const { data } = await axios.get<ProfileApiResponse>(`${apiUrl}/user`, {
    headers: { Authorization: `Bearer ${accessToken}` },
  });

  return {
    tokens: data.balance,
    tokensBoughtAllTime: Math.ceil(Math.random() * 15000),
    name: data.name,
    email: data.email ?? "",
    address: data.address,
  };
}

export async function updateProfile({
  accessToken,
  name,
  email,
}: UserCredentials & Partial<{ name: string; email: string }>): Promise<
  BalanceDetails & UserDetails
> {
  const { data } = await axios.patch<ProfileApiResponse>(
    `${apiUrl}/user`,
    { name, email },
    {
      headers: { Authorization: `Bearer ${accessToken}` },
    }
  );

  return {
    tokens: data.balance,
    tokensBoughtAllTime: Math.ceil(Math.random() * 15000),
    name: data.name,
    email: data.email ?? "",
    address: data.address,
  };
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
      id: record.orderId.toString(),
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
