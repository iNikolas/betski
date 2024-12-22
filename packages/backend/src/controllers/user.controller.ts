import path from "path";
import { startSession } from "mongoose";
import { Request, Response } from "express";
import { validationResult } from "express-validator";
import UserService from "../services/user.service";
import { IAuthenticatedRequest, InvestorData } from "../@types";
import { paymentService } from "../services";
import { parseInvestorCsv, updateUserInitialBalance } from "../utils";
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

  async updateUser(req: any, res: Response) {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({
        success: false,
        message: "Validation errors",
        errors: errors.array(),
      });
    }

    const session = await startSession();
    session.startTransaction();

    try {
      const userId = req.user.id;
      const { name, email, discordAccount } = req.body;

      const user = (await UserService.getUser(userId)) as IUserDoc;

      if (user.discordAccount && discordAccount) {
        await session.abortTransaction();
        return res
          .status(400)
          .json({ success: false, message: "Discord account already exists" });
      }

      await UserService.updateUser(
        userId,
        {
          name,
          email,
          discordAccount,
        },
        session
      );

      if (discordAccount) {
        const investors: InvestorData[] = await parseInvestorCsv(
          path.join(__dirname, "../..", "data/funding_rounds_data_pre_seed.csv")
        );
        const matchedInvestorTransactions = investors.filter(
          (investor) => investor.discordAccount === discordAccount
        );

        for (const investorDataRecord of matchedInvestorTransactions) {
          await updateUserInitialBalance(investorDataRecord, user, session);
        }
      }

      await session.commitTransaction();

      const updatedUser = (await UserService.getUser(userId)) as IUserDoc;

      return res.json(updatedUser);
    } catch (error: any) {
      console.error("Error updating user:", error);
      return res
        .status(500)
        .json({ message: `Error updating user: ${error.message}` });
    } finally {
      session.endSession();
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
