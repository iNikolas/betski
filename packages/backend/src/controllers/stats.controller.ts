import { Request, Response } from "express";
import { statsService } from "../services";

class StatsController {
  async getStats(req: Request, res: Response) {
    const stats = await statsService.getStatistics();
    res.json(stats);
  }
}

export const statsController = new StatsController();
