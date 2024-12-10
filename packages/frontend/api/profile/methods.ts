import axios from "axios";
import { UserCredentials } from "@/entities/auth";
import { BalanceDetails } from "@/entities/profile";

import { apiUrl } from "../config/constants";
import { ProfileApiResponse } from "./types";

export async function getProfileDetails({
  accessToken,
}: UserCredentials): Promise<BalanceDetails> {
  const { data } = await axios.get<ProfileApiResponse>(`${apiUrl}/user`, {
    headers: { Authorization: `Bearer ${accessToken}` },
  });

  return {
    tokens: data.balance,
    tokenPriceDollars: 0.035,
  };
}
