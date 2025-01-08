import { TronWeb } from "tronweb";
import { getEnvVariable } from "./helper";
import { Connection } from "@solana/web3.js";
import { ethers } from "ethers";

export const solanaAddressRegex = /^[1-9A-HJ-NP-Za-km-z]{32,44}$/;

export const envs = {
  ENCRYPT_SECRET_KEY: getEnvVariable("ENCRYPT_SECRET_KEY"),
  MASTER_WALLET_SOL: getEnvVariable("MASTER_WALLET_SOL"),
  MASTER_WALLET_EVM: getEnvVariable("MASTER_WALLET_EVM"),
  MASTER_WALLET_BTC: getEnvVariable("MASTER_WALLET_BTC"),
  MASTER_WALLET_TRX: getEnvVariable("MASTER_WALLET_TRX"),
  EMV_FEE_PAYER_PK: getEnvVariable("EMV_FEE_PAYER_PK"),
  MORALIS_API_KEY: getEnvVariable("MORALIS_API_KEY"),
  SOL_RPC_URL: getEnvVariable("SOL_RPC_URL"),
  BSC_RPC_URL: getEnvVariable("BSC_RPC_URL"),
  ETH_RPC_URL: getEnvVariable("ETH_RPC_URL"),
  TATUM_API_KEY: getEnvVariable("TATUM_API_KEY"),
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

export const EVMProviders = {
  [Chain.BinanceSmartChain]: new ethers.JsonRpcProvider(envs.BSC_RPC_URL),
  [Chain.Ethereum]: new ethers.JsonRpcProvider(envs.ETH_RPC_URL),
};

export const tronWeb = new TronWeb({
  fullHost: "https://api.trongrid.io",
  // headers: { "TRON-PRO-API-KEY": "your api key" },
  // privateKey: "your private key",
});

export const betskiTokenPrice = 0.035;
export const minPurchaseAmountInUsd = 30;
export const totalTokensSold = 10088038;
export const totalTokenSales = 441518.83;
export const totalAvailableTokensInUsd = 568750;
export const totalAvailableTokens = 16250000;
export const availableTokensInUsdNow = 471606.17;
export const availableTokensNow = 13474462.06;
export const seedRoundTokenSold = 2775537.94;
export const seedRoundTokenSales = 97143.83;
export const soldTokensInPercentage =
  (seedRoundTokenSold / totalAvailableTokens) * 100;
export const referralReward =
  Number.parseFloat(process.env.REFERRAL_REWARD_PERCENRAGE ?? "3") / 100;
