import { Request, Response } from "express";
import { paymentService } from "../services";
import { ICreatePaymentDto, IJwtPayload } from "../@types";
import { StatusCodes } from "http-status-codes";

class PaymentController {
  async createPayment(req: Request, res: Response): Promise<void> {
    const dto = req.body as ICreatePaymentDto;
    const userId = (req as Request & { user: IJwtPayload }).user.id;

    const result = await paymentService.createPayment(userId, dto);

    res.status(StatusCodes.CREATED).json(result);
  }
}

export const paymentController = new PaymentController();
