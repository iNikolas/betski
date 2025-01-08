import { Schema, model } from "mongoose";

import { IBaseDoc } from "../@types";

export interface IReferralPayment {
  orderId: number;
  referralId: string;
  amount: number;
  userAddress: string;
}

export interface IReferralPaymentDoc extends IReferralPayment, IBaseDoc {}

const referralPaymentSchema = new Schema<IReferralPaymentDoc>(
  {
    orderId: { type: Number },
    amount: { type: Number, required: true },
    referralId: { type: String, required: true },
    userAddress: { type: String, required: true },
  },
  {
    timestamps: true,
  }
);

export const ReferralPaymentModel = model<IReferralPaymentDoc>(
  "ReferralPayment",
  referralPaymentSchema
);
