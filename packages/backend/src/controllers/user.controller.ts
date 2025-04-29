import { Request, Response } from "express";
import { validationResult } from "express-validator";
import UserService from "../services/user.service";
import { IAuthenticatedRequest } from "../@types";
import { paymentService } from "../services";
import { IUserDoc } from "../models";

class UserController {
  async getUser(req: any, res: Response) {
    try {
      const userId = req.user.id;
      const user = await UserService.getUser(userId);
      return res.json(user);
    } catch (error: any) {
      return res
        .status(500)
        .json({ message: `Error retrieving user: ${error.message}` });
    }
  }

  async getUserById(req: any, res: Response) {
    const { id } = req.params;

    const user = await UserService.getUser(id);
    return res.json(user);
  }

  async updateUser(req: any, res: Response) {
    const authenticatedRequest: IAuthenticatedRequest = req;
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({
        success: false,
        message: "Validation errors",
        errors: errors.array(),
      });
    }

    try {
      const userId = authenticatedRequest.user.id;
      const { name, email, discordAccount, referralCode } = req.body;

      const user = (await UserService.getUser(userId)) as unknown as IUserDoc;

      if (user.discordAccount && discordAccount) {
        return res
          .status(400)
          .json({ success: false, message: "Discord account already exists" });
      }

      if (discordAccount) {
        const signedDiscordAccountAddress =
          authenticatedRequest.user.linkedAccounts.find(
            (account) => account.type === "discord_oauth"
          )?.username;

        if (
          !signedDiscordAccountAddress ||
          signedDiscordAccountAddress !== discordAccount
        ) {
          return res
            .status(400)
            .json({ success: false, message: "Invalid discord account" });
        }
      }

      await UserService.updateUser(userId, {
        name,
        email,
        discordAccount,
        referredBy: referralCode,
      });

      if (discordAccount) {
        await UserService.writePreseedTransactions({
          userId,
          discordAccount: discordAccount.split("#")[0],
        });
      }

      const updatedUser = (await UserService.getUser(
        userId
      )) as unknown as IUserDoc;

      return res.json(updatedUser);
    } catch (error: any) {
      console.error("Error updating user:", error);
      return res
        .status(500)
        .json({ message: `Error updating user: ${error.message}` });
    }
  }

  async getUserPayments(req: Request, res: Response) {
    const userId = (req as IAuthenticatedRequest).user.id;

    const result = await paymentService.getUserPayments(
      userId,
      req.query as any
    );

    res.json(result);
  }
}

export default new UserController();
