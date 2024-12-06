import {
  generateADAWallet,
  generateBitcoinWallet,
  generateEVMWallet,
  generateTronWallet,
} from "../utils";

async function run() {
  const evmWallet = await generateEVMWallet();
  console.log("i ~ run ~ evmWallet:", evmWallet);

  const btcWallet = await generateBitcoinWallet();
  console.log("i ~ run ~ btcWallet:", btcWallet);

  // const adaWallet = await generateADAWallet();
  //   console.log("i ~ run ~ adaWallet:", adaWallet);

  const tronWallet = generateTronWallet();
  console.log("i ~ run ~ tronWallet:", tronWallet);
}

run();
