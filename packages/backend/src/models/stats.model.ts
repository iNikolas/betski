import { Schema, model } from "mongoose";
import { IBaseDoc } from "../@types";

export interface IStatsDoc extends IBaseDoc {
  totalTokensSold: number;
  totalTokenSales: number;
  totalAvailableTokensInUsd: number;
  totalAvailableTokens: number;
  availableTokensInUsdNow: number;
  availableTokensNow: number;
  soldTokensInPercentage: number;
  seedRoundTokenSold: number;
  seedRoundTokenSales: number;
}

const StatisticsSchema = new Schema<IStatsDoc>(
  {
    totalTokensSold: { type: Number, required: true },
    totalTokenSales: { type: Number, required: true },
    totalAvailableTokensInUsd: { type: Number, required: true },
    totalAvailableTokens: { type: Number, required: true },
    availableTokensInUsdNow: { type: Number, required: true },
    availableTokensNow: { type: Number, required: true },
    soldTokensInPercentage: { type: Number, required: true },
    seedRoundTokenSold: { type: Number, required: true },
    seedRoundTokenSales: { type: Number, required: true },
  },
  {
    timestamps: true,
  }
);

export const StatsModel = model<IStatsDoc>("Stats", StatisticsSchema);
