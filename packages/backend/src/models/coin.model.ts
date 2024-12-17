import { Schema, model } from "mongoose";
import { IBaseDoc } from "../@types";
import { Chain } from "../constants";

export interface ICoin {
  name: string;
  symbol: string;
  decimals: number;
  image: string;
  isNative: boolean;
  nativeChain?: Chain;
  addresses?: Map<Chain, string>;
  coinGeckoId: string;
  isActive: boolean;
  price?: number;
}

export interface ICoinDoc extends ICoin, IBaseDoc {}

const coinSchema = new Schema<ICoinDoc>(
  {
    name: { type: String, required: true, unique: true },
    symbol: { type: String, required: true, unique: true },
    decimals: { type: Number, required: true },
    image: {
      type: String,
      required: true,
      validate: {
        validator: function (v: string) {
          return /^https?:\/\/.+\.(jpg|jpeg|png|webp|avif|gif|svg)$/.test(v);
        },
        message: (props) => `${props.value} is not a valid URL!`,
      },
    },
    isNative: { type: Boolean, required: true },
    nativeChain: { type: String, enum: Object.values(Chain) },
    addresses: {
      type: Map,
      of: String,
      validate: {
        validator: function (v: Map<Chain, string>) {
          if (this.isNative) return true;
          const keys = Array.from(v.keys());
          return keys.every((key) => Object.values(Chain).includes(key));
        },
        message: (props) =>
          `Invalid chain key in addresses: ${Array.from(props.value.keys())}`,
      },
    },
    coinGeckoId: { type: String, required: true },
    isActive: { type: Boolean, required: true },
    price: { type: Number },
  },
  {
    timestamps: true,
  }
);

export const CoinModel = model<ICoinDoc>("Coin", coinSchema);
