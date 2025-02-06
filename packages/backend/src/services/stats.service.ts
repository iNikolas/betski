import { Model } from "mongoose";
import { IStatsDoc, StatsModel } from "../models";
import {
  totalAvailableTokensInUsd,
  availableTokensInUsdNow,
  availableTokensNow,
  totalTokenSales,
  totalTokensSold,
  totalAvailableTokens,
  soldTokensInPercentage,
  seedRoundTokenSales,
  seedRoundTokenSold,
} from "../constants";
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
        totalAvailableTokensInUsd,
        totalAvailableTokens,
        availableTokensInUsdNow,
        availableTokensNow,
        soldTokensInPercentage,
        seedRoundTokenSales,
        seedRoundTokenSold,
      });
      console.log("Statistics initialized.");
    }
  }

  async updateStatistics(betskiAmount: number, usdAmount: number) {
    const stats = await this.model.findOne();
    if (!stats) {
      throw new HttpError(
        "Statistics not initialized.",
        StatusCodes.INTERNAL_SERVER_ERROR
      );
    }

    stats.totalTokensSold += betskiAmount;
    stats.totalTokenSales += usdAmount;
    stats.seedRoundTokenSales += usdAmount;
    stats.seedRoundTokenSold += betskiAmount;
    stats.availableTokensInUsdNow -= usdAmount;
    stats.availableTokensNow -= betskiAmount;
    stats.soldTokensInPercentage =
      (stats.seedRoundTokenSold / stats.totalAvailableTokens) * 100;

    await stats.save();
  }

  async updateStatistic(field: keyof IStatsDoc, value: number) {
    const stats = await this.model.findOne();
    if (!stats) {
      throw new HttpError(
        "Statistics not initialized.",
        StatusCodes.INTERNAL_SERVER_ERROR
      );
    }

    if (!(field in stats)) {
      throw new HttpError(`Invalid field: ${field}`, StatusCodes.BAD_REQUEST);
    }

    (stats as any)[field] = value;

    if (field === "totalTokensSold") {
      stats.seedRoundTokenSold = value;
    }

    if (field === "totalTokenSales") {
      stats.seedRoundTokenSales = value;
    }

    stats.soldTokensInPercentage =
      (stats.seedRoundTokenSold / stats.totalAvailableTokens) * 100;
    await stats.save();

    return stats.toObject();
  }

  async getStatistics() {
    const stats = await this.model.findOne();
    if (!stats) {
      throw new HttpError(
        "Statistics not initialized.",
        StatusCodes.INTERNAL_SERVER_ERROR
      );
    }

    return stats;
  }
}

export const statsService = new StatsService(StatsModel);
