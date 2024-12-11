import { Model } from "mongoose";
import QRCode from "qrcode";
import {
  ICoinDoc,
  IPaymentDoc,
  IUser,
  IUserDoc,
  IUserWallets,
  PaymentModel,
  PaymentStatus,
} from "../models";
import { ICreatePaymentDto } from "../@types";
import { betskiTokenPrice, Chain, envs } from "../constants";
import { coinGeckoService } from "./coinGecko.service";
import { generateTransferSolTx, HttpError } from "../utils";
import { StatusCodes } from "http-status-codes";

class PaymentService {
  private model: Model<IPaymentDoc>;

  constructor(model: Model<IPaymentDoc>) {
    this.model = model;
  }

  async createPayment(dto: ICreatePaymentDto, coin: ICoinDoc, user: IUserDoc) {
    const network = coin.isNative ? coin.nativeChain : Chain.BinanceSmartChain;
    if (!network) {
      throw new HttpError("Chain not found", StatusCodes.NOT_FOUND);
    }
    const walletAddress =
      network === Chain.Solana
        ? envs.MASTER_WALLET_SOL
        : network === Chain.Bitcoin ||
            network === Chain.Cardano ||
            network === Chain.Tron
          ? user.wallets[network as keyof IUserWallets].address
          : user.wallets.EVM.address;
    const durationMinutes = coin.symbol === "BTC" ? 60 : 20;
    const expireAt = new Date(Date.now() + durationMinutes * 60 * 1000);
    const price = await coinGeckoService.getCoinPriceById(
      coin.coinGeckoId,
      "usd"
    );
    const amount = Number((dto.usdAmount / price).toFixed(coin.decimals));
    const betskiAmount = dto.usdAmount / betskiTokenPrice;

    const payment = await PaymentModel.create({
      ...dto,
      userId: user._id,
      amount,
      betskiAmount,
      walletAddress,
      durationMinutes,
      status: PaymentStatus.Pending,
      expireAt,
      network,
    });

    const qr = await QRCode.toDataURL(walletAddress);

    const res: {
      payment: IPaymentDoc;
      qr: string;
      tx?: string;
    } = { payment, qr };

    if (network === Chain.Solana) {
      res.tx = await generateTransferSolTx(
        user.address,
        envs.MASTER_WALLET_SOL,
        amount
      );
    }

    return res;
  }

  async getPaymentById(id: string): Promise<IPaymentDoc> {
    const payment = await this.model.findById(id).exec();
    if (!payment) {
      throw new HttpError("Payment not found", StatusCodes.NOT_FOUND);
    }

    return payment;
  }

  async getAllPayments(): Promise<IPaymentDoc[]> {
    return await this.model.find().exec();
  }

  async getLastActivities() {
    const payments = await this.model
      .find({
        status: PaymentStatus.Completed,
      })
      .sort({
        orderId: "desc",
      })
      .limit(30)
      .populate<IUser>("userId")
      .lean();

    return payments.map((p) => ({
      account: (p.userId as IUser).address,
      amountReised: p.usdAmount,
      leaderboard: 1, // TODO
      recentPurchases: p.betskiAmount,
    }));
  }

  async updatePayment(
    id: string,
    data: Partial<IPaymentDoc>
  ): Promise<IPaymentDoc | null> {
    return await this.model.findByIdAndUpdate(id, data, { new: true }).exec();
  }

  async deletePayment(id: string): Promise<IPaymentDoc | null> {
    return await this.model.findByIdAndDelete(id).exec();
  }

  async updatePaymentStatus(
    id: string,
    status: PaymentStatus
  ): Promise<IPaymentDoc | null> {
    return await this.model
      .findByIdAndUpdate(id, { status }, { new: true })
      .exec();
  }

  async getPaymentByOrderId(orderId: number): Promise<IPaymentDoc | null> {
    return await this.model.findOne({ orderId }).exec();
  }
}

export const paymentService = new PaymentService(PaymentModel);
