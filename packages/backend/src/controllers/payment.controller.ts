import { Request, Response } from "express";
import {
  paymentService,
  EVMMonitor,
  SolanaWebSocketMonitor,
  TronMonitor,
  coinService,
  BtcMonitor,
} from "../services";
import { ICreatePaymentDto, IJwtPayload } from "../@types";
import { StatusCodes } from "http-status-codes";
import { Chain } from "../constants";
import { PaymentStatus } from "../models";

class PaymentController {
  async createPayment(req: Request, res: Response): Promise<void> {
    const dto = req.body as ICreatePaymentDto;
    const userId = (req as Request & { user: IJwtPayload }).user.id;
    const coin = await coinService.getCoinById(dto.coinId);

    const { payment, qr } = await paymentService.createPayment(
      userId,
      dto,
      coin
    );

    res.status(StatusCodes.CREATED).json({ payment, qr });

    const paymentId = payment._id.toString();
    let monitor: EVMMonitor | SolanaWebSocketMonitor | TronMonitor | BtcMonitor;

    if (
      payment.network === Chain.BinanceSmartChain ||
      payment.network === Chain.Ethereum
    ) {
      monitor = new EVMMonitor(payment);
    } else if (payment.network === Chain.Solana) {
      monitor = new SolanaWebSocketMonitor(payment);
    } else if (payment.network === Chain.Tron) {
      monitor = new TronMonitor(payment, coin);
    } else if (payment.network === Chain.Bitcoin) {
      monitor = new BtcMonitor(payment, coin);
    } else {
      console.error("Monitor not found");
      return;
    }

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

export const paymentController = new PaymentController();
