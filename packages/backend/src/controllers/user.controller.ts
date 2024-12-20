import { Request, Response } from "express";
import { validationResult } from "express-validator";
import UserService from "../services/user.service";
import { IAuthenticatedRequest } from "../@types";
import { paymentService } from "../services";

class UserController {
  async getUser(req: any, res: Response) {
    try {
      const userId = req.user.id;
      const user = await UserService.getUser(userId);
      return res.json(user);
    } catch (error: any) {
      return res
        .status(500)
        .json({ message: `Error retrieving user: ${error.message}` });
    }
  }

  async updateUser(req: any, res: Response) {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({
        success: false,
        message: "Validation errors",
        errors: errors.array(),
      });
    }

    try {
      const userId = req.user.id;
      const { name, email, discordAccount } = req.body;

      const updatedUser = await UserService.updateUser(userId, {
        name,
        email,
        discordAccount,
      });
      return res.json(updatedUser);
    } catch (error: any) {
      return res
        .status(500)
        .json({ message: `Error updating user: ${error.message}` });
    }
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

export default new UserController();
