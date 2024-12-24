import { ILinkedAccount, IOAuthJwtPayload } from "../@types";

import jwtService from "../services/jwt.service";

export function verifyOAuthToken(
  signature: string
): IOAuthJwtPayload & { linkedAccounts: ILinkedAccount[] } {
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
  };
}
