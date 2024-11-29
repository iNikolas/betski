import express from "express";
import authRoutes from "./auth";
import userRoutes from "./user";

const routes = express.Router();

routes.use("/auth", authRoutes);
routes.use("/user", userRoutes);

export default routes;
