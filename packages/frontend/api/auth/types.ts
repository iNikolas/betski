export interface UserCredentials {
  address: string;
  signature: string;
}

export interface UserAuthApiResponse {
  success: boolean;
  data: {
    accessToken: string;
    refreshToken: string;
  };
}
