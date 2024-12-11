import Moralis from "moralis";
import { MoralisSingleton } from "./moralis-singleton";
import { ICoinDoc, IPaymentDoc, PaymentStatus } from "../models";
import { Chain, moralisIds } from "../constants";

export class EVMMonitor {
  private fromDate: Date;
  private payment: IPaymentDoc;
  private monitoringIntervalId: NodeJS.Timeout | null = null;
  private intervalMS = 30 * 1000;
  private timeoutId: NodeJS.Timeout | null = null;
  private category: string;

  constructor(payment: IPaymentDoc, coin: ICoinDoc) {
    this.payment = payment;
    this.fromDate = new Date();
    this.category = coin.isNative ? "receive" : "token receive";

    MoralisSingleton.getInstance();
  }

  private async checkTransactions() {
    const transactions = await Moralis.EvmApi.wallets.getWalletHistory({
      chain:
        moralisIds[
          this.payment.network as Chain.Ethereum | Chain.BinanceSmartChain
        ],
      order: "ASC",
      address: this.payment.walletAddress,
      fromDate: this.fromDate,
    });

    if (transactions.result.length) {
      for (const tx of transactions.result) {
        console.log(`[${this.payment.walletAddress}] tx received: ${tx.hash}`);
        if (tx.receiptStatus === "1" && tx.category === this.category) {
          const amount = Number(
            this.category === "receive"
              ? tx.nativeTransfers[0].valueFormatted
              : tx.erc20Transfers[0].valueFormatted
          );

          if (amount >= this.payment.amount) {
            return { success: true, txHash: tx.hash };
          }
        }
      }
    }
  }

  public async startMonitoring(): Promise<{
    success: boolean;
    txHash: string;
  }> {
    console.log(`[${this.payment.walletAddress}] start monitoring...`);

    return new Promise<{
      success: boolean;
      txHash: string;
    }>((resolve, reject) => {
      this.monitoringIntervalId = setInterval(async () => {
        try {
          const success = await this.checkTransactions();
          if (success) {
            resolve(success);
          }
        } catch (error) {
          reject(error);
        }
      }, this.intervalMS);

      if (this.payment.expireAt) {
        this.timeoutId = setTimeout(() => {
          reject(new Error("Time is up"));
        }, this.payment.expireAt.getTime() - Date.now());
      }
    }).finally(() => {
      this.stopMonitoring();
    });
  }

  private stopMonitoring(): void {
    if (this.monitoringIntervalId) {
      clearInterval(this.monitoringIntervalId);
      this.monitoringIntervalId = null;
    }

    if (this.timeoutId) {
      clearTimeout(this.timeoutId);
    }

    console.log(`[${this.payment.walletAddress}] monitoring stopped.`);
  }
}
