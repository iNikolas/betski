import { ethers, formatUnits } from "ethers";
import * as bitcoin from "bitcoinjs-lib";
import * as bip39 from "bip39";
import { BIP32Factory } from "bip32";
import * as ecc from "tiny-secp256k1";
import { Seed, WalletServer } from "cardano-wallet-js";
import { TronWeb } from "tronweb";
import { Chain, envs, EVMProviders, solConnection } from "../constants";
import axios from "axios";
import ECPairFactory from "ecpair";
import { PublicKey, SystemProgram, Transaction } from "@solana/web3.js";
import { retry, sleep } from "./common.utils";

export async function generateEVMWallet() {
  const wallet = ethers.Wallet.createRandom();
  const mnemonic = wallet.mnemonic ? wallet.mnemonic.phrase : null;

  return {
    address: wallet.address,
    privateKey: wallet.privateKey,
    mnemonic,
  };
}

export async function generateBitcoinWallet() {
  const mnemonic = bip39.generateMnemonic();
  const seed = await bip39.mnemonicToSeed(mnemonic);
  const bip32 = BIP32Factory(ecc);
  const root = bip32.fromSeed(seed);
  const path = "m/44'/0'/0'/0/0";
  const child = root.derivePath(path);
  const { address } = bitcoin.payments.p2pkh({
    pubkey: child.publicKey,
  });

  if (!address) {
    throw new Error("[generateBitcoinWallet] address is missing");
  }

  return {
    address,
    privateKey: child.toWIF(),
    mnemonic,
  };
}

export async function generateADAWallet() {
  const adaServer = "https://cardano-mainnet.blockfrost.io/api/v0";
  const projectId = "mainnetjbMSm7usvHBPiScwLZOHFKFYJSS8yzPx";

  const walletServer = WalletServer.init(adaServer);
  const recoveryPhrase = Seed.generateRecoveryPhrase();
  const mnemonic_sentence = Seed.toMnemonicList(recoveryPhrase);
  const passphrase = "betski123456654";
  const name = "betski-wallet";

  //   const wallet = await walletServer.createOrRestoreShelleyWallet(
  //     name,
  //     mnemonic_sentence,
  //     passphrase
  //   );

  //   const address = await wallet.getAddressAt(0);

  //   const res = await axios.post(
  //     `${adaServer}/wallets`,
  //     {
  //       name,
  //       mnemonic_sentence,
  //       passphrase,
  //     },
  //     {
  //       headers: {
  //         project_id: projectId,
  //       },
  //     }
  //   );
  //   console.log("i ~ generateADAWallet ~ res.data:", res.data);

  //   return {
  //     address,
  //     mnemonic_sentence,
  //     passphrase,
  //     name,
  //   };
}

export async function generateTronWallet() {
  const tronWeb = new TronWeb({
    fullHost: "https://api.trongrid.io",
  });

  const account = tronWeb.utils.accounts.generateAccount();

  return account;
}

export async function sendAllNativeTokensEVM(
  senderPrivateKey: string,
  recipientAddress: string,
  chain: Chain.BinanceSmartChain | Chain.Ethereum,
  amount?: bigint
): Promise<string> {
  const provider = EVMProviders[chain];
  const senderWallet = new ethers.Wallet(senderPrivateKey, provider);

  const balance: bigint = await retry(
    async () => await provider.getBalance(senderWallet.address),
    "getBalance"
  );
  if (balance === 0n) {
    throw new Error("Insufficient balance to send any tokens.");
  }

  const { gasPrice } = await retry(
    async () => await provider.getFeeData(),
    "getFeeData"
  );
  if (!gasPrice) {
    throw new Error("Cannot get gasPrice");
  }
  const gasLimit = BigInt(21000);

  const fee = gasPrice * gasLimit;
  if (balance < fee) {
    throw new Error("Insufficient balance to cover gas fees.");
  }

  if (amount && amount > balance - fee) {
    throw new Error("Insufficient balance");
  }

  const amountToSend = amount ? amount : balance - fee;

  const tx = await retry(
    async () =>
      await senderWallet.sendTransaction({
        to: recipientAddress,
        value: amountToSend,
        gasPrice: gasPrice,
        gasLimit: gasLimit,
      }),
    "send native EVM token"
  );

  await retry(async () => await tx.wait(), "waiting for tx"); // TODO: add custom tx checker (there may be an RPC error or a wait freeze)
  console.log(`Transaction confirmed(sending EVM native token): ${tx.hash}`);

  return tx.hash;
}

export const ERC20_ABI = [
  "function balanceOf(address owner) view returns (uint256)",
  "function transfer(address to, uint256 amount) returns (bool)",
];

export async function sendAllERC20(
  senderPrivateKey: string,
  recipientAddress: string,
  chain: Chain.BinanceSmartChain | Chain.Ethereum,
  contractAddress: string
): Promise<string> {
  const provider = EVMProviders[chain];
  const senderWallet = new ethers.Wallet(senderPrivateKey, provider);
  const contract = new ethers.Contract(
    contractAddress,
    ERC20_ABI,
    senderWallet
  );

  const balance: bigint = await retry(
    async () => await contract.balanceOf(senderWallet.address),
    "getERC20Balance"
  );
  if (balance === 0n) {
    throw new Error("Insufficient token balance to send any tokens.");
  }

  let gasPrice: bigint;
  if (chain === Chain.BinanceSmartChain) {
    gasPrice = BigInt(1e9); // TODO: get gasPrice in BSC (RPC may return incorrect value)
  } else {
    const feeData = await retry(
      async () => await provider.getFeeData(),
      "getFeeData"
    );
    if (!feeData || !feeData.gasPrice) {
      throw new Error("Cannot get gasPrice");
    }

    gasPrice = feeData.gasPrice;
  }

  const gasLimit = BigInt(60000);
  const fee = (gasPrice * gasLimit * BigInt(115)) / BigInt(100);

  const nativeBalance: bigint = await retry(
    async () => await provider.getBalance(senderWallet.address),
    "getBalance"
  );
  if (nativeBalance < fee) {
    await sendAllNativeTokensEVM(
      envs.EMV_FEE_PAYER_PK,
      senderWallet.address,
      chain,
      fee
    );
  }

  const tx = await retry(
    async () => await contract.transfer(recipientAddress, balance),
    "transfer ERC20"
  );

  await retry(async () => await tx.wait(), "waiting for tx"); // TODO: add custom tx checker (there may be an RPC error or a wait freeze)

  console.log(`Withdrawal transaction confirmed: ${tx.hash}`);

  return tx.hash;
}

async function getUTXOs(address: string) {
  const { data } = await retry(
    async () =>
      await axios.get(`https://blockstream.info/api/address/${address}/utxo`),
    "getutxo"
  );

  return data;
}

function calculateFee(
  numInputs: number,
  numOutputs: number,
  feeRatePerByte = 10
) {
  const txSize = numInputs * 148 + numOutputs * 34 + 10;
  return txSize * feeRatePerByte;
}

export async function waitForConfirmationBTC(
  txid: string,
  retries = 30,
  delay = 2 * 60 * 1000
) {
  let attempts = 0;
  while (attempts < retries) {
    try {
      const response = await axios.get(
        `https://blockstream.info/api/tx/${txid}`
      );

      if (response.data.status && response.data.status.confirmed) {
        console.log(`Transaction ${txid} is confirmed!`);
        return;
      } else {
        console.log(`Transaction ${txid} is still unconfirmed.`);
      }
    } catch (error) {
      console.error("Error checking transaction status:", error);
    }
    attempts++;
    await new Promise((resolve) => setTimeout(resolve, delay));
  }
  throw new Error(
    `Transaction ${txid} was not confirmed within the maximum retries.`
  );
}

export async function sendAllFundsBitcoin(
  net: "testnet" | "bitcoin",
  addressFrom: string,
  privateKeyWIF: string,
  recipientAddress: string
) {
  const network = bitcoin.networks[net];

  // get UTXOs
  const utxos = await getUTXOs(addressFrom);
  if (utxos.length === 0) {
    console.log("Insufficient funds");
    return;
  }

  const ECPair = ECPairFactory(ecc);
  const keyPair = ECPair.fromWIF(privateKeyWIF, network);
  const psbt = new bitcoin.Psbt({ network });

  // get balance
  let totalAmount = 0n;
  for (const utxo of utxos) {
    // get full raw tx for not-SegWit inputs
    const rawTxResponse = await retry(
      async () =>
        await axios.get(`https://blockstream.info/api/tx/${utxo.txid}/hex`),
      "get full raw tx "
    );
    const rawTxHex = rawTxResponse.data;
    const tx = bitcoin.Transaction.fromHex(rawTxHex);

    // check outs exists
    if (!tx.outs[utxo.vout]) {
      throw new Error(
        `Output ${utxo.vout} not found in transaction ${utxo.txid}`
      );
    }

    const script = tx.outs[utxo.vout].script;

    // define, SegWit is UTXO
    const isSegWit = bitcoin.address
      .fromOutputScript(script, network)
      .includes("bc1"); // Для P2WPKH

    if (isSegWit) {
      // for SegWit use witnessUtxo
      psbt.addInput({
        hash: utxo.txid,
        index: utxo.vout,
        witnessUtxo: {
          script: script,
          value: BigInt(utxo.value),
        },
      });
    } else {
      // for common addresses use nonWitnessUtxo
      psbt.addInput({
        hash: utxo.txid,
        index: utxo.vout,
        nonWitnessUtxo: Buffer.from(rawTxHex, "hex"),
      });
    }

    totalAmount += BigInt(utxo.value);
  }

  // calculate fee
  const fee = BigInt(calculateFee(utxos.length, 1));
  const amountToSend = totalAmount - fee;
  if (amountToSend <= 0n) {
    console.log("Insufficient balance to cover fees.");
    return;
  }

  // add output
  psbt.addOutput({
    address: recipientAddress,
    value: amountToSend,
  });

  // sign inputs
  utxos.forEach((_: any, idx: number) => {
    psbt.signInput(idx, keyPair);
  });

  psbt.finalizeAllInputs();

  // create raw tx
  const rawTransaction = psbt.extractTransaction().toHex();

  // send raw tx with API
  const response = await retry(
    async () =>
      await axios.post("https://blockstream.info/api/tx", rawTransaction),
    "send raw tx"
  );
  const txid = response.data;

  await waitForConfirmationBTC(txid);

  return txid;
}

export async function sendAllFundsTrx(
  privateKey: string,
  senderAddress: string,
  recipientAddress: string
) {
  const tronWeb = new TronWeb({
    fullHost: "https://api.trongrid.io",
    privateKey,
  });

  let availableBandwidth = 0;
  try {
    const resources = await tronWeb.trx.getAccountResources(senderAddress);
    availableBandwidth = resources.freeNetLimit - resources.freeNetUsed;

    console.log(`Available Bandwidth: ${availableBandwidth}`);
  } catch (error) {
    console.error(error);
    throw new Error("Cannot get Available Bandwidth");
  }

  const balance = await retry(
    async () => await tronWeb.trx.getBalance(senderAddress),
    "getBalance"
  );

  console.log(`Sender balance: ${balance} SUN`);
  const feeLimit = availableBandwidth > 200 ? 1e6 : 2e6;
  if (balance <= feeLimit) {
    throw new Error("Insufficient funds to cover fees");
  }

  const amountToSend = balance - feeLimit;

  let transaction;
  try {
    transaction = await retry(
      async () =>
        await tronWeb.transactionBuilder.sendTrx(
          recipientAddress,
          amountToSend,
          senderAddress
        ),
      "sendTrx"
    );
  } catch (error) {
    console.error("Error creating transaction:", error);
    throw new Error("Transaction creation failed.");
  }

  let signedTransaction;
  try {
    signedTransaction = await retry(
      async () => await tronWeb.trx.sign(transaction),
      "sign trx"
    );
  } catch (error) {
    console.error("Error signing transaction:", error);
    throw new Error("Transaction signing failed.");
  }

  let result;
  try {
    result = await retry(
      async () => await tronWeb.trx.sendRawTransaction(signedTransaction),
      "sendRawTransaction"
    );
    console.log("Withdrawal transaction sent:", result.transaction.txID);
  } catch (error) {
    console.error("Error sending transaction:", error);
    throw new Error("Transaction submission failed.");
  }

  if (!result.result) {
    console.error("Transaction rejected by the network:", result);
    throw new Error(`Transaction rejected. Reason: ${result.message}`);
  }

  try {
    await checkTrxTransactionStatusWithRetry(tronWeb, result.transaction.txID);
  } catch (error) {
    console.error("Transaction confirmation failed:", error);
    throw new Error("Transaction was not confirmed in the network.");
  }

  return result.transaction.txID;
}

export async function checkTrxTransactionStatusWithRetry(
  tronWeb: TronWeb,
  txId: string,
  maxRetries = 12,
  interval = 10000
) {
  for (let attempt = 1; attempt <= maxRetries; attempt++) {
    try {
      const tx = (await tronWeb.trx.getConfirmedTransaction(txId)) as any;
      if (tx && tx.ret && tx.ret[0].contractRet === "SUCCESS") {
        console.log(`Withdrawal transaction confirmed: ${txId}`);
        return;
      }
    } catch (error) {}

    await sleep(interval);
  }

  throw new Error(`Transaction: ${txId} failed`);
}

export async function generateTransferSolTx(
  fromAddress: string,
  toAddress: string,
  solAmount: number
) {
  const fromPubkey = new PublicKey(fromAddress);
  const toPubkey = new PublicKey(toAddress);

  const transaction = new Transaction().add(
    SystemProgram.transfer({
      fromPubkey,
      toPubkey,
      lamports: Math.floor(solAmount * 1e9),
    })
  );

  const { blockhash, lastValidBlockHeight } =
    await solConnection.getLatestBlockhash();

  transaction.recentBlockhash = blockhash;
  transaction.lastValidBlockHeight = lastValidBlockHeight;
  transaction.feePayer = fromPubkey;

  const serializedTransaction = transaction.serialize({
    verifySignatures: false,
  });

  return serializedTransaction.toString("base64");
}

export async function sendSignedSolTx(signedTransaction: string) {
  const transaction = Transaction.from(
    Buffer.from(signedTransaction, "base64")
  );

  const signature = await solConnection.sendRawTransaction(
    transaction.serialize(),
    {
      skipPreflight: false,
      preflightCommitment: "confirmed",
    }
  );
  console.log({ signature });

  let lastValidBlockHeight = transaction.lastValidBlockHeight;
  if (!lastValidBlockHeight) {
    const res = await solConnection.getLatestBlockhash();
    console.log({ res });

    lastValidBlockHeight = res.lastValidBlockHeight;
  }

  if (!transaction.recentBlockhash) {
    throw new Error("Transaction: blockhash missing");
  }

  const confirmation = await solConnection.confirmTransaction(
    {
      signature,
      blockhash: transaction.recentBlockhash,
      lastValidBlockHeight,
    },
    "confirmed"
  );
  console.log(`transactione confirmed`);

  if (confirmation.value.err) {
    throw new Error(
      `Transaction failed: ${JSON.stringify(confirmation.value.err)}`
    );
  }

  return signature;
}
