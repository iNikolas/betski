import { ClientSession, Types } from "mongoose";
import { UserModel } from "../models/User";
import { HttpError } from "../utils";
import { StatusCodes } from "http-status-codes";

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
    updates: { name?: string; email?: string; discordAccount?: string },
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

      await user.save({ session });

      const { refreshToken, ...userWithoutSensitiveFields } = user.toObject();
      return userWithoutSensitiveFields;
    } catch (error) {
      throw new Error(`Error updating user`);
    }
  }
}

export default new UserService();
