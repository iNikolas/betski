import { Model, Types } from "mongoose";
import { PromoModel, PromoType } from "../models/promo.model";
import { IPromoDoc } from "../models/promo.model";
import { ICreatePromoDto } from "../@types";
import userService from "./user.service";
import { assertIsReferralPromoData } from "../utils";
import { UserModel } from "../models";

class PromoService {
  private model: Model<IPromoDoc>;

  constructor(model: Model<IPromoDoc>) {
    this.model = model;
  }

  async createPromo(promoData: ICreatePromoDto): Promise<IPromoDoc> {
    if (promoData.type === PromoType.ExtraPurchaseCreditsByReferralCode) {
      const data = promoData.data;
      assertIsReferralPromoData(data);

      const user = await userService.getUserByWalletAddress(data.address);

      const existingPromo = await this.getPromoByType(
        PromoType.ExtraPurchaseCreditsByReferralCode,
        { userId: user.id }
      );

      if (existingPromo) {
        throw new Error(
          "Refferal Promo can be applied only once to specific user"
        );
      }

      const userWithReferralCode = await UserModel.findOne({
        referralCode: data.promocode,
      });

      if (userWithReferralCode) {
        throw new Error("Provided referral code is not unique");
      }

      const referrals = await UserModel.find({ referredBy: user.referralCode });

      if (referrals.length) {
        throw new Error(
          "This user already has referals and his referall code can't be changed"
        );
      }

      user.referralCode = data.promocode;

      const promo = new PromoModel({
        ...promoData,
        data: { userId: user.id, multiplier: data.multiplier },
      });

      user.save();

      return await promo.save();
    }

    throw new Error("Unknown Promo type");
  }

  async getActivePromos(): Promise<IPromoDoc[]> {
    return await this.model.find({ isActive: true });
  }

  async getPromoById(promoId: string): Promise<IPromoDoc | null> {
    if (!Types.ObjectId.isValid(promoId)) {
      throw new Error("Invalid Promo ID");
    }
    return await this.model.findById(promoId);
  }

  async getPromoByType(
    type: PromoType,
    options: Partial<{ userId: string }>
  ): Promise<IPromoDoc | null> {
    return this.model.findOne({
      type,
      isActive: true,
      validUntill: { $gte: new Date() },
      ...(options.userId && { "data.userId": options.userId }),
    });
  }

  async updatePromo(
    promoId: string,
    promoData: Partial<IPromoDoc>
  ): Promise<IPromoDoc | null> {
    if (!Types.ObjectId.isValid(promoId)) {
      throw new Error("Invalid Promo ID");
    }
    const updatedPromo = await this.model.findByIdAndUpdate(
      promoId,
      promoData,
      {
        new: true,
        runValidators: true,
      }
    );
    return updatedPromo;
  }

  async deactivatePromo(promoId: string): Promise<IPromoDoc | null> {
    if (!Types.ObjectId.isValid(promoId)) {
      throw new Error("Invalid Promo ID");
    }
    const updatedPromo = await this.model.findByIdAndUpdate(
      promoId,
      { isActive: false },
      { new: true }
    );
    return updatedPromo;
  }

  async deletePromo(promoId: string): Promise<IPromoDoc | null> {
    if (!Types.ObjectId.isValid(promoId)) {
      throw new Error("Invalid Promo ID");
    }
    return await this.model.findByIdAndDelete(promoId);
  }
}

export default new PromoService(PromoModel);
