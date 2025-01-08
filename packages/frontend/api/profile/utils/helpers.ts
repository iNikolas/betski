import { BalanceDetails, UserDetails } from "@/entities/profile";

import { ProfileApiResponse } from "../types";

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
  };
}
