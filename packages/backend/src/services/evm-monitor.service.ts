import Moralis from "moralis";
import { MoralisSingleton } from "./moralis-singleton";
import { IPaymentDoc, PaymentStatus } from "../models";
import { Chain, moralisIds } from "../constants";

export class EVMMonitor {
  private fromDate: Date;
  private payment: IPaymentDoc;
  private monitoringIntervalId: NodeJS.Timeout | null = null;
  private intervalMS = 30 * 1000;
  private timeoutId: NodeJS.Timeout | null = null;

  constructor(payment: IPaymentDoc) {
    this.payment = payment;
    this.fromDate = new Date();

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
        console.log("tx received:", tx.hash);
        if (tx.receiptStatus === "1" && tx.category === "receive") {
          const amount = Number(tx.nativeTransfers[0].valueFormatted);

          if (this.payment.amount === amount) {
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
        const timeIsUp =
          !this.payment.expireAt || this.payment.expireAt < new Date();
        if (timeIsUp) {
          resolve({ success: false, txHash: "" });
        }

        const success = await this.checkTransactions();
        if (success) {
          resolve(success);
        }
      }, this.intervalMS);

      if (this.payment.expireAt) {
        this.timeoutId = setTimeout(() => {
          reject({ success: false, txHash: "" });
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
      console.log(`[${this.payment.walletAddress}] monitoring stopped.`);
    }

    if (this.timeoutId) {
      clearTimeout(this.timeoutId);
    }
  }
}
