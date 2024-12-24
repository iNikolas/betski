import { Response, NextFunction } from "express";
import authSevice from "../services/auth.service";
import { verifyOAuthToken } from "../utils/auth.utils";

const AtGuard = async (req: any, res: Response, next: NextFunction) => {
  if (req.method === "OPTIONS") {
    return next();
  }

  const token =
    req.headers.authorization && req.headers.authorization.split(" ")[1];
  if (!token) {
    return res.status(403).json({ message: "Token required" });
  }

  try {
    const decoded = verifyOAuthToken(token);

    const address = decoded.linkedAccounts.find(
      (account) => account.type === "wallet" && !!account.address
    )?.address;

    if (!address) {
      throw new Error("Invalid user credentials. Wallet address not found");
    }

    const user = await authSevice.authUser(address);

    if (!user) {
      return res.status(404).json({ message: "User not found" });
    }

    req.user = { ...decoded, id: user.id, address: user.address };

    return next();
  } catch (err) {
    console.error("Token verification error:", err);
    return res.status(403).json({ message: "Invalid token" });
  }
};

export default AtGuard;
