import { Request, Response } from "express";
import { leaderboardService } from "../services";
import { IAuthenticatedRequest } from "../@types";
import userService from "../services/user.service";

class LeaderboardController {
  async getTopUsers(req: Request, res: Response) {
    const result = await leaderboardService.getTopUsers(req.query);

    res.json(result);
  }

  async getUserPosition(req: Request, res: Response) {
    const userId = (req as IAuthenticatedRequest).user.id;

    const user = await userService.getUserById(userId);
    const result = await leaderboardService.getUserPosition(user.address);

    res.json(result);
  }

  async getUserLeaderboardPositionByWalletAddress(req: Request, res: Response) {
    const address = req.params.walletAddress;

    const result = await leaderboardService.getUserPosition(address);

    res.json(result);
  }
}

export const leaderboardController = new LeaderboardController();
