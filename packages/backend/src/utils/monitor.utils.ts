import {
  EVMMonitor,
  SolanaWebSocketMonitor,
  TronMonitor,
  BtcMonitor,
} from "../services";
import { Chain } from "../constants";
import { ICoinDoc, IPaymentDoc, IUserDoc } from "../models";
import { PaymentStatus } from "../models";

export function createMonitor(payment: IPaymentDoc, coin: ICoinDoc) {
  switch (payment.network) {
    case Chain.BinanceSmartChain:
    case Chain.Ethereum:
      return new EVMMonitor(payment);
    case Chain.Solana:
      return new SolanaWebSocketMonitor(payment);
    case Chain.Tron:
      return new TronMonitor(payment, coin);
    case Chain.Bitcoin:
      return new BtcMonitor(payment, coin);
    default:
      console.error("Unsupported network");
  }
}

export async function handleMonitorResult(
  result: { success: boolean; txHash: string },
  payment: IPaymentDoc,
  user: IUserDoc
) {
  if (result.success) {
    console.log(`Payment: ${payment._id} completed successfully!`);

    payment.txHash = result.txHash;
    payment.status = PaymentStatus.Completed;
    payment.expireAt = null;

    user.balance += payment.betskiAmount;

    await user.save();
    await payment.save();
  } else {
    console.log(`Payment: ${payment._id} expired.`);

    payment.status = PaymentStatus.Expired;
    await payment.save();
  }
}

export async function handleMonitorError(error: Error, payment: IPaymentDoc) {
  console.error(error);

  payment.status = PaymentStatus.Failed;
  await payment.save();
}
