import { UserModel } from "../models/User";

class UserService {
  async getUser(userId: string) {
    try {
      const user = await UserModel.findById(userId);
      if (!user) {
        throw new Error("User not found");
      }

      const { refreshToken, ...userWithoutSensitiveFields } = user.toObject();
      return userWithoutSensitiveFields;
    } catch (error) {
      throw new Error(`Error retrieving user`);
    }
  }

  async updateUser(userId: string, updates: { name?: string; email?: string }) {
    try {
      const user = await UserModel.findById(userId);
      if (!user) {
        throw new Error("User not found");
      }

      if (updates.name) user.name = updates.name;
      if (updates.email) user.email = updates.email;

      await user.save();

      const { refreshToken, ...userWithoutSensitiveFields } = user.toObject();
      return userWithoutSensitiveFields;
    } catch (error) {
      throw new Error(`Error updating user`);
    }
  }
}

export default new UserService();
