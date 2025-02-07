import path from "path";
import { ClientSession, Types } from "mongoose";
import { UserModel } from "../models/User";
import { HttpError, parseInvestorCsv } from "../utils";
import { StatusCodes } from "http-status-codes";
import { InvestorData } from "../@types";

class UserService {
  async getUser(userId: string) {
    try {
      const user = await UserModel.findById(userId);
      if (!user) {
        throw new Error("User not found");
      }

      const { wallets, ...userWithoutSensitiveFields } = user.toObject();
      return userWithoutSensitiveFields;
    } catch (error) {
      throw new Error(`Error retrieving user`);
    }
  }

  async getUserById(userId: string | Types.ObjectId) {
    const user = await UserModel.findById(userId);
    if (!user) {
      throw new HttpError("User not found", StatusCodes.NOT_FOUND);
    }

    return user;
  }

  async getUserByWalletAddress(address: string) {
    const user = await UserModel.findOne({ address });

    if (!user) {
      throw new HttpError("User not found", StatusCodes.NOT_FOUND);
    }

    return user;
  }

  async updateUser(
    userId: string,
    updates: {
      name?: string;
      email?: string;
      discordAccount?: string;
      balanceIncrement?: number;
      referredBy?: string;
    },
    session?: ClientSession
  ) {
    try {
      const user = await UserModel.findById(userId);
      if (!user) {
        throw new Error("User not found");
      }

      if (updates.name) user.name = updates.name;
      if (updates.email) user.email = updates.email;
      if (updates.discordAccount) user.discordAccount = updates.discordAccount;
      if (updates.balanceIncrement) user.balance += updates.balanceIncrement;
      if (updates.referredBy) {
        const referralUser = await UserModel.findOne({
          referralCode: updates.referredBy,
        });

        if (!referralUser) {
          throw new Error("Referral user not found");
        }

        if (referralUser.id === user.id) {
          throw new Error("You cannot refer yourself");
        }

        if (user.referredBy && user.referredBy !== updates.referredBy) {
          throw new Error("Cannot change the referral source");
        }

        if (user.referralCode === referralUser.referredBy) {
          throw new Error("Cannot refer a user who referred you");
        }

        user.referredBy = updates.referredBy;
      }

      await user.save({ session });

      return user.toObject();
    } catch (error) {
      console.error(error);
      if (error instanceof Error) {
        throw new Error(error.message);
      }

      throw new Error(`Unknown Error`);
    }
  }

  async writePreseedTransactions({
    discordAccount,
    session,
    userId,
  }: {
    discordAccount: string;
    session?: ClientSession;
    userId: string;
  }) {
    try {
      const user = await UserModel.findById(userId);

      if (!user) {
        throw new Error("User not found");
      }

      const investors: InvestorData[] = await parseInvestorCsv(
        path.join(__dirname, "../..", "data/funding_rounds_data_pre_seed.csv")
      );
      const balanceIncrement = investors
        .filter((investor) => investor.discordAccount === discordAccount)
        .reduce<number>(
          (acc, val) =>
            !Number.isNaN(val.offPlatformCoins)
              ? acc + val.offPlatformCoins
              : acc,
          0
        );

      await this.updateUser(userId, { balanceIncrement }, session);
    } catch (error) {
      console.error(error);
      throw new Error(`Error updating user`);
    }
  }
}

export default new UserService();
