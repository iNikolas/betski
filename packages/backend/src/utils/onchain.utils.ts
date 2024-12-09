import { ethers } from "ethers";
import * as bitcoin from "bitcoinjs-lib";
import * as bip39 from "bip39";
import { BIP32Factory } from "bip32";
import * as ecc from "tiny-secp256k1";
import { Seed, WalletServer } from "cardano-wallet-js";
import { TronWeb } from "tronweb";
import { Chain, EVMProviders } from "../constants";
import axios from "axios";
import ECPairFactory from "ecpair";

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
  chain: Chain.BinanceSmartChain | Chain.Ethereum
): Promise<string> {
  const provider = EVMProviders[chain];
  const senderWallet = new ethers.Wallet(senderPrivateKey, provider);

  const balance = await provider.getBalance(senderWallet.address);
  if (balance === 0n) {
    throw new Error("Insufficient balance to send any tokens.");
  }

  const { gasPrice } = await provider.getFeeData();
  if (!gasPrice) {
    throw new Error("Cannot get gasPrice");
  }
  const gasLimit = BigInt(21000);

  const fee = gasPrice * gasLimit;
  if (balance < fee) {
    throw new Error("Insufficient balance to cover gas fees.");
  }

  const amountToSend = balance - fee;

  const tx = await senderWallet.sendTransaction({
    to: recipientAddress,
    value: amountToSend,
    gasPrice: gasPrice,
    gasLimit: gasLimit,
  });

  await tx.wait();
  console.log(`Transaction confirmed: ${tx.hash}`);

  return tx.hash;
}

async function getUTXOs(address: string) {
  const { data } = await axios.get(
    `https://blockstream.info/api/address/${address}/utxo`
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

export async function sendAllFundsBitcoin(
  net: "testnet" | "bitcoin",
  address: string,
  privateKeyWIF: string,
  recipientAddress: string
) {
  const network = bitcoin.networks[net];

  const utxos = await getUTXOs(address);
  if (utxos.length === 0) {
    console.log("Insufficient funds");
    return;
  }

  const ECPair = ECPairFactory(ecc);
  const keyPair = ECPair.fromWIF(privateKeyWIF, bitcoin.networks.bitcoin);
  const psbt = new bitcoin.Psbt({ network });

  let totalAmount = 0;
  utxos.forEach((utxo: any) => {
    psbt.addInput({
      hash: utxo.txid,
      index: utxo.vout,
      witnessUtxo: {
        script: Buffer.from(utxo.script, "hex"),
        value: utxo.value,
      },
    });
    totalAmount += utxo.value;
  });

  const fee = calculateFee(utxos.length, 1);
  const amountToSend = totalAmount - fee;
  if (amountToSend <= 0) {
    console.log("Insufficient balance to cover fees.");
    return;
  }

  psbt.addOutput({
    address: recipientAddress,
    value: BigInt(amountToSend),
  });

  utxos.forEach((_: any, idx: any) => {
    psbt.signInput(idx, keyPair);
  });

  psbt.finalizeAllInputs();

  const rawTransaction = psbt.extractTransaction().toHex();
  console.log("rawTransaction:", rawTransaction);

  // await axios.post('https://blockstream.info/api/tx', rawTransaction);
}
