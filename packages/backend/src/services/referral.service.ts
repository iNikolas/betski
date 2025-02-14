import { Model } from "mongoose";
import { referralReward } from "../constants";
import { IReferralPaymentDoc, ReferralPaymentModel } from "../models";
import { UserModel } from "../models/User";
import { leaderboardService } from "./leaderboard.service";

class ReferralService {
  private model: Model<IReferralPaymentDoc>;

  constructor(model: Model<IReferralPaymentDoc>) {
    this.model = model;
  }
  async getStats(userId: string) {
    try {
      const user = await UserModel.findById(userId);
      if (!user) {
        throw new Error("User not found");
      }

      const referrals = await UserModel.find({ referredBy: user.referralCode });

      return { amount: referrals.length };
    } catch (error) {
      throw new Error(`Error retrieving user`);
    }
  }

  async findReferralByCode(referralCode: string) {
    return await UserModel.findOne({
      referralCode,
    });
  }

  async calculateReward({
    referralCode,
    paymentAmount,
    orderId,
    userAddress,
  }: {
    referralCode: string;
    paymentAmount: number;
    orderId: number;
    userAddress: string;
  }) {
    if (referralCode) {
      const referredUser = await this.findReferralByCode(referralCode);

      if (referredUser) {
        const reward = paymentAmount * referralReward;
        referredUser.referralsBalance += reward;
        referredUser.balance += reward;

        await referredUser.save();

        this.model.create({
          orderId,
          referralId: referredUser._id.toString(),
          amount: reward,
          userAddress,
        });
      }
    }
  }

  async getActivities(params: any, userId: string) {
    let currPage = params.currentPage ? Number(params.currentPage) : 1;
    const currLimit = params.limit ? Number(params.limit) : 10;
    const currSortBy = params.sortBy ? params.sortBy : "amount";
    const currSortOrder = params.sortOrder ? params.sortOrder : "desc";

    const totalRecords = await this.model.countDocuments({
      referralId: userId,
    });
    if (totalRecords === 0) {
      return {
        data: [],
        currentPage: currPage,
        totalPages: 0,
        totalRecords: 0,
        hasNextPage: false,
        hasPreviousPage: false,
      };
    }

    const totalPages = Math.ceil(totalRecords / currLimit);
    if (currPage > totalPages) currPage = totalPages;
    const hasPreviousPage = currPage > 1;
    const hasNextPage = currPage < totalPages;
    const skip = (currPage - 1) * currLimit;

    const data = await this.model
      .find({ referralId: userId })
      .sort({
        [currSortBy]: currSortOrder,
      })
      .skip(skip)
      .limit(currLimit);

    const result = await Promise.all(
      data.map(async (a) => {
        const leaderboard = await leaderboardService.getUserPosition(
          a.userAddress
        );
        return {
          ...a.toObject(),
          leaderboard,
        };
      })
    );

    return {
      data: result,
      currentPage: currPage,
      totalPages,
      totalRecords,
      hasNextPage,
      hasPreviousPage,
    };
  }
}

export default new ReferralService(ReferralPaymentModel);
