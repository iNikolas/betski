import { Schema, model } from "mongoose";
import { IBaseDoc } from "../@types";

export interface IStatsDoc extends IBaseDoc {
  totalTokensSold: number;
  totalTokenSales: number;
}

const StatisticsSchema = new Schema<IStatsDoc>(
  {
    totalTokensSold: { type: Number, required: true, default: 0 },
    totalTokenSales: { type: Number, required: true, default: 0 },
  },
  {
    timestamps: true,
  }
);

export const StatsModel = model<IStatsDoc>("Stats", StatisticsSchema);
