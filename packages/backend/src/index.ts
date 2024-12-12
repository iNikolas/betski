import dotenv from "dotenv";
import cors from "cors";
import express, { Request, Response } from "express";
import mongoose from "mongoose";
import cookieParser from "cookie-parser";
import routes from "./routes";
import { coinService, statsService } from "./services";
import { errorHandler } from "./middleware";
import { initializeFunders } from "./utils";

dotenv.config();

const PORT = process.env.PORT || 5000;
const app = express();

const allowedOrigins = process.env.CLIENT_URL || "*";
const options: cors.CorsOptions = {
  origin: allowedOrigins,
  credentials: true,
};

app.use(cookieParser());
app.use(cors(options));
app.use(express.json());
app.use("/api", routes);
app.use(errorHandler);

const start = async () => {
  try {
    await mongoose.connect(process.env.MONGO_URL as string);

    await coinService.initializeDefaultData();
    await statsService.initializeStatistics();
    await initializeFunders();

    app.listen(PORT, () => {
      console.log(`Server is listening on port ${PORT}`);
    });
  } catch (e) {
    console.log(e);
  }
};

start();
