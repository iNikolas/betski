import axios from "axios";
import Cookies from "js-cookie";
import { jwtDecode } from "jwt-decode";

import { accessTokenCookieName, prefetchToketTimeMs } from "@/config/constants";

import { apiUrl } from "../config/constants";
import { JwtApiPayload } from "../profile/types";
import { UserAuthApiResponse, UserApiCredentials } from "./types";

// Shared variable to track the current token-fetching promise
let tokenPromise: Promise<string> | null = null;

export async function getApiAccessToken(
  credentials: UserApiCredentials
): Promise<string> {
  const accessToken = Cookies.get(accessTokenCookieName);

  if (accessToken) {
    const payload = jwtDecode<JwtApiPayload>(accessToken);

    const expiresTimestampMs = payload.exp * 1000;

    if (
      payload.address === credentials.address &&
      Date.now() < expiresTimestampMs - prefetchToketTimeMs
    ) {
      return accessToken;
    }
  }

  if (!tokenPromise) {
    tokenPromise = (async () => {
      try {
        const response = await axios.post<UserAuthApiResponse>(
          `${apiUrl}/auth`,
          credentials
        );

        if (!response.data.success) {
          throw new Error("Failed to authenticate user!");
        }

        Cookies.set(accessTokenCookieName, response.data.data.accessToken);

        return response.data.data.accessToken;
      } finally {
        tokenPromise = null;
      }
    })();
  }

  return tokenPromise;
}
