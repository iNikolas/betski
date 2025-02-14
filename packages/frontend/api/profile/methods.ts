import axios from "axios";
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
import { ProfileApiResponse, PurchaseHistoryRecordApiResponse } from "./types";
import {
  parseApiProfileData,
  parseApiPurchaseHistoryData,
} from "./utils/helpers";

export async function getProfileDetails({
  accessToken,
}: UserCredentials): Promise<BalanceDetails & UserDetails> {
  const { data } = await axios.get<ProfileApiResponse>(`${apiUrl}/user`, {
    headers: { Authorization: `Bearer ${accessToken}` },
  });

  return parseApiProfileData(data);
}

export async function getProfileDetailsById({
  accessToken,
  id,
}: { id: string } & UserCredentials): Promise<BalanceDetails & UserDetails> {
  const { data } = await axios.get<ProfileApiResponse>(`${apiUrl}/user/${id}`, {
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
  const { data } = await axios.get<
    PaginatedApiData<PurchaseHistoryRecordApiResponse>
  >(
    `${apiUrl}/user/payments?currentPage=${page}&limit=${pageSize}&sortBy=expireAt&sortOrder=${
      order === sortOptions.asc ? "asc" : "desc"
    }`,
    {
      headers: { Authorization: `Bearer ${accessToken}` },
    }
  );

  return parseApiPurchaseHistoryData(data);
}
