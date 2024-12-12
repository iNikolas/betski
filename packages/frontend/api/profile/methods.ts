import axios from "axios";
import { UserCredentials } from "@/entities/auth";
import { BalanceDetails, UserDetails } from "@/entities/profile";
import { PurchaseRecord } from "@/entities/trading";

import { apiUrl } from "../config/constants";
import { ProfileApiResponse } from "./types";
import { PaginatedResult } from "@/entities/generic";
import { ValueOf } from "next/dist/shared/lib/constants";
import { sortOptions, tablePageSize } from "@/config/constants";

export async function getProfileDetails({
  accessToken,
}: UserCredentials): Promise<BalanceDetails & UserDetails> {
  const { data } = await axios.get<ProfileApiResponse>(`${apiUrl}/user`, {
    headers: { Authorization: `Bearer ${accessToken}` },
  });

  return {
    tokens: data.balance,
    tokenPriceDollars: 0.035,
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
    tokenPriceDollars: 0.035,
    tokensBoughtAllTime: Math.ceil(Math.random() * 15000),
    name: data.name,
    email: data.email ?? "",
    address: data.address,
  };
}

// TODO: Delete Mock
const MOCK_PURCHASE_HISTORY: PurchaseRecord[] = Array.from(
  { length: 100 },
  (_, index) => ({
    id: `txn_${index + 1}`,
    amountUSD: +(Math.random() * 1000).toFixed(2),
    amountTokens: Math.ceil(Math.random() * 20),
    createdAt: new Date(
      Date.now() - Math.floor(Math.random() * 1e10)
    ).toISOString(),
  })
);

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
  console.log(accessToken);

  //TODO: Connect real API data
  const sortedData = [...MOCK_PURCHASE_HISTORY].sort((a, b) =>
    order === sortOptions.asc
      ? new Date(a.createdAt).getTime() - new Date(b.createdAt).getTime()
      : new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()
  );

  const totalRecords = sortedData.length;
  const totalPages = Math.ceil(totalRecords / pageSize);
  const start = (page - 1) * pageSize;
  const end = start + pageSize;
  const paginatedData = sortedData.slice(start, end);

  return new Promise((resolve) =>
    setTimeout(() => {
      resolve({
        data: paginatedData,
        currentPage: page,
        totalPages,
        totalRecords,
        hasNextPage: page < totalPages,
        hasPreviousPage: page > 1,
      });
    }, 3000)
  );
}
