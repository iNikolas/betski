import { Request, Response, NextFunction } from "express";

class AuthController {
  async authUser(req: Request, res: Response, next: NextFunction) {}
}

export default new AuthController();
