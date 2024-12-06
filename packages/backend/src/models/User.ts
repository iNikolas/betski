import { Document, Schema, model } from "mongoose";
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

export interface IUserDoc extends Document {
  address: string;
  email: string;
  name: string;
  refreshToken: string;
  wallets: IUserWallets;
  balance: number;
}

export const userSchema = new Schema<IUserDoc>(
  {
    address: { type: String, unique: true },
    email: {
      type: String,
      required: false,
      unique: true,
      lowercase: true,
      trim: true,
    },
    name: { type: String, required: false },
    refreshToken: { type: String, default: "" },
    wallets: {
      EVM: {
        address: { type: String, required: true },
        privateKey: { type: String, required: true },
        mnemonic: { type: String, default: null },
      },
      [Chain.Bitcoin]: {
        address: { type: String, required: true },
        privateKey: { type: String, required: true },
        mnemonic: { type: String, required: true },
      },
      [Chain.Tron]: {
        privateKey: { type: String, required: true },
        publicKey: { type: String, required: true },
        address: { type: String, required: true },
      },
    },
    balance: { type: Number, default: 0 },
  },
  { timestamps: false }
);

export const UserModel = model<IUserDoc>("User", userSchema);
