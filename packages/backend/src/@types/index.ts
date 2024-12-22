import { Request } from "express";
import { Types, Document } from "mongoose";
// import { Chain } from "../constants";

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
  // network: Chain;
  coinId: string;
}

export interface IJwtPayload {
  id: string;
  address: string;
}

export interface IAuthenticatedRequest extends Request {
  user: IJwtPayload;
}

export interface IPaginatedResult<T> {
  data: T[];
  currentPage: number;
  totalPages: number;
  totalRecords: number;
  hasNextPage: boolean;
  hasPreviousPage: boolean;
}
