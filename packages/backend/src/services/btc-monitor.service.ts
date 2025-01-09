import { ICoinDoc, IPaymentDoc } from "../models";
import axios from "axios";
import { activeTimers, getIntevalKey, getTimeoutKey } from "../utils";

interface IFormattedTransaction {
  time: Date;
  txHash: string;
  amount: number;
}

export class BtcMonitor {
  private payment: IPaymentDoc;
  private coin: ICoinDoc;
  private monitoringIntervalId: NodeJS.Timeout | null = null;
  private intervalMS = 15 * 60 * 1000;
  fromDate: Date;
  private timeoutId: NodeJS.Timeout | null = null;
  private blockchairApi = "https://api.blockchair.com/bitcoin";

  constructor(payment: IPaymentDoc, coin: ICoinDoc) {
    this.payment = payment;
    this.coin = coin;
    this.fromDate = new Date();
  }

  private async checkTransactions() {
    const transactions = await this.getTransactions();
    const result = await new Promise<{
      success: boolean;
      txHash: string;
    }>((resolve, reject) => {
      try {
        transactions.map((tx) => {
          const formattedTx = this.formatTransaction(tx);
          if (this.isValidTransaction(formattedTx)) {
            console.log(
              `${this.payment.orderId} Transaction found: ${formattedTx.txHash}`
            );
            resolve({
              success: true,
              txHash: formattedTx.txHash,
            });
          }
        });
      } catch (error) {
        reject(error);
      }
    });

    return result;
  }

  private async getTransactions(): Promise<any[]> {
    try {
      const res = await axios.get(
        `${this.blockchairApi}/dashboards/address/${this.payment.walletAddress}?limit=10&state=latest&transaction_details=true`
      );

      return res.data.data[this.payment.walletAddress].transactions;
    } catch (error) {
      console.error("Error getting transactions:", error);
      return [];
    }
  }

  private isValidTransaction(formattedTx: IFormattedTransaction): boolean {
    return (
      formattedTx.amount >= this.payment.amount &&
      formattedTx.time > this.fromDate
    );
  }

  private formatTransaction(tx: any): IFormattedTransaction {
    const time = new Date(tx.time); // new Date(tx.time * 1000);
    const txHash = tx.hash;
    const amount = tx.balance_change / this.coin.decimals;

    return {
      time,
      amount,
      txHash,
    };
  }

  public async startMonitoring(): Promise<{
    success: boolean;
    txHash: string;
  }> {
    console.log(`[${this.payment.orderId}] start monitoring...`);

    return new Promise<{
      success: boolean;
      txHash: string;
    }>((resolve, reject) => {
      this.monitoringIntervalId = setInterval(async () => {
        try {
          const result = await this.checkTransactions();
          if (result) {
            resolve(result);
          }
        } catch (error) {
          reject(error);
        }
      }, this.intervalMS);

      activeTimers[getIntevalKey(this.payment._id)] = this.monitoringIntervalId;

      if (this.payment.expireAt) {
        this.timeoutId = setTimeout(async () => {
          try {
            const result = await this.checkTransactions();
            if (result) {
              return resolve(result);
            }
          } catch (error) {
            return reject(error);
          }

          console.log(`[${this.payment.orderId}] Time is up`);
          resolve({ success: false, txHash: "" });
        }, this.payment.expireAt.getTime() - Date.now());

        activeTimers[getTimeoutKey(this.payment._id)] = this.timeoutId;
      }
    }).finally(() => {
      this.stopMonitoring();
    });
  }

  private stopMonitoring(): void {
    if (this.monitoringIntervalId) {
      clearInterval(this.monitoringIntervalId);
      delete activeTimers[getIntevalKey(this.payment._id)];
    }

    if (this.timeoutId) {
      clearTimeout(this.timeoutId);
      delete activeTimers[getTimeoutKey(this.payment._id)];
    }

    console.log(`[${this.payment.orderId}] monitoring stopped.`);
  }
}
