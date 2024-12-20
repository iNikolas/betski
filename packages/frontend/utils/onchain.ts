import { Transaction } from "@solana/web3.js";

import { showErrorMessage } from "./helpers";

export async function signExistingTransaction(tx: string) {
  if (!window.solana || !window.solana.isPhantom) {
    showErrorMessage("Phantom Wallet not found!");
    return;
  }

  if (!window.solana.isConnected) {
    await window.solana.connect();
  }

  const transaction = Transaction.from(Buffer.from(tx, "base64"));
  const publicKey = window.solana.publicKey;

  if (
    !publicKey ||
    publicKey.toBase58() !==
      transaction.instructions[0].keys[0].pubkey.toBase58()
  ) {
    throw new Error("Incorrect wallet account");
  }

  const signedTransaction = await window.solana.signTransaction(transaction);
  const serializedTransaction = signedTransaction.serialize();

  return serializedTransaction.toString("base64");
}
