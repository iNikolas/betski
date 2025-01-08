import { Schema, Types, model } from "mongoose";
import { IBaseDoc } from "../@types";

export interface ILeaderboardDoc extends IBaseDoc {
  walletAddress: string;
  totalTokens: number;
  totalSales: number;
}

const LeaderboardSchema = new Schema<ILeaderboardDoc>(
  {
    walletAddress: {
      type: String,
      required: true,
      unique: true,
    },
    totalTokens: { type: Number, required: true, default: 0 },
    totalSales: { type: Number, required: true, default: 0 },
  },
  {
    timestamps: true,
  }
);

export const LeaderboardModel = model<ILeaderboardDoc>(
  "Leaderboard",
  LeaderboardSchema
);
