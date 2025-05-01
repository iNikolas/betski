import {
  EVMMonitor,
  TronMonitor,
  BtcMonitor,
  statsService,
  leaderboardService,
} from "../services";
import { Chain, envs } from "../constants";
import { ICoinDoc, IPaymentDoc, IUserDoc, IUserWallets } from "../models";
import { PaymentStatus } from "../models";
import {
  sendAllFundsBitcoin,
  sendAllNativeTokensEVM,
  sendAllFundsTrx,
  sendAllERC20,
} from "./onchain.utils";
import { decrypt } from "./encrypt.utils";
import { Types } from "mongoose";
import { retry } from "./common.utils";
import referralService from "../services/referral.service";
import promoService from "../services/promo.service";
import { PromoType } from "../models/promo.model";

export function createMonitor(
  payment: IPaymentDoc,
  coin: ICoinDoc,
  user: IUserDoc
) {
  switch (payment.network) {
    case Chain.BinanceSmartChain:
    case Chain.Ethereum:
      return new EVMMonitor(payment, coin);
    case Chain.Solana:
      return null;
    case Chain.Tron:
      return new TronMonitor(payment, coin);
    case Chain.Bitcoin:
      return new BtcMonitor(payment, coin);
    default:
      console.log("Unsupported payment.network");
  }
}

export async function handlePaymentResult(
  result: { success: boolean; txHash: string },
  payment: IPaymentDoc,
  user: IUserDoc,
  options?: { calculateStatistic?: boolean; applyReferralReward?: boolean }
) {
  const { calculateStatistic = true, applyReferralReward = true } =
    options ?? {};

  if (!result.success) {
    payment.status = PaymentStatus.Expired;
    await payment.save();
    return;
  }

  payment.txHash = result.txHash;
  payment.status = PaymentStatus.Completed;
  payment.expireAt = null;

  let betskiReward = payment.betskiAmount;

  const referralCode = user.referredBy;

  if (applyReferralReward && referralCode) {
    const referredUser = await referralService.findReferralByCode(referralCode);

    const promo = referredUser
      ? await promoService.getPromoByType(
          PromoType.ExtraPurchaseCreditsByReferralCode,
          { userId: referredUser.id }
        )
      : null;

    const multiplier =
      !promo || Number.isNaN(Number(promo.data.multiplier))
        ? 1
        : Number(promo.data.multiplier);

    betskiReward = payment.betskiAmount * multiplier;

    const betskiBonus = betskiReward - payment.betskiAmount;
    
    payment.betskiBonus = betskiBonus;

    user.promoBalance += betskiBonus;
  }

  user.balance += betskiReward;

  if (applyReferralReward) {
    await referralService.calculateReward({
      referralCode,
      paymentAmount: payment.betskiAmount,
      orderId: payment.orderId,
      userAddress: user.address,
    });
  }

  if (calculateStatistic) {
    await statsService.updateStatistics(betskiReward, payment.usdAmount);
  }

  await leaderboardService.updateLeaderboard(
    user.address,
    betskiReward,
    payment.usdAmount
  );

  await user.save();
  await payment.save();

  console.log(`Payment: ${payment._id} completed successfully!`);
}

export async function withdrawFundsToMasterWallet(
  payment: IPaymentDoc,
  user: IUserDoc,
  coin: ICoinDoc
) {
  let withdrawTxHash = "";
  if (
    payment.network === Chain.BinanceSmartChain ||
    payment.network === Chain.Ethereum
  ) {
    if (!user.wallets) {
      throw new Error("user.wallets missing");
    }
    const pk = decrypt(user.wallets.EVM.privateKey);
    if (coin.isNative) {
      withdrawTxHash = await sendAllNativeTokensEVM(
        pk,
        envs.MASTER_WALLET_EVM,
        payment.network
      );
    } else {
      const contractAddress = coin.addresses
        ? coin.addresses.get(payment.network)
        : undefined;
      if (!contractAddress) {
        throw new Error("Contract address missing");
      }

      withdrawTxHash = await sendAllERC20(
        pk,
        envs.MASTER_WALLET_EVM,
        payment.network,
        contractAddress
      );
    }
  }

  if (!user.wallets) {
    throw new Error("user.wallets missing");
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

  if (payment.network === Chain.Tron) {
    const pk = decrypt(user.wallets.TRX.privateKey);
    withdrawTxHash = await retry(
      async () =>
        await sendAllFundsTrx(
          pk,
          (user.wallets as IUserWallets).TRX.address,
          envs.MASTER_WALLET_TRX
        ),
      "send funds to masterwallet"
    );
  }

  payment.withdrawTxHash = withdrawTxHash;
  await payment.save();
}

export function getIntevalKey(paymentId: Types.ObjectId) {
  return `${paymentId.toString()}-inteval`;
}

export function getTimeoutKey(paymentId: Types.ObjectId) {
  return `${paymentId.toString()}-timeout`;
}
