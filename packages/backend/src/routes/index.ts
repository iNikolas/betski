import express from "express";
import userRoutes from "./user";
import coinRoutes from "./coin.routes";
import paymentRoutes from "./payment.routes";
import configRoutes from "./config.routes";
import statsRoutes from "./stats.routes";
import leaderboardRoutes from "./leaderboard.routes";
import referralRoutes from "./referral.routes";
import promoRoutes from "./promo.routes";

const routes = express.Router();

routes.use("/user", userRoutes);
routes.use("/coins", coinRoutes);
routes.use("/payments", paymentRoutes);
routes.use("/config", configRoutes);
routes.use("/stats", statsRoutes);
routes.use("/leaderboard", leaderboardRoutes);
routes.use("/referral", referralRoutes);
routes.use("/promo", promoRoutes);

export default routes;
