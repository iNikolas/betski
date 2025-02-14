import { Document, Schema, model, Types } from "mongoose";

import { Chain } from "../constants";
export interface IUserWallets {
  EVM: {
    address: string;
    privateKey: string;
    mnemonic: string | null;
  };
  [Chain.Bitcoin]: {
    address: string;
    privateKey: string;
    mnemonic: string;
  };
  [Chain.Tron]: {
    privateKey: string;
    publicKey: string;
    address: string;
  };
}

export interface IUser {
  address: string;
  email: string;
  name: string;
  discordAccount: string;
  wallets?: IUserWallets;
  balance: number;
  referralsBalance: number;
  promoBalance: number;
  referralCode: string;
  referredBy: string;
}

export interface IUserDoc extends IUser, Document {
  _id: Types.ObjectId;
}

export const userSchema = new Schema<IUserDoc>(
  {
    address: { type: String, unique: true },
    email: {
      type: String,
      lowercase: true,
      trim: true,
    },
    name: { type: String, required: false },
    discordAccount: { type: String, required: false },
    referralCode: { type: String, unique: true },
    referredBy: { type: String, default: "" },
    wallets: {
      EVM: {
        address: { type: String },
        privateKey: { type: String },
        mnemonic: { type: String, default: null },
      },
      [Chain.Bitcoin]: {
        address: { type: String },
        privateKey: { type: String },
        mnemonic: { type: String },
      },
      [Chain.Tron]: {
        privateKey: { type: String },
        publicKey: { type: String },
        address: { type: String },
      },
    },
    balance: { type: Number, default: 0 },
    referralsBalance: { type: Number, default: 0 },
    promoBalance: { type: Number, default: 0 },
  },
  { timestamps: false }
);

export const UserModel = model<IUserDoc>("User", userSchema);
