import { nanoid } from "nanoid";

import { UserModel } from "../models/User";
import {
  ILinkedAccount,
  IOAuthJwtPayload,
  IUserMetadata,
  UserRole,
} from "../@types";

import jwtService from "../services/jwt.service";

export function verifyOAuthToken(signature: string): IOAuthJwtPayload & {
  linkedAccounts: ILinkedAccount[];
  metadata: IUserMetadata;
} {
  const result = <IOAuthJwtPayload>jwtService.verify(
    signature,
    process.env.OAUTH_PUBLIC_KEY ?? "",
    {
      issuer: process.env.OAUTH_PROVIDER,
      audience: process.env.OAUTH_APP_ID,
    }
  );

  return {
    ...result,
    linkedAccounts: JSON.parse(result.linked_accounts),
    metadata: result.custom_metadata
      ? JSON.parse(result.custom_metadata)
      : { role: UserRole.User },
  };
}

export async function generateUniqueReferralCode(): Promise<string> {
  let referralCode = "";
  let exists = true;

  while (exists) {
    referralCode = nanoid(12);

    const user = await UserModel.findOne({ referralCode });
    exists = !!user;
  }

  return referralCode;
}
