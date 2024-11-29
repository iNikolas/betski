import { Response, NextFunction } from "express";
import jwt from "jsonwebtoken";
import { IUserDoc, UserModel } from "../models/User";

const RtGuard = async (req: any, res: Response, next: NextFunction) => {
  const token = req.cookies["refreshToken"];
  if (!token) {
    return res
      .status(403)
      .json({ message: "Access denied: Refresh token is required" });
  }

  try {
    const decoded = jwt.verify(
      token,
      process.env.RT_SECRET as string
    ) as IUserDoc;

    const user = await UserModel.findOne({ address: decoded.address });
    if (!user) {
      return res.status(403).json({ message: "Access denied: User not found" });
    }

    req.user = user;
    return next();
  } catch (error) {
    console.error("Error verifying refresh token:", error);
    return res.status(403).json({ message: "Invalid refresh token" });
  }
};

export default RtGuard;
