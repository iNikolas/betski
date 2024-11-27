import dotenv from "dotenv";
import cors from "cors";
import express, { Request, Response } from "express";
import mongoose from "mongoose";
import cookieParser from "cookie-parser";
import routes from "./routes";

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
app.get("/", (req: Request, res: Response) => {
  res.json({ success: true });
});
app.use("/api", routes);

const start = async () => {
  try {
    await mongoose.connect(process.env.MONGO_URL as string);
    app.listen(PORT, () => {
      console.log(`Server is listening on port ${PORT}`);
    });
  } catch (e) {
    console.log(e);
  }
};

start();
