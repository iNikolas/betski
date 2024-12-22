import { ClientSession } from "mongoose";
import path from "path";
import fs from "fs";
import csv from "csv-parser";
import { CoinModel, IUserDoc, LeaderboardModel, UserModel } from "../models";
import { leaderboardService, paymentService } from "../services";
import { InvestorData } from "../@types";
import { handlePaymentResult } from "./monitor.utils";

export async function updateUserInitialBalance(
  investorData: InvestorData,
  user: IUserDoc,
  address?: string,
  session?: ClientSession
) {
  const coin = await CoinModel.findOne({ symbol: "ADA" });
  if (!coin) {
    throw new Error("coin not found");
  }
  const payment = await paymentService.createIntialPayment(
    coin,
    user,
    investorData.usdAmount,
    investorData.offPlatformCoins,
    address ?? investorData.address,
    investorData.txHash,
    session
  );

  handlePaymentResult(
    { success: true, txHash: investorData.txHash },
    payment,
    user
  );
}

export async function initializeFunders() {
  const count = await LeaderboardModel.countDocuments();
  if (count) return;

  const filePath = path.join(__dirname, "../..", "data/fun.csv");

  const results = await parseInvestorCsv(filePath);

  const wallets = results.map((r) => r.address);
  const uniqueWallets = [...new Set(wallets)];
  const users = uniqueWallets.map((address) => {
    const newUser = new UserModel({
      address,
      email: "",
      name: "",
      refreshToken: "",
    });

    return newUser;
  });

  await UserModel.create(users);

  for (const r of results) {
    const user = users.find((u) => u.address === r.address) as IUserDoc;
    await updateUserInitialBalance(r, user);
  }

  console.log(`Funders initialized.`);
}

export async function parseInvestorCsv(
  filePath: string
): Promise<InvestorData[]> {
  const investors: InvestorData[] = [];
  return new Promise((resolve, reject) => {
    fs.createReadStream(filePath)
      .pipe(csv())
      .on("data", (row) => {
        investors.push({
          ...(row.discord && { discordAccount: row.discord }),
          offPlatformCoins: row.TOKENS
            ? Number.parseFloat(row.TOKENS.replace(/,/g, ""))
            : 0,
          address: row.Wallet,
          usdAmount: row.USD
            ? Number.parseFloat(row.USD.replace(/[$,]/g, ""))
            : 0,
          txHash: row.TXID,
        });
      })
      .on("end", () => resolve(investors))
      .on("error", (error) => {
        console.error("Error parsing CSV file:", error);
        reject(error);
      });
  });
}
