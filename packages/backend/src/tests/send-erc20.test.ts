import { ethers } from "ethers";
import { Chain, EVMProviders } from "../constants";
import { decrypt, sendAllERC20 } from "../utils";
import { coinService, paymentService } from "../services";
import userService from "../services/user.service";
import mongoose from "mongoose";

async function run() {
  await mongoose.connect(
    ""
  );
  const recipientAddress = "";

  const chain = Chain.BinanceSmartChain;
  const senderPrivateKey = decrypt(
    ""
  );
  const userId = "";
  const paymentId = "";
  const coinId = "";

  const paymentDoc = await paymentService.getPaymentById(paymentId);
  if (!paymentDoc) {
    throw new Error("paymentDoc not found");
  }

  const userDoc = await userService.getUserById(userId);
  if (!userDoc) {
    throw new Error("userDoc doc not found");
  }

  const coinDoc = await coinService.getCoinById(coinId);
  if (!coinDoc) {
    throw new Error("coinDoc doc not found");
  }

  const contractAddress = coinDoc.addresses
    ? coinDoc.addresses.get(paymentDoc.network)
    : undefined;
  if (!contractAddress) {
    throw new Error("contractAddress not found");
  }

  await sendAllERC20(
    senderPrivateKey,
    recipientAddress,
    chain,
    contractAddress
  );

  process.exit(0);
}

run();
