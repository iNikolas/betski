import { Request, Response } from "express";

import { IAuthenticatedRequest } from "../@types";
import referralService from "../services/referral.service";

class ReferralController {
  async getStats(req: Request, res: Response) {
    const userId = (req as IAuthenticatedRequest).user.id;
    const stats = await referralService.getStats(userId);

    res.json(stats);
  }

  async getLastActivities(req: Request, res: Response) {
    const userId = (req as IAuthenticatedRequest).user.id;
    const result = await referralService.getActivities(req.query, userId);

    res.json(result);
  }
}

export const referralController = new ReferralController();
