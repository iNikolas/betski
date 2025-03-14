import { Request } from "express";
import { Types, Document } from "mongoose";
import { PromoType } from "../models/promo.model";
// import { Chain } from "../constants";

export interface ILinkedAccount {
  type: string;
  lv: number;
  username?: string;
  address: string;
}

export enum UserRole {
  Admin = "admin",
  User = "user",
}

export interface IUserMetadata {
  role: UserRole;
}

export interface IOAuthJwtPayload {
  cr: string;
  linked_accounts: string;
  custom_metadata?: string;
  iss: string;
  iat: number;
  aud: string;
  sub: string;
  exp: number;
}

export interface InvestorData {
  discordAccount?: string;
  offPlatformCoins: number;
  address: string;
  usdAmount: number;
  txHash: string;
}

export interface IBaseDoc extends Document {
  _id: Types.ObjectId;
  createdAt: Date;
  updatedAt: Date;
}

export interface IDefaultCoin {
  name: string;
  symbol: string;
  decimals: number;
  image: string;
  isNative: boolean;
  addresses: {
    [key: string]: string;
  };
}

export interface ICreatePaymentDto {
  usdAmount: number;
  coinId: string;
}

export interface IApplyPaymentDto extends ICreatePaymentDto {
  walletAddress: string;
  transactionHash: string;
  tokenPriceUsd: number;
  calculateStatistic: boolean;
  applyReferralReward: boolean;
}

export interface IRevertPaymentDto {
  transactionHash: string;
  calculateStatistic: boolean;
  applyReferralReward: boolean;
}

export interface ICreatePromoDto {
  type: PromoType;
  title: string;
  description: string;
  validUntill: string;
  isActive: boolean;
  data: Record<string, unknown>;
}

export interface IJwtPayload extends IOAuthJwtPayload {
  id: string;
  address: string;
}

export interface IAuthenticatedRequest extends Request {
  user: IJwtPayload & { linkedAccounts: ILinkedAccount[] };
}

export interface IPaginatedResult<T> {
  data: T[];
  currentPage: number;
  totalPages: number;
  totalRecords: number;
  hasNextPage: boolean;
  hasPreviousPage: boolean;
}
