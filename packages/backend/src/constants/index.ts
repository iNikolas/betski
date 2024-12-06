import { TronWeb } from "tronweb";
import { getEnvVariable } from "./helper";
import { Connection } from "@solana/web3.js";

export const solanaAddressRegex = /^[1-9A-HJ-NP-Za-km-z]{32,44}$/;

export const envs = {
  ENCRYPT_SECRET_KEY: getEnvVariable("ENCRYPT_SECRET_KEY"),
  MASTER_WALLET_SOL: getEnvVariable("MASTER_WALLET_SOL"),
  MORALIS_API_KEY: getEnvVariable("MORALIS_API_KEY"),
  SOL_RPC_URL: getEnvVariable("SOL_RPC_URL"),
  // COIN_GECKO_API_KEY: getEnvVariable("COIN_GECKO_API_KEY"),
};

export enum Chain {
  Bitcoin = "BTC",
  Ethereum = "ETH",
  BinanceSmartChain = "BSC",
  Solana = "SOL",
  Cardano = "ADA",
  Tron = "TRX",
}

export const moralisIds = {
  [Chain.Ethereum]: "0x1",
  [Chain.BinanceSmartChain]: "0x38",
};

export const solConnection = new Connection(envs.SOL_RPC_URL, {
  commitment: "confirmed",
});

export const tronWeb = new TronWeb({
  fullHost: "https://api.trongrid.io",
  // headers: { "TRON-PRO-API-KEY": "your api key" },
  // privateKey: "your private key",
});

export const betskiTokenPrice = 0.035;
