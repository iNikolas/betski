import { Schema, model } from "mongoose";
import { IBaseDoc } from "../@types";

export enum PromoType {
  ExtraPurchaseCreditsByReferralCode = "extraPurchaseCreditsByReferralCodePromo",
}

export interface IPromoDoc extends IBaseDoc {
  type: PromoType;
  title: string;
  description: string;
  validUntill: Date;
  isActive: boolean;
  data: Record<string, unknown>;
}

const PromoSchema = new Schema<IPromoDoc>(
  {
    type: {
      type: String,
      enum: Object.values(PromoType),
      required: true,
    },
    title: {
      type: String,
      required: true,
    },
    description: {
      type: String,
      required: true,
    },
    validUntill: {
      type: Date,
      required: true,
    },
    isActive: {
      type: Boolean,
      default: true,
    },
    data: {
      type: Schema.Types.Mixed,
      default: {},
    },
  },
  {
    timestamps: true,
  }
);

export const PromoModel = model<IPromoDoc>("Promo", PromoSchema);
