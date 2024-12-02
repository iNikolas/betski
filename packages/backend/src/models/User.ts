import { Document, Schema, model } from "mongoose";

export interface IUserDoc extends Document {
  address: string;
  email: string;
  name: string;
  refreshToken: string;
  wallets: {
    evm: {
      address: string;
      privateKey: string;
      mnemonic: string | null;
    };
    bitcoin: {
      address: string;
      privateKey: string;
      mnemonic: string;
    };
    tron: {
      privateKey: string;
      publicKey: string;
      address: {
        base58: string;
        hex: string;
      };
    };
  };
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
      evm: {
        address: { type: String, required: true },
        privateKey: { type: String, required: true },
        mnemonic: { type: String, default: null },
      },
      bitcoin: {
        address: { type: String, required: true },
        privateKey: { type: String, required: true },
        mnemonic: { type: String, required: true },
      },
      tron: {
        privateKey: { type: String, required: true },
        publicKey: { type: String, required: true },
        address: {
          base58: { type: String, required: true },
          hex: { type: String, required: true },
        },
      },
    },
  },
  { timestamps: false }
);

export const UserModel = model<IUserDoc>("User", userSchema);
