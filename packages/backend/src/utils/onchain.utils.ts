import { ethers } from "ethers";
import * as bitcoin from "bitcoinjs-lib";
import * as bip39 from "bip39";
import { BIP32Factory } from "bip32";
import * as ecc from "tiny-secp256k1";
import { Seed, WalletServer } from "cardano-wallet-js";
import axios from "axios";
import { TronWeb } from "tronweb";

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
