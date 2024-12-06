import express from "express";
import authRoutes from "./auth";
import userRoutes from "./user";
import coinRoutes from "./coin.routes";
import paymentRoutes from "./payment.routes";

const routes = express.Router();

routes.use("/auth", authRoutes);
routes.use("/user", userRoutes);
routes.use("/coins", coinRoutes);
routes.use("/payments", paymentRoutes);

export default routes;
