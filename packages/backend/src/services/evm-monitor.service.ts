import Moralis from "moralis";
import { MoralisSingleton } from "./moralis-singleton";
import { ICoinDoc, IPaymentDoc, PaymentStatus } from "../models";
import { Chain, envs, moralisIds } from "../constants";
import { activeTimers, getIntevalKey, getTimeoutKey } from "../utils";
import axios from "axios";

interface Transaction {
  chain: string;
  hash: string;
  address: string;
  blockNumber: number;
  transactionIndex: number;
  transactionType: "fungible" | "non-fungible";
  transactionSubtype: "incoming" | "outgoing";
  amount: string;
  timestamp: number;
  tokenAddress: string;
  counterAddress: string;
}

export class EVMMonitor {
  private fromDate: Date;
  private payment: IPaymentDoc;
  private monitoringIntervalId: NodeJS.Timeout | null = null;
  private intervalMS = 2 * 60 * 1000;
  private timeoutId: NodeJS.Timeout | null = null;
  private category: string;
  private fromBlock = 0;
  private transactionTypes: "fungible" | "native";
  private coin: ICoinDoc;
  private tatumChain: string;
  private tatumpV4ApiUrl = "https://api.tatum.io/v4/data";

  constructor(payment: IPaymentDoc, coin: ICoinDoc) {
    this.payment = payment;
    this.fromDate = new Date();
    this.category = coin.isNative ? "receive" : "token receive";
    this.transactionTypes = coin.isNative ? "native" : "fungible";
    this.coin = coin;
    this.tatumChain = payment.network === Chain.Ethereum ? "ethereum" : "bsc";

    // MoralisSingleton.getInstance();
  }

  private async checkTransactionsMoralis() {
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
        console.log(`[${this.payment.orderId}] tx received: ${tx.hash}`);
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

  private async checkTransactionsTatum() {
    const res = (await axios.get(
      `${this.tatumpV4ApiUrl}/transactions?chain=${this.tatumChain}&addresses=${this.payment.walletAddress}&transactionTypes=${this.transactionTypes}&transactionSubtype=incoming&pageSize=10&blockFrom=${this.fromBlock}`,
      {
        headers: {
          "x-api-key": envs.TATUM_API_KEY,
        },
      }
    )) as {
      data: {
        result: Transaction[];
      };
    };

    console.log(
      "Request url: ",
      `${this.tatumpV4ApiUrl}/transactions?chain=${this.tatumChain}&addresses=${this.payment.walletAddress}&transactionTypes=${this.transactionTypes}&transactionSubtype=incoming&pageSize=10&blockFrom=${this.fromBlock}`
    );

    if (res.data.result.length) {
      for (const tx of res.data.result) {
        console.log(`[${this.payment.orderId}] tx received: ${tx.hash}`);
        if (this.isValidTx(tx)) {
          return { success: true, txHash: tx.hash };
        }
      }
    }
  }

  private isValidTx(tx: Transaction) {
    return (
      Number(tx.amount) >= this.payment.amount &&
      (this.transactionTypes === "native" ||
        (this.transactionTypes === "fungible" &&
          tx.tokenAddress.toLowerCase() ===
            this.coin.addresses?.get(this.payment.network)?.toLowerCase()))
    );
  }

  public async startMonitoring(): Promise<{
    success: boolean;
    txHash: string;
  }> {
    console.log(`[${this.payment.orderId}] start monitoring...`);

    const res = await axios.get(
      `${this.tatumpV4ApiUrl}/blocks/latest?chain=${this.tatumChain}`,
      {
        headers: {
          "x-api-key": envs.TATUM_API_KEY,
        },
      }
    );
    this.fromBlock = res.data.blockNumber;

    return new Promise<{
      success: boolean;
      txHash: string;
    }>((resolve, reject) => {
      this.monitoringIntervalId = setInterval(async () => {
        try {
          const res = await this.checkTransactionsTatum();
          if (res?.success) {
            resolve(res);
          }
        } catch (error) {
          reject(error);
        }
      }, this.intervalMS);

      activeTimers[getIntevalKey(this.payment._id)] = this.monitoringIntervalId;

      if (this.payment.expireAt) {
        this.timeoutId = setTimeout(() => {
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
