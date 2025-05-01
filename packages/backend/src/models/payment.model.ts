import { Schema, model, Types } from "mongoose";

import { IBaseDoc } from "../@types";
import { Chain } from "../constants";
import { IUser } from "./User";
import { ICoinDoc } from "./coin.model";

const counterSchema = new Schema({
  _id: { type: String, required: true },
  seq: { type: Number, default: 0 },
});
const CounterModel = model("Counter", counterSchema);

export enum PaymentStatus {
  Pending = "Pending",
  Processing = "Processing",
  Completed = "Completed",
  Failed = "Failed",
  Cancelled = "Cancelled",
  Expired = "Expired",
  Refunded = "Refunded",
  AwaitingConfirmation = "AwaitingConfirmation",
}

export interface IPayment {
  orderId: number;
  amount: number;
  usdAmount: number;
  betskiAmount: number;
  betskiBonus?: number;
  walletAddress: string;
  network: Chain;
  coinId: Types.ObjectId | string | ICoinDoc;
  userId: Types.ObjectId | string | IUser;
  durationMinutes: number;
  status: PaymentStatus;
  expireAt: Date | null;
  txHash?: string;
  withdrawTxHash?: string;
}

export interface IPaymentDoc extends IPayment, IBaseDoc {}

const paymentSchema = new Schema<IPaymentDoc>(
  {
    orderId: { type: Number },
    amount: { type: Number, required: true },
    usdAmount: { type: Number, required: true },
    betskiAmount: { type: Number, required: true },
    betskiBonus: { type: Number },
    walletAddress: { type: String, required: true },
    network: { type: String, require: true, enum: Object.values(Chain) },
    coinId: { type: Schema.Types.ObjectId, required: true, ref: "Coin" },
    userId: { type: Schema.Types.ObjectId, require: true, ref: "User" },
    durationMinutes: { type: Number, required: true, default: 20 },
    status: {
      type: String,
      required: true,
      enum: Object.values(PaymentStatus),
      default: PaymentStatus.Pending,
    },
    expireAt: {
      type: Date,
    },
    txHash: { type: String },
    withdrawTxHash: { type: String },
  },
  {
    timestamps: true,
  }
);

paymentSchema.pre("save", async function (next) {
  const doc = this;
  if (!doc.isNew) return next();
  const counter = await CounterModel.findByIdAndUpdate(
    { _id: "orderId" },
    { $inc: { seq: 1 } },
    { new: true, upsert: true }
  );
  doc.orderId = counter.seq;
  next();
});

export const PaymentModel = model<IPaymentDoc>("Payment", paymentSchema);
