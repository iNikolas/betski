import { PublicKey, LAMPORTS_PER_SOL, SystemProgram } from "@solana/web3.js";
import bs58 from "bs58";

import { IPaymentDoc } from "../models";
import { solConnection } from "../constants";

export class SolanaWebSocketMonitor {
  private payment: IPaymentDoc;
  private subscriptionId: number | null = null;
  private timeoutId: NodeJS.Timeout | null = null;
  private fromDate: Date;

  constructor(payment: IPaymentDoc) {
    this.payment = payment;
    this.fromDate = new Date();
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
        const walletPublicKey = new PublicKey(this.payment.walletAddress);

        this.subscriptionId = solConnection.onAccountChange(
          walletPublicKey,
          async (accountInfo) => {
            console.log(
              `[${this.payment.walletAddress}] Account change detected.`
            );

            const balance = accountInfo.lamports / LAMPORTS_PER_SOL;
            if (balance >= this.payment.amount) {
              const signatures = await solConnection.getSignaturesForAddress(
                walletPublicKey,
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
                    txDetails.meta?.err === null &&
                    sigInfo.blockTime &&
                    new Date(sigInfo.blockTime * 1000) >= this.fromDate
                  ) {
                    const instructions =
                      txDetails.transaction.message.instructions;
                    instructions.forEach((instr) => {
                      const programId =
                        txDetails.transaction.message.accountKeys[
                          instr.programIdIndex
                        ];

                      if (
                        programId.toBase58() ===
                        SystemProgram.programId.toBase58()
                      ) {
                        const data = Buffer.from(bs58.decode(instr.data));
                        if (data[0] === 2) {
                          const lamports = data.readUInt32LE(4);
                          const solAmount = lamports / LAMPORTS_PER_SOL;
                          const destinationIndex = instr.accounts[1];
                          const destination =
                            txDetails.transaction.message.accountKeys[
                              destinationIndex
                            ].toBase58();

                          if (
                            destination.toLowerCase() ===
                              this.payment.walletAddress.toLowerCase() &&
                            solAmount === this.payment.amount
                          ) {
                            console.log(
                              `Transaction confirmed with hash: ${sigInfo.signature}`
                            );
                            resolve({
                              success: true,
                              txHash: sigInfo.signature,
                            });
                            this.stopMonitoring();
                          }
                        }
                      }
                    });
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
            reject({ success: false, txHash: "" });
            this.stopMonitoring();
          }, this.payment.expireAt.getTime() - Date.now());
        }
      } catch (error) {
        console.error("Error during monitoring:", error);
        reject({ success: false, txHash: "" });
        this.stopMonitoring();
      }
    });
  }

  private stopMonitoring(): void {
    if (this.subscriptionId !== null) {
      solConnection.removeAccountChangeListener(this.subscriptionId);
      this.subscriptionId = null;
      if (this.timeoutId) {
        clearTimeout(this.timeoutId);
      }
    }

    console.log(
      `[${this.payment.walletAddress}] WebSocket monitoring stopped.`
    );
  }
}
