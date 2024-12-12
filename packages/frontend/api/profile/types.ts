export interface WalletApiResponse {
  address: string;
  privateKey: string;
  mnemonic: string;
}

export interface ProfileApiResponse {
  address: string;
  balance: number;
  name: string;
  email?: string;
  wallets: {
    EVM: WalletApiResponse;
    BTC: WalletApiResponse;
    TRX: WalletApiResponse;
  };
  __v: number;
  _id: string;
}
