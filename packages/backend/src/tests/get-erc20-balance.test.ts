import { ethers } from "ethers";
import { EVMProviders } from "../constants";
import { decrypt } from "../utils/encrypt.utils";
import mongoose from "mongoose";
import { paymentService } from "../services/payment.service";
import userService from "../services/user.service";
import { coinService } from "../services";
import { ERC20_ABI } from "../utils/onchain.utils";

async function run() {
  await mongoose.connect(
    ""
  );

  const paymentId = "";
  const userId = "";
  const coinId = "";
  const chain = "BSC";
  const senderPrivateKey = decrypt(
    ""
  );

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

  const provider = EVMProviders[chain];
  const senderWallet = new ethers.Wallet(senderPrivateKey, provider);
  console.log({ address: senderWallet.address });

  const contractAddress = coinDoc.addresses
    ? coinDoc.addresses.get(paymentDoc.network)
    : undefined;
  if (!contractAddress) {
    throw new Error("contractAddress not found");
  }

  const contract = new ethers.Contract(
    contractAddress,
    ERC20_ABI,
    senderWallet
  );

  const balance: bigint = await contract.balanceOf(senderWallet.address);
  if (balance === 0n) {
    throw new Error("Insufficient token balance to send any tokens.");
  }

  console.log({ balance: balance / BigInt(10 ** 18) });

  process.exit(0);
}

run();
