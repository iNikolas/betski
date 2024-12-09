export interface UserAuthApiResponse {
  success: boolean;
  data: {
    accessToken: string;
    refreshToken: string;
  };
}

export interface UserApiCredentials {
  address: string;
  signature: string;
}
