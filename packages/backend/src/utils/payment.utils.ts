import mongoose from "mongoose";
import { paymentService } from "../services/payment.service";
import userService from "../services/user.service";
import { handlePaymentResult } from "./monitor.utils";

async function assignBetskiTokens() {
  await mongoose.connect(
    ""
  );

  const paymentId = "";
  const userId = "";
  const result = {
    success: true,
    txHash:
      "",
  };

  const paymentDoc = await paymentService.getPaymentById(paymentId);
  if (!paymentDoc) {
    throw new Error("paymentDoc not found");
  }

  const userDoc = await userService.getUserById(userId);
  if (!userDoc) {
    throw new Error("userDoc doc not found");
  }

  await handlePaymentResult(result, paymentDoc, userDoc);

  process.exit(0);
}

// assignBetskiTokens();
