import { Chain } from "../constants";
import { decrypt, sendAllNativeTokensEVM } from "../utils";

async function run() {
  // const pk = decrypt(user.wallets.EVM.privateKey);
  const pk = "";
  const recepientAddress = "0xa9A8dC98DfdCA5FDdb14c258498bf7379D4F2BE2";

  const hash = await sendAllNativeTokensEVM(
    pk,
    recepientAddress,
    Chain.BinanceSmartChain
  );
}

run();
