import express from "express";
import authRoutes from "./auth";
import userRoutes from "./user";
import coinRoutes from "./coin.routes";
import paymentRoutes from "./payment.routes";
import configRoutes from "./config.routes";
import statsRoutes from "./stats.routes";
import leaderboardRoutes from "./leaderboard.routes";

const routes = express.Router();

routes.use("/auth", authRoutes);
routes.use("/user", userRoutes);
routes.use("/coins", coinRoutes);
routes.use("/payments", paymentRoutes);
routes.use("/config", configRoutes);
routes.use("/stats", statsRoutes);
routes.use("/leaderboard", leaderboardRoutes);

export default routes;
