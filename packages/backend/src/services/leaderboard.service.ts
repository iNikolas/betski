import { ClientSession, Model } from "mongoose";
import { ILeaderboardDoc, LeaderboardModel } from "../models";
import { IPaginatedResult } from "../@types";

class LeaderboardService {
  private model: Model<ILeaderboardDoc>;

  constructor(model: Model<ILeaderboardDoc>) {
    this.model = model;
  }

  async updateLeaderboard(
    walletAddress: string,
    tokensBought: number,
    salesAmount: number,
    session?: ClientSession
  ) {
    const leaderboardEntry = await this.model.findOne({
      walletAddress,
    });
    if (leaderboardEntry) {
      leaderboardEntry.totalTokens += tokensBought;
      leaderboardEntry.totalSales += salesAmount;

      await leaderboardEntry.save({ session });
    } else {
      const newEntry = new this.model({
        walletAddress,
        totalTokens: tokensBought,
        totalSales: salesAmount,
      });
      await newEntry.save({ session });
    }
  }

  async getTopUsers(params: any): Promise<IPaginatedResult<ILeaderboardDoc>> {
    let currPage = params.currentPage ? Number(params.currentPage) : 1;
    const currLimit = params.limit ? Number(params.limit) : 10;
    const currSortBy = params.sortBy ? params.sortBy : "totalSales";
    const currSortOrder = params.sortOrder ? params.sortOrder : "desc";

    const totalRecords = await this.model.countDocuments();
    if (totalRecords === 0) {
      return {
        data: [],
        currentPage: currPage,
        totalPages: 0,
        totalRecords: 0,
        hasNextPage: false,
        hasPreviousPage: false,
      };
    }

    const totalPages = Math.ceil(totalRecords / currLimit);
    if (currPage > totalPages) currPage = totalPages;
    const hasPreviousPage = currPage > 1;
    const hasNextPage = currPage < totalPages;
    const skip = (currPage - 1) * currLimit;

    const data = await this.model
      .find()
      .sort({
        [currSortBy]: currSortOrder,
      })
      .skip(skip)
      .limit(currLimit);

    return {
      data: data,
      currentPage: currPage,
      totalPages,
      totalRecords,
      hasNextPage,
      hasPreviousPage,
    };
  }

  async getUserPosition(walletAddress: string) {
    const leaderboard = await this.model.find().sort({ totalSales: -1 });

    const position =
      leaderboard.findIndex((entry) => entry.walletAddress === walletAddress) +
      1;
    const userEntry = leaderboard[position - 1];

    return {
      position,
      walletAddress,
      totalTokens: userEntry?.totalTokens || 0,
      totalSales: userEntry?.totalSales || 0,
    };
  }
}

export const leaderboardService = new LeaderboardService(LeaderboardModel);
