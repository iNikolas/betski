import { waitForConfirmationBTC } from "../utils";

async function run() {
  const txid =
    "79b86ad37d32de42b42d98c2d8594f9e19d4d3e5fdf2fdcad8b0782fee535cbd";
  await waitForConfirmationBTC(txid);
}

run();
