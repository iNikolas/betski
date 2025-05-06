import { ClientSession, Model, Types } from "mongoose";
import QRCode from "qrcode";
import {
  ICoinDoc,
  IPayment,
  IPaymentDoc,
  IUser,
  IUserDoc,
  IUserWallets,
  PaymentModel,
  PaymentStatus,
} from "../models";
import { ICreatePaymentDto, IPaginatedResult } from "../@types";
import { betskiTokenPrice, Chain, envs } from "../constants";
import { coinGeckoService } from "./coinGecko.service";
import {
  activeTimers,
  generateTransferSolTx,
  getIntevalKey,
  getTimeoutKey,
  handlePaymentResult,
  HttpError,
} from "../utils";
import { StatusCodes } from "http-status-codes";
import { leaderboardService } from "./leaderboard.service";
import { coinService } from "./coin.service";
import userService from "./user.service";

class PaymentService {
  private model: Model<IPaymentDoc>;

  constructor(model: Model<IPaymentDoc>) {
    this.model = model;
  }

  async createPayment(dto: ICreatePaymentDto, coin: ICoinDoc, user: IUserDoc) {
    try {
      const waitingOrder = await this.getWaitingOrder(user._id);
      waitingOrder.status = PaymentStatus.Cancelled;
      await waitingOrder.save();

      delete activeTimers[getIntevalKey(waitingOrder._id)];
      delete activeTimers[getTimeoutKey(waitingOrder._id)];
    } catch (error) {
      console.log("Err creating payment: ", error, dto);
    }

    const network = coin.isNative ? coin.nativeChain : Chain.BinanceSmartChain;
    if (!network) {
      throw new HttpError("Chain not found", StatusCodes.NOT_FOUND);
    }
    if (!user.wallets) {
      throw new Error("user wallets are not set");
    }
    const now = Date.now();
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

    if (!coin.price || now - coin.updatedAt.getTime() > 60 * 1000) {
      const price = await coinGeckoService.getCoinPriceById(
        coin.coinGeckoId,
        "usd"
      );

      coin.price = price;
      await coin.save();
    }

    const amount = Number((dto.usdAmount / coin.price).toFixed(coin.decimals));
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
    payment.coinId = coin;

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

  async applyPayment({
    coinId,
    address,
    usdAmount,
    tokenPriceUsd,
    txHash,
    calculateStatistic,
    applyReferralReward,
  }: {
    coinId: string;
    address: string;
    usdAmount: number;
    tokenPriceUsd: number;
    txHash: string;
    calculateStatistic: boolean;
    applyReferralReward: boolean;
  }) {
    const existingPayment = await paymentService.getPaymentByTxHash(txHash);

    if (existingPayment) {
      throw new Error(
        `Transaction with hash ${txHash} has already been processed.`
      );
    }

    const coin = await coinService.getCoinById(coinId);
    const user = await userService.getUserByWalletAddress(address);

    const betskiAmount = usdAmount / tokenPriceUsd;

    const payment = await this.createIntialPayment(
      coin,
      user,
      usdAmount,
      betskiAmount,
      address,
      txHash
    );

    await handlePaymentResult({ success: true, txHash }, payment, user, {
      calculateStatistic,
      applyReferralReward,
    });

    return payment;
  }

  async revertPayment({
    txHash,
    calculateStatistic,
    applyReferralReward,
  }: {
    txHash: string;
    calculateStatistic: boolean;
    applyReferralReward: boolean;
  }) {
    const payment = await paymentService.getPaymentByTxHash(txHash);

    if (!payment) {
      throw new Error(
        `Did not find payment with hash ${txHash}. Please try again.`
      );
    }

    const user = await userService.getUserById(String(payment.userId));

    payment.betskiAmount = -payment.betskiAmount;
    payment.usdAmount = -payment.usdAmount;

    await handlePaymentResult({ success: true, txHash }, payment, user, {
      calculateStatistic,
      applyReferralReward,
    });

    await payment.deleteOne();
  }

  async createIntialPayment(
    coin: ICoinDoc,
    user: IUserDoc,
    usdAmount: number,
    betskiAmount: number,
    walletAddress: string,
    txHash: string,
    session?: ClientSession
  ) {
    const network = coin.isNative ? coin.nativeChain : Chain.BinanceSmartChain;
    if (!network) {
      throw new HttpError("Chain not found", StatusCodes.NOT_FOUND);
    }
    const durationMinutes = coin.symbol === "BTC" ? 120 : 20;
    const expireAt = null;
    const amount = 0;

    const payment = new PaymentModel({
      coinId: coin._id,
      userId: user._id,
      usdAmount,
      amount,
      betskiAmount,
      walletAddress,
      durationMinutes,
      status: PaymentStatus.Completed,
      expireAt,
      network,
      txHash,
    });

    await payment.save({ session });

    return payment;
  }

  async getPaymentById(id: string): Promise<IPaymentDoc> {
    const payment = await this.model.findById(id).populate("coinId");
    if (!payment) {
      throw new HttpError("Payment not found", StatusCodes.NOT_FOUND);
    }

    return payment;
  }

  async getPaymentByTxHash(txHash: string): Promise<IPaymentDoc | null> {
    if (!txHash) {
      throw new HttpError(
        "Transaction hash is required",
        StatusCodes.BAD_REQUEST
      );
    }

    const payment = await this.model.findOne({ txHash }).populate("coinId");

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
      // .limit(50)
      .populate<IUser>("userId")
      .lean();

    const result = await Promise.all(
      payments
        .filter((p) => !!p.userId)
        .map(async (p) => {
          const leaderboard = await leaderboardService.getUserPosition(
            (p.userId as IUser).address
          );
          return {
            account: (p.userId as IUser).address,
            amountReised: p.usdAmount,
            betskiBonus: p.betskiBonus,
            leaderboard,
            recentPurchases: p.betskiAmount,
          };
        })
    );

    return result;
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

  async getUserPayments(
    userId: string,
    params: any
  ): Promise<IPaginatedResult<IPayment>> {
    let currPage = params.currentPage ? Number(params.currentPage) : 1;
    const currLimit = params.limit ? Number(params.limit) : 10;
    const currSortBy = params.sortBy ? params.sortBy : "orderId";
    const currSortOrder = params.sortOrder ? params.sortOrder : "desc";

    const totalRecords = await PaymentModel.countDocuments({
      userId,
      status: PaymentStatus.Completed,
    });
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

    const data = await PaymentModel.find({
      userId,
      status: PaymentStatus.Completed,
    })
      .sort({
        [currSortBy]: currSortOrder,
      })
      .skip(skip)
      .limit(currLimit);

    const result: IPaginatedResult<IPayment> = {
      data,
      currentPage: currPage,
      totalPages,
      totalRecords,
      hasNextPage,
      hasPreviousPage,
    };

    return result;
  }

  async getWaitingOrder(userId: string | Types.ObjectId) {
    const payment = await this.model
      .findOne({
        userId: new Types.ObjectId(userId),
        status: PaymentStatus.Pending,
      })
      .populate("coinId");
    if (!payment) {
      throw new HttpError("Order not found", StatusCodes.NOT_FOUND);
    }

    return payment;
  }
}

export const paymentService = new PaymentService(PaymentModel);
