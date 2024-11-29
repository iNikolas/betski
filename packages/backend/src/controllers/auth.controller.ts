import { Request, Response, NextFunction } from "express";
import { validationResult } from "express-validator";
import AuthService from "../services/auth.service";

class AuthController {
  async auth(req: Request, res: Response, next: NextFunction) {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({
        success: false,
        message: "Validation errors",
        errors: errors.array(),
      });
    }

    try {
      const { address, signature } = req.body;
      const getUser = await AuthService.authUser(res, address, signature);
      return res.status(200).json({
        success: true,
        data: {
          accessToken: getUser.tokens.accessToken,
          refreshToken: getUser.tokens.refreshToken,
        },
      });
    } catch (error: any) {
      next(error);
      next(error);
      return res.status(500).json({ success: false, message: error?.message });
    }
  }

  async refresh(req: any, res: Response, next: NextFunction) {
    try {
      const userId = req.user.id;
      const refreshToken = req.cookies["refreshToken"];
      const tokens = await AuthService.refreshTokens(userId, refreshToken, res);
      return res.status(200).json({
        success: true,
        data: {
          accessToken: tokens.accessToken,
          refreshToken: tokens.refreshToken,
        },
      });
    } catch (error: any) {
      return res.status(500).json({ success: false, message: error?.message });
    }
  }

  async logout(req: any, res: Response, next: NextFunction) {
    try {
      const userId = req.user.id;
      await AuthService.logout(userId);
      res.clearCookie("refreshToken");
      return res.status(200).json({ success: true });
    } catch (error: any) {
      return res.status(500).json({ success: false, message: error?.message });
    }
  }
}

export default new AuthController();
