import { Model } from "mongoose";
import { ICoinDoc, CoinModel } from "../models";
import { IDefaultCoin } from "../@types";
import path from "path";
import fs from "fs";
import { HttpError } from "../utils";
import { StatusCodes } from "http-status-codes";

class CoinService {
  private model: Model<ICoinDoc>;

  constructor(model: Model<ICoinDoc>) {
    this.model = model;
  }

  async createCoin(data: Partial<ICoinDoc>): Promise<ICoinDoc> {
    const coin = new this.model(data);
    return await coin.save();
  }

  async getCoinById(id: string): Promise<ICoinDoc> {
    const coin = await this.model.findById(id).exec();
    if (!coin) {
      throw new HttpError("Coin not found", StatusCodes.NOT_FOUND);
    }

    return coin;
  }

  async getAllCoins(): Promise<ICoinDoc[]> {
    return await this.model.find({ isActive: true }).exec();
  }

  async updateCoin(
    id: string,
    data: Partial<ICoinDoc>
  ): Promise<ICoinDoc | null> {
    return await this.model.findByIdAndUpdate(id, data, { new: true }).exec();
  }

  async deleteCoin(id: string): Promise<ICoinDoc | null> {
    return await this.model.findByIdAndDelete(id).exec();
  }

  async getCoinBySymbol(symbol: string): Promise<ICoinDoc | null> {
    return await this.model.findOne({ symbol }).exec();
  }

  async initializeDefaultData() {
    const count = await CoinModel.countDocuments();
    if (!count) {
      const data = path.join(__dirname, "../..", "data/default-coins.json");
      const defaultCoins = JSON.parse(
        fs.readFileSync(data, "utf-8")
      ) as IDefaultCoin[];

      const formattedCoins = defaultCoins.map((c) => {
        const formattedAddresses = Object.keys(c.addresses).reduce(
          (acc: { [key: string]: string }, key) => {
            acc[key] =
              key === "TRX" ? c.addresses[key] : c.addresses[key].toLowerCase();
            return acc;
          },
          {}
        );

        return {
          ...c,
          addresses: formattedAddresses,
        };
      });

      await CoinModel.insertMany(formattedCoins);

      console.log("Default coins initialized");
    }
  }
}

export const coinService = new CoinService(CoinModel);
