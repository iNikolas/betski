import { Request, Response } from "express";
import { paymentService, coinService } from "../services";
import { ICreatePaymentDto, IJwtPayload } from "../@types";
import { StatusCodes } from "http-status-codes";
import userService from "../services/user.service";
import {
  createMonitor,
  handleMonitorResult,
  handleMonitorError,
} from "../utils";

class PaymentController {
  async createPayment(req: Request, res: Response): Promise<void> {
    const dto = req.body as ICreatePaymentDto;
    const userId = (req as Request & { user: IJwtPayload }).user.id;

    const user = await userService.getUserById(userId);
    const coin = await coinService.getCoinById(dto.coinId);
    const { payment, qr } = await paymentService.createPayment(dto, coin, user);

    res.status(StatusCodes.CREATED).json({ payment, qr });

    try {
      const monitor = createMonitor(payment, coin, user);
      if (monitor) {
        monitor.startMonitoring().then(
          async (result) => {
            await handleMonitorResult(result, payment, user);
          },
          async (error) => {
            await handleMonitorError(error, payment);
          }
        );
      }
    } catch (error) {
      console.error(error);
    }
  }

  async getLastActivities(req: Request, res: Response) {
    const result = await paymentService.getLastActivities();

    res.json(result);
  }
}

export const paymentController = new PaymentController();
