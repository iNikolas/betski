import {
  EVMMonitor,
  SolanaWebSocketMonitor,
  TronMonitor,
  BtcMonitor,
} from "../services";
import { Chain, envs } from "../constants";
import { ICoinDoc, IPaymentDoc, IUserDoc } from "../models";
import { PaymentStatus } from "../models";
import { sendAllFundsBitcoin, sendAllNativeTokensEVM } from "./onchain.utils";
import { decrypt } from "./encrypt.utils";

export function createMonitor(
  payment: IPaymentDoc,
  coin: ICoinDoc,
  user: IUserDoc
) {
  switch (payment.network) {
    case Chain.BinanceSmartChain:
    case Chain.Ethereum:
      return new EVMMonitor(payment);
    case Chain.Solana:
      return new SolanaWebSocketMonitor(payment, user);
    case Chain.Tron:
      return new TronMonitor(payment, coin);
    case Chain.Bitcoin:
      return new BtcMonitor(payment, coin);
    default:
      throw new Error("Unsupported payment.network");
  }
}

export async function handleMonitorResult(
  result: { success: boolean; txHash: string },
  payment: IPaymentDoc,
  user: IUserDoc
) {
  if (result.success) {
    payment.txHash = result.txHash;
    payment.status = PaymentStatus.Completed;
    payment.expireAt = null;

    user.balance += payment.betskiAmount;

    await user.save();
    await payment.save();

    console.log(`Payment: ${payment._id} completed successfully!`);

    let withdrawTxHash;
    if (
      payment.network === Chain.BinanceSmartChain ||
      payment.network === Chain.Ethereum
    ) {
      const pk = decrypt(user.wallets.EVM.privateKey);
      withdrawTxHash = await sendAllNativeTokensEVM(
        pk,
        envs.MASTER_WALLET_EVM,
        payment.network
      );
    }

    if (payment.network === Chain.Bitcoin) {
      const pk = decrypt(user.wallets.BTC.privateKey);
      withdrawTxHash = await sendAllFundsBitcoin(
        "bitcoin",
        user.wallets.BTC.address,
        pk,
        envs.MASTER_WALLET_BTC
      );
    }

    payment.withdrawTxHash = withdrawTxHash;
    await payment.save();

    console.log(`Payment: ${payment._id} withdrawal of funds successful!`);
  } else {
    payment.status = PaymentStatus.Expired;
    await payment.save();

    console.log(`Payment: ${payment._id} expired.`);
  }
}

export async function handleMonitorError(error: Error, payment: IPaymentDoc) {
  console.error(error);

  payment.status = PaymentStatus.Failed;
  await payment.save();
}
