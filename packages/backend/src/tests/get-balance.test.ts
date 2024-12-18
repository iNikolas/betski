import { ethers } from "ethers";
import { Chain, EVMProviders } from "../constants";
import { decrypt } from "../utils";

async function run() {
  const pk = decrypt(
    "U2FsdGVkX1/UxZ7kdnOJyJgKD48pzWYDY+mEjhZvfgEnjUkznuHShSVdo0qF4YQQ+5D32CRNgcZeM8mOvSWk5ZsoXtsPpQcPBX4BEXs5MojGPxbn+MDQmwhCGbf8ZJI9"
  );
  const provider = EVMProviders[Chain.BinanceSmartChain];
  const senderWallet = new ethers.Wallet(pk, provider);
  const nativeBalance = await provider.getBalance(senderWallet.address);

  console.log(nativeBalance);
}

run();
