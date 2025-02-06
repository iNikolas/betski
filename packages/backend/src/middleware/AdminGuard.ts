import { Response, NextFunction } from "express";

import { UserRole } from "../@types";

const AdminGuard = async (req: any, res: Response, next: NextFunction) => {
  if (req.method === "OPTIONS") {
    return next();
  }

  const { metadata } = req.user;

  if (metadata.role !== UserRole.Admin) {
    console.error(
      `Access denied for non-admin user with wallet address: ${req.user.address}`
    );
    return res.status(403).json({ message: "Access denied" });
  }

  return next();
};

export default AdminGuard;
