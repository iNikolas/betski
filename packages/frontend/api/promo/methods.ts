import axios from "axios";

import { ReferralPromo } from "@/entities/promo";
import { UserCredentials } from "@/entities/auth";
import { transformToSentenceCase } from "@/utils/helpers";

import { PromoApiResponse } from "./types";
import { apiUrl } from "../config/constants";
import { getProfileDetailsById } from "../profile";
import { promoApiTypes } from "./config/constants";

export async function getActivePromos({
  accessToken,
}: UserCredentials): Promise<ReferralPromo[]> {
  const { data } = await axios.get<PromoApiResponse[]>(`${apiUrl}/promo`, {
    headers: {
      Authorization: `Bearer ${accessToken}`,
    },
  });

  const usersData = await Promise.all(
    data
      .reduce<string[]>((acc, record) => {
        const userId = record.data.userId;

        if (acc.includes(userId)) {
          return acc;
        }

        return [...acc, userId];
      }, [])
      .map((id) => getProfileDetailsById({ accessToken, id }))
  );

  return data.map((record) => {
    const user = usersData.find((u) => u.id === record.data.userId);

    if (!user) {
      throw new Error("Data is incomlete");
    }

    return {
      id: record._id,
      name: record.title,
      description: record.description,
      validUntill: record.validUntill,
      type: transformToSentenceCase(record.type),
      bonusPercentage: (record.data.multiplier - 1) * 100,
      code: user.referralCode,
      userAddress: user.address,
    };
  });
}

export async function createPromo({
  accessToken,
  name,
  description,
  validUntill,
  bonusPercentage,
  userAddress,
  code,
}: Omit<ReferralPromo, "id" | "type"> &
  UserCredentials): Promise<ReferralPromo> {
  const { data } = await axios.post<PromoApiResponse>(
    `${apiUrl}/promo`,
    {
      type: promoApiTypes.referral,
      title: name,
      description,
      validUntill,
      data: {
        multiplier: 1 + bonusPercentage / 100,
        address: userAddress,
        promocode: code,
      },
    },
    {
      headers: {
        Authorization: `Bearer ${accessToken}`,
      },
    }
  );

  return {
    id: data._id,
    name: data.title,
    description: data.description,
    validUntill: data.validUntill,
    type: transformToSentenceCase(data.type),
    bonusPercentage: (data.data.multiplier - 1) * 100,
    code,
    userAddress,
  };
}

export async function deletePromo({
  accessToken,
  id,
}: { id: string } & UserCredentials): Promise<{ id: string }> {
  await axios.delete(`${apiUrl}/promo/${id}`, {
    headers: {
      Authorization: `Bearer ${accessToken}`,
    },
  });

  return { id };
}
