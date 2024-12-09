import axios from "axios";

import { apiUrl } from "../config/constants";
import { UserAuthApiResponse, UserApiCredentials } from "./types";

export async function getTokens(credentials: UserApiCredentials) {
  const response = await axios.post<UserAuthApiResponse>(
    `${apiUrl}/auth`,
    credentials
  );

  if (!response.data.success) {
    throw new Error("Failed to authenticate user!");
  }

  return response.data.data;
}
