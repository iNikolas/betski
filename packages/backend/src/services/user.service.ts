import path from "path";
import { ClientSession, Types } from "mongoose";
import { IUserDoc, UserModel } from "../models/User";
import {
  HttpError,
  parseInvestorCsv,
  updateUserInitialBalance,
} from "../utils";
import { StatusCodes } from "http-status-codes";
import { InvestorData } from "../@types";

class UserService {
  async getUser(userId: string) {
    try {
      const user = await UserModel.findById(userId);
      if (!user) {
        throw new Error("User not found");
      }

      const { refreshToken, wallets, ...userWithoutSensitiveFields } =
        user.toObject();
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

  async updateUser(
    userId: string,
    updates: {
      name?: string;
      email?: string;
      discordAccount?: string;
      balanceIncrement?: number;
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

      await user.save({ session });

      const { refreshToken, ...userWithoutSensitiveFields } = user.toObject();
      return userWithoutSensitiveFields;
    } catch (error) {
      console.error(error);
      throw new Error(`Error updating user`);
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
