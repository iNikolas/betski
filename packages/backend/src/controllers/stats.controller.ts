import { Request, Response } from "express";
import { StatusCodes } from "http-status-codes";
import { statsService } from "../services";
import { HttpError } from "../utils";

class StatsController {
  async getStats(req: Request, res: Response) {
    const stats = await statsService.getStatistics();
    res.json(stats);
  }

  async updateStats(req: Request, res: Response) {
    const { field, value } = req.body;

    try {
      const stats = await statsService.updateStatistic(field, value);
      res.status(StatusCodes.OK).json(stats);
    } catch (error) {
      if (error instanceof HttpError) {
        return res.status(error.code).json({ error: error.message });
      } else if (error instanceof Error) {
        return res
          .status(StatusCodes.INTERNAL_SERVER_ERROR)
          .json({ error: error.message });
      }

      return res
        .status(StatusCodes.INTERNAL_SERVER_ERROR)
        .json({ error: "Unknown error" });
    }
  }
}

export const statsController = new StatsController();
