import path from "path";
import fs from "fs";
import csv from "csv-parser";
import { CoinModel, IUserDoc, LeaderboardModel, UserModel } from "../models";
import { leaderboardService, paymentService } from "../services";

export async function initializeFunders() {
  const count = await LeaderboardModel.countDocuments();
  if (count) return;

  const filePath = path.join(__dirname, "../..", "data/fun.csv");

  const results: any[] = [];

  await new Promise((resolve, reject) => {
    fs.createReadStream(filePath)
      .pipe(csv())
      .on("data", (data: any) => results.push(data))
      .on("end", async () => {
        const wallets = results.map((r) => r.Wallet);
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
          const user = users.find((u) => u.address === r.Wallet) as IUserDoc;
          const coin = await CoinModel.findOne({ symbol: "ADA" });
          if (!coin) {
            throw new Error("coin not found");
          }
          const payment = await paymentService.createIntialPayment(
            coin,
            user,
            Number(r.USD.replace(/,/g, "")),
            Number(r.TOKENS.replace(/,/g, "")),
            r.Wallet,
            r.TXID
          );

          await leaderboardService.updateLeaderboard(
            r.Wallet,
            payment.betskiAmount,
            payment.usdAmount
          );
        }

        console.log(`Funders initialized.`);
        resolve(true);
      })
      .on("error", (err: Error) => {
        reject(err);
      });
  });
}
