import { Model } from "mongoose";
import QRCode from "qrcode";
import {
  IPaymentDoc,
  IUserWallets,
  PaymentModel,
  PaymentStatus,
} from "../models";
import { ICreatePaymentDto } from "../@types";
import userService from "./user.service";
import { coinService } from "./coin.service";
import { Chain, envs } from "../constants";
import { coinGeckoService } from "./coinGecko.service";
import { HttpError } from "../utils";
import { StatusCodes } from "http-status-codes";

class PaymentService {
  private model: Model<IPaymentDoc>;

  constructor(model: Model<IPaymentDoc>) {
    this.model = model;
  }

  async createPayment(userId: string, dto: ICreatePaymentDto) {
    const user = await userService.getUser(userId);
    const coin = await coinService.getCoinById(dto.coinId);

    const network = coin.isNative ? coin.nativeChain : Chain.Tron;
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

    const payment = await PaymentModel.create({
      ...dto,
      amount,
      walletAddress,
      durationMinutes,
      status: PaymentStatus.Pending,
      expireAt,
      network,
    });

    const qr = await QRCode.toDataURL(walletAddress);

    return { payment, qr };
  }

  async getPaymentById(id: string): Promise<IPaymentDoc | null> {
    return await this.model.findById(id).exec();
  }

  async getAllPayments(): Promise<IPaymentDoc[]> {
    return await this.model.find().exec();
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
