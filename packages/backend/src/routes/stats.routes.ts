import express from "express";
import { catchAsyncErrors } from "../middleware";
import { statsController } from "../controllers";

const router = express.Router();

router.get("/", catchAsyncErrors(statsController.getStats));

export default router;
