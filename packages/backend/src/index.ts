import dotenv from "dotenv";
import cors from "cors";
import express, { Request, Response } from "express";
import mongoose from "mongoose";
import cookieParser from "cookie-parser";
import routes from "./routes";
import { coinService } from "./services";
import { errorHandler } from "./middleware";

dotenv.config();

const PORT = process.env.PORT || 5000;
const app = express();

const allowedOrigins = ["http://localhost:3000", process.env.CLIENT_URL];
const options: cors.CorsOptions = {
  origin: (origin, callback) => {
    if (!origin || allowedOrigins.includes(origin)) {
      callback(null, true);
    } else {
      callback(new Error("Not allowed by CORS"));
    }
  },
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

    app.listen(PORT, () => {
      console.log(`Server is listening on port ${PORT}`);
    });
  } catch (e) {
    console.log(e);
  }
};

start();
