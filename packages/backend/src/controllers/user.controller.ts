import { Response } from "express";
import { validationResult } from "express-validator";
import UserService from "../services/user.service";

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
      const { name, email } = req.body;

      const updatedUser = await UserService.updateUser(userId, { name, email });
      return res.json(updatedUser);
    } catch (error: any) {
      return res
        .status(500)
        .json({ message: `Error updating user: ${error.message}` });
    }
  }
}

export default new UserController();
