import { Request, Response } from "express";

import { IAuthenticatedRequest } from "../@types";
import userService from "../services/user.service";
import referralService from "../services/referral.service";

class ReferralController {
  async getStats(req: Request, res: Response) {
    const userId = (req as IAuthenticatedRequest).user.id;
    const stats = await referralService.getStats(userId);

    res.json(stats);
  }

  async getStatsByWalletAddress(req: Request, res: Response) {
    const address = req.params.walletAddress;

    const user = await userService.getUserByWalletAddress(address);

    const stats = await referralService.getStats(user.id);

    res.json(stats);
  }

  async getLastActivities(req: Request, res: Response) {
    const userId = (req as IAuthenticatedRequest).user.id;
    const result = await referralService.getActivities(req.query, userId);

    res.json(result);
  }
}

export const referralController = new ReferralController();
