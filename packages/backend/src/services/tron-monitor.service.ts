import { ICoinDoc, IPaymentDoc } from "../models";
import { Chain } from "../constants";
import axios from "axios";
import { activeTimers, getIntevalKey, getTimeoutKey } from "../utils";

interface Transaction {
  txID: string;
  amount: number;
  status?: string;
}

export class TronMonitor {
  private payment: IPaymentDoc;
  private coin: ICoinDoc;
  private monitoringIntervalId: NodeJS.Timeout | null = null;
  private intervalMS = 2 * 60 * 1000;
  fromDate: Date;
  private timeoutId: NodeJS.Timeout | null = null;
  private tronGridApi = "https://api.trongrid.io/v1";

  constructor(payment: IPaymentDoc, coin: ICoinDoc) {
    this.payment = payment;
    this.coin = coin;
    this.fromDate = new Date();
  }

  private async checkTRC20Transactions() {
    const transactions = await this.getTransactions();
    const result = await new Promise<{
      success: boolean;
      txHash: string;
    }>((resolve, reject) => {
      try {
        transactions.map((tx) => {
          const formattedTx = this.formatTRC20Transaction(tx);
          if (this.isValidTRC20Transaction(formattedTx)) {
            console.log(
              `[${this.payment.orderId}] Transaction found: ${formattedTx.txID}`
            );
            resolve({
              success: true,
              txHash: formattedTx.txID,
            });
          }
        });
      } catch (error) {
        reject(error);
      }
    });

    return result;
  }

  private async checkTrxTransactions() {
    const transactions = await this.getTrxTransactions();
    const result = await new Promise<{
      success: boolean;
      txHash: string;
    }>((resolve, reject) => {
      try {
        transactions.map((tx: any) => {
          const formattedTx = this.formatTRXTransaction(tx);
          if (this.isValidTrxTransaction(formattedTx)) {
            console.log(
              `[${this.payment.orderId}] Transaction found: ${formattedTx.txID}`
            );
            resolve({
              success: true,
              txHash: formattedTx.txID,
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
        `${this.tronGridApi}/accounts/${this.payment.walletAddress}/transactions/trc20?only_confirmed=true&limit=10&min_timestamp=${this.fromDate.getTime()}&contract_address=${this.coin.addresses?.get(Chain.Tron)}&only_to=true`
      );

      return res.data.data;
    } catch (error) {
      console.error("Error getting transactions:", error);
      return [];
    }
  }

  private async getTrxTransactions() {
    const res = await axios.get(
      `${this.tronGridApi}/accounts/${this.payment.walletAddress}/transactions?only_confirmed=true&only_to=true&limit=10&min_timestamp=${this.fromDate.getTime()}`
    );

    return res.data.data;
  }

  private isValidTRC20Transaction(formattedTx: Transaction): boolean {
    return formattedTx.amount >= this.payment.amount;
  }

  private isValidTrxTransaction(formattedTx: Transaction): boolean {
    return (
      formattedTx.amount >= this.payment.amount &&
      formattedTx.status === "SUCCESS"
    );
  }

  private formatTRC20Transaction(tx: any): Transaction {
    return {
      txID: tx.transaction_id,
      amount: Number(tx.value) / 10 ** this.coin.decimals,
    };
  }

  private formatTRXTransaction(tx: any): Transaction {
    return {
      status: tx.ret[0].contractRet,
      txID: tx.txID,
      amount:
        tx.raw_data.contract[0].parameter.value.amount /
        10 ** this.coin.decimals,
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
          const result = await this.checkTrxTransactions();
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
            const result = await this.checkTrxTransactions();
            if (result) {
              return resolve(result);
            }
          } catch (error) {
            return reject(error);
          }

          console.log(`[${this.payment.orderId}] Time is up`);
          resolve({ success: false, txHash: "" });
        }, this.payment.expireAt.getTime() - Date.now());

        activeTimers[getTimeoutKey(this.payment._id)] =
          this.monitoringIntervalId;
      }
    }).finally(() => {
      this.stopMonitoring();
    });
  }

  private stopMonitoring(): void {
    if (this.monitoringIntervalId) {
      clearInterval(this.monitoringIntervalId);
      this.monitoringIntervalId = null;
      delete activeTimers[getIntevalKey(this.payment._id)];
    }

    if (this.timeoutId) {
      clearTimeout(this.timeoutId);
      delete activeTimers[getTimeoutKey(this.payment._id)];
    }

    console.log(`[${this.payment.orderId}] monitoring stopped.`);
  }
}
