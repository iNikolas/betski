import { Model } from "mongoose";
import { IStatsDoc, StatsModel } from "../models";
import { totalTokenSales, totalTokensSold } from "../constants";
import { HttpError } from "../utils";
import { StatusCodes } from "http-status-codes";

class StatsService {
  private model: Model<IStatsDoc>;

  constructor(model: Model<IStatsDoc>) {
    this.model = model;
  }

  async initializeStatistics() {
    const existingStats = await this.model.findOne();
    if (!existingStats) {
      await this.model.create({
        totalTokensSold,
        totalTokenSales,
      });
      console.log("Statistics initialized.");
    }
  }

  async updateStatistics(tokensSold: number, tokenSales: number) {
    const stats = await this.model.findOne();
    if (!stats) {
      throw new HttpError(
        "Statistics not initialized.",
        StatusCodes.INTERNAL_SERVER_ERROR
      );
    }

    stats.totalTokensSold += tokensSold;
    stats.totalTokenSales += tokenSales;

    await stats.save();
  }

  async getStatistics() {
    const stats = await this.model.findOne();
    if (!stats) {
      throw new HttpError(
        "Statistics not initialized.",
        StatusCodes.INTERNAL_SERVER_ERROR
      );
    }

    return {
      totalTokensSold: stats.totalTokensSold,
      totalTokenSales: stats.totalTokenSales,
    };
  }
}

export const statsService = new StatsService(StatsModel);
