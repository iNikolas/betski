import { Transaction } from "@solana/web3.js";

export async function signExistingTransaction(tx: string) {
  if (!window.solana || !window.solana.isPhantom) {
    console.error("Phantom Wallet not found!");
    return;
  }

  try {
    if (!window.solana.isConnected) {
      await window.solana.connect();
    }

    const transaction = Transaction.from(Buffer.from(tx, "base64"));

    const signedTransaction = await window.solana.signTransaction(transaction);
    const serializedTransaction = signedTransaction.serialize();

    return serializedTransaction.toString("base64");
  } catch (err) {
    console.error("Transaction signing failed:", err);
  }
}
