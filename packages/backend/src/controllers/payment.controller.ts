import { Request, Response } from "express";
import {
  paymentService,
  EVMMonitor,
  SolanaWebSocketMonitor,
} from "../services";
import { ICreatePaymentDto, IJwtPayload } from "../@types";
import { StatusCodes } from "http-status-codes";
import { Chain } from "../constants";
import { PaymentStatus } from "../models";

class PaymentController {
  async createPayment(req: Request, res: Response): Promise<void> {
    const dto = req.body as ICreatePaymentDto;
    const userId = (req as Request & { user: IJwtPayload }).user.id;

    const { payment, qr } = await paymentService.createPayment(userId, dto);

    res.status(StatusCodes.CREATED).json({ payment, qr });

    if (
      payment.network === Chain.BinanceSmartChain ||
      payment.network === Chain.Ethereum
    ) {
      const paymentId = payment._id.toString();
      const monitor = new EVMMonitor(payment);

      monitor
        .startMonitoring()
        .then(async (result) => {
          if (result.success) {
            console.log(`Payment: ${paymentId} completed successfully!`);
            payment.txHash = result.txHash;
            payment.status = PaymentStatus.Completed;
            payment.expireAt = null;
            await payment.save();
          } else {
            console.log(`Payment: ${paymentId} expired.`);
            payment.status = PaymentStatus.Expired;
            await payment.save();
          }
        })
        .catch(async (error) => {
          console.error(error);
          payment.status = PaymentStatus.Failed;
          await payment.save();
        });
    }

    if (payment.network === Chain.Solana) {
      const paymentId = payment._id.toString();
      const monitor = new SolanaWebSocketMonitor(payment);

      monitor
        .startMonitoring()
        .then(async (result) => {
          if (result.success) {
            console.log(`Payment: ${paymentId} completed successfully!`);
            payment.txHash = result.txHash;
            payment.status = PaymentStatus.Completed;
            payment.expireAt = null;
            await payment.save();
          } else {
            console.log(`Payment: ${paymentId} expired.`);
            payment.status = PaymentStatus.Expired;
            await payment.save();
          }
        })
        .catch(async (error) => {
          console.error(error);
          payment.status = PaymentStatus.Failed;
          await payment.save();
        });
    }
  }
}

export const paymentController = new PaymentController();
