import { Request, Response } from "express";
import { paymentService, coinService } from "../services";
import {
  IApplyPaymentDto,
  IAuthenticatedRequest,
  ICreatePaymentDto,
  IRevertPaymentDto,
} from "../@types";
import { StatusCodes } from "http-status-codes";
import userService from "../services/user.service";
import {
  createMonitor,
  handlePaymentResult,
  retry,
  sendSignedSolTx,
  withdrawFundsToMasterWallet,
} from "../utils";
import { PaymentStatus } from "../models";

class PaymentController {
  async createPayment(req: Request, res: Response): Promise<void> {
    const dto = req.body as ICreatePaymentDto;
    const userId = (req as IAuthenticatedRequest).user.id;

    const user = await userService.getUserById(userId);
    const coin = await coinService.getCoinById(dto.coinId);

    const { payment, qr, tx } = await paymentService.createPayment(
      dto,
      coin,
      user
    );

    res.status(StatusCodes.CREATED).json({ payment, qr, tx });

    console.log(`Payment: ${payment._id.toString()} initiated.`);

    const monitor = createMonitor(payment, coin, user);
    if (monitor) {
      try {
        const result = await monitor.startMonitoring();
        await handlePaymentResult(result, payment, user);
      } catch (error) {
        console.error(error);

        payment.status = PaymentStatus.Failed;
        await payment.save();
      }

      if (payment.status === PaymentStatus.Completed) {
        try {
          await withdrawFundsToMasterWallet(payment, user, coin);
        } catch (error) {
          console.error(error);
        }
      }
    }
  }

  async applyPayment(req: Request, res: Response) {
    const dto = req.body as IApplyPaymentDto;

    const result = await paymentService.applyPayment({
      coinId: dto.coinId,
      address: dto.walletAddress,
      usdAmount: dto.usdAmount,
      tokenPriceUsd: dto.tokenPriceUsd,
      txHash: dto.transactionHash,
      calculateStatistic: dto.calculateStatistic,
      applyReferralReward: dto.applyReferralReward,
    });

    res.status(StatusCodes.CREATED).json(result);
  }

  async revertPayment(req: Request, res: Response) {
    const dto = req.body as IRevertPaymentDto;

    await paymentService.revertPayment({
      txHash: dto.transactionHash,
      calculateStatistic: dto.calculateStatistic,
      applyReferralReward: dto.applyReferralReward,
    });

    res.status(StatusCodes.OK).json({ success: true });
  }

  async submitSignedSolTx(req: Request, res: Response) {
    const { signedTx, paymentId } = req.body as {
      paymentId: string;
      signedTx: string;
    };
    const userId = (req as IAuthenticatedRequest).user.id;

    const payment = await paymentService.getPaymentById(paymentId);
    const user = await userService.getUserById(userId);

    const txHash = await retry(
      async () => await sendSignedSolTx(signedTx),
      "sendSignedSolTx"
    );

    await handlePaymentResult(
      {
        success: true,
        txHash,
      },
      payment,
      user
    );

    res.json({ success: true, signature: txHash });
  }

  async getLastActivities(_: Request, res: Response) {
    const result = await paymentService.getLastActivities();

    res.json(result);
  }

  async getPaymentById(req: Request, res: Response) {
    const id = req.params.id;

    const payment = await paymentService.getPaymentById(id);

    res.json(payment);
  }

  async getPaymentsByWalletAddress(req: Request, res: Response) {
    const address = req.params.walletAddress;

    const user = await userService.getUserByWalletAddress(address);

    const result = await paymentService.getUserPayments(user.id, req.query);

    res.json(result);
  }

  async getWaitingOrder(req: Request, res: Response) {
    const userId = (req as IAuthenticatedRequest).user.id;

    const payment = await paymentService.getWaitingOrder(userId);

    res.json(payment);
  }

  async getUserPayments(req: Request, res: Response) {
    const userId = (req as IAuthenticatedRequest).user.id;

    const result = await paymentService.getUserPayments(
      userId,
      req.query as any
    );

    res.json(result);
  }
}

export const paymentController = new PaymentController();
