export interface WalletApiResponse {
  address: string;
  privateKey: string;
  mnemonic: string;
}

export interface ProfileApiResponse {
  address: string;
  balance: number;
  referralsBalance: number;
  name: string;
  email?: string;
  discordAccount?: string;
  referralCode: string;
  referredBy: string;
  wallets: {
    EVM: WalletApiResponse;
    BTC: WalletApiResponse;
    TRX: WalletApiResponse;
  };
  __v: number;
  _id: string;
}

export interface JwtApiPayload {
  address: string;
  exp: number;
  iat: number;
  id: string;
}

export interface PurchaseHistoryRecordApiResponse {
  orderId: number;
  amount: number;
  usdAmount: number;
  betskiAmount: number;
  betskiBonus?: number;
  walletAddress: string;
  network: string;
  coinId: string;
  userId: string;
  durationMinutes: number;
  status: string;
  expireAt: string | null;
  updatedAt?: string;
  createdAt?: string;
  txHash?: string;
  withdrawTxHash?: string;
  __v: number;
  _id: string;
}
