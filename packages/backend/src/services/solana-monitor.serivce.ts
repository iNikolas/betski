import { PublicKey, LAMPORTS_PER_SOL, SystemProgram } from "@solana/web3.js";
import bs58 from "bs58";

import { IPaymentDoc, IUserDoc } from "../models";
import { solConnection } from "../constants";

export class SolanaWebSocketMonitor {
  private payment: IPaymentDoc;
  private subscriptionId: number | null = null;
  private timeoutId: NodeJS.Timeout | null = null;
  private fromDate: Date;
  private walletPublicKey: PublicKey;
  private user: IUserDoc;

  constructor(payment: IPaymentDoc, user: IUserDoc) {
    this.payment = payment;
    this.user = user;
    this.fromDate = new Date();
    this.walletPublicKey = new PublicKey(this.payment.walletAddress);
  }

  public async startMonitoring(): Promise<{
    success: boolean;
    txHash: string;
  }> {
    console.log(
      `[${this.payment.walletAddress}] WebSocket monitoring started...`
    );

    return new Promise<{
      success: boolean;
      txHash: string;
    }>((resolve, reject) => {
      try {
        this.subscriptionId = solConnection.onAccountChange(
          this.walletPublicKey,
          async (accountInfo) => {
            console.log(
              `[${this.payment.walletAddress}] Account change detected.`
            );

            const balance = accountInfo.lamports / LAMPORTS_PER_SOL;
            if (balance >= this.payment.amount) {
              const signatures = await solConnection.getSignaturesForAddress(
                this.walletPublicKey,
                { limit: 10 }
              );
              await Promise.all(
                signatures.map(async (sigInfo) => {
                  const txDetails = await solConnection.getTransaction(
                    sigInfo.signature,
                    { commitment: "confirmed" }
                  );
                  if (
                    txDetails &&
                    this.isValidTransaction(txDetails, sigInfo)
                  ) {
                    const hash = await this.checkTransactionInstructions(
                      txDetails,
                      sigInfo
                    );
                    if (hash) {
                      resolve({
                        success: true,
                        txHash: hash,
                      });
                      this.stopMonitoring();
                    }
                  }
                })
              );
            }
          },
          {
            commitment: "confirmed",
          }
        );

        if (this.payment.expireAt) {
          this.timeoutId = setTimeout(() => {
            reject(new Error("Time is up"));
            this.stopMonitoring();
          }, this.payment.expireAt.getTime() - Date.now());
        }
      } catch (error) {
        console.error("Error during monitoring:", error);
        reject(error);
        this.stopMonitoring();
      }
    });
  }

  private isValidTransaction(txDetails: any, sigInfo: any): boolean {
    return (
      txDetails.meta?.err === null &&
      sigInfo.blockTime &&
      new Date(sigInfo.blockTime * 1000) >= this.fromDate
    );
  }

  private async checkTransactionInstructions(
    txDetails: any,
    sigInfo: any
  ): Promise<string | null> {
    const instructions = txDetails.transaction.message.instructions;
    for (const instr of instructions) {
      const programId =
        txDetails.transaction.message.accountKeys[instr.programIdIndex];
      if (programId.toBase58() === SystemProgram.programId.toBase58()) {
        const data = Buffer.from(bs58.decode(instr.data));
        if (data[0] === 2) {
          const lamports = data.readUInt32LE(4);
          const solAmount = lamports / LAMPORTS_PER_SOL;

          const senderIndex = instr.accounts[0];
          const destinationIndex = instr.accounts[1];

          const sender =
            txDetails.transaction.message.accountKeys[senderIndex].toBase58();
          const destination =
            txDetails.transaction.message.accountKeys[
              destinationIndex
            ].toBase58();

          if (this.isValidInstructions(sender, destination, solAmount)) {
            console.log(
              `Transaction confirmed with hash: ${sigInfo.signature}`
            );
            this.stopMonitoring();
            return sigInfo.signature;
          }
        }
      }
    }
    return null;
  }

  private isValidInstructions(
    sender: any,
    destination: any,
    solAmount: number
  ): boolean {
    return (
      sender.toLowerCase() === this.user.address.toLowerCase() &&
      destination.toLowerCase() === this.payment.walletAddress.toLowerCase() &&
      solAmount >= this.payment.amount
    );
  }

  private stopMonitoring(): void {
    if (this.subscriptionId) {
      solConnection.removeAccountChangeListener(this.subscriptionId);
      this.subscriptionId = null;
    }

    if (this.timeoutId) {
      clearTimeout(this.timeoutId);
    }

    console.log(
      `[${this.payment.walletAddress}] WebSocket monitoring stopped.`
    );
  }
}
