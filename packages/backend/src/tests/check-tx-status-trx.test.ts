import { tronWeb } from "../constants";
import { checkTrxTransactionStatusWithRetry } from "../utils";

async function run() {
  const txId =
    "356183130de69291676645947290313a973f0b7fdc920a708ec16956cca4ff3c";

  await checkTrxTransactionStatusWithRetry(tronWeb, txId);
}

run();
