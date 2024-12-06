import { ICoinDoc, IPaymentDoc } from "../models";
import { Chain, tronWeb } from "../constants";
import axios from "axios";

interface Transaction {
  txID: string;
  amount: number;
}

export class TronMonitor {
  private payment: IPaymentDoc;
  private coin: ICoinDoc;
  private monitoringIntervalId: NodeJS.Timeout | null = null;
  private intervalMS = 30 * 1000;
  fromDate: Date;
  private timeoutId: NodeJS.Timeout | null = null;
  private tronGridApi = "https://api.trongrid.io/v1";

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
    }>((resolve) => {
      transactions.map((tx) => {
        const formattedTx = this.formatTransaction(tx);
        if (this.isValidTransaction(formattedTx)) {
          console.log("Transaction found:", formattedTx);
          resolve({
            success: true,
            txHash: formattedTx.txID,
          });
        }
      });
    });

    return result;
  }

  private async getTransactions(): Promise<any[]> {
    try {
      const res = await axios.get(
        `${this.tronGridApi}/accounts/${this.payment.walletAddress}/transactions/trc20?only_confirmed=true&limit=10&min_timestamp=${this.fromDate.getTime()}&contract_address=${this.coin.addresses?.get(Chain.Tron)}&only_to=true`
      );

      return res.data.data;
    } catch (error) {
      console.error("Error getting transactions:", error);
      return [];
    }
  }

  private isValidTransaction(formattedTx: Transaction): boolean {
    const amountInTrx = formattedTx.amount / 10 ** this.coin.decimals;

    return amountInTrx >= this.payment.amount;
  }

  private formatTransaction(tx: any): Transaction {
    return {
      txID: tx.transaction_id,
      amount: Number(tx.value) / 10 ** this.coin.decimals,
    };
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

        const result = await this.checkTransactions();
        if (result) {
          resolve(result);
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
