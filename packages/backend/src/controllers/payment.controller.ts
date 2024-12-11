import { Request, Response } from "express";
import { paymentService, coinService } from "../services";
import { ICreatePaymentDto, IJwtPayload } from "../@types";
import { StatusCodes } from "http-status-codes";
import userService from "../services/user.service";
import {
  createMonitor,
  handleMonitorResult,
  withdrawFundsToMasterWallet,
} from "../utils";
import { PaymentStatus } from "../models";

class PaymentController {
  async createPayment(req: Request, res: Response): Promise<void> {
    const dto = req.body as ICreatePaymentDto;
    const userId = (req as Request & { user: IJwtPayload }).user.id;

    const user = await userService.getUserById(userId);
    const coin = await coinService.getCoinById(dto.coinId);

    const { payment, qr } = await paymentService.createPayment(dto, coin, user);

    res.status(StatusCodes.CREATED).json({ payment, qr });

    console.log(`Payment: ${payment._id.toString()} initiated.`);

    const monitor = createMonitor(payment, coin, user);
    if (monitor) {
      try {
        const result = await monitor.startMonitoring();
        await handleMonitorResult(result, payment, user);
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

  async getLastActivities(req: Request, res: Response) {
    const result = await paymentService.getLastActivities();

    res.json(result);
  }
}

export const paymentController = new PaymentController();
