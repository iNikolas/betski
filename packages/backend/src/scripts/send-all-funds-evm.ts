import { Chain } from "../constants";
import { decrypt, sendAllNativeTokensEVM } from "../utils";

async function run() {
  const pk = decrypt(
    ""
  );
  // const pk = "";
  const recepientAddress = "0xBE9A74fb2aee62AbE81cE68Ddb75f781c1637C0A";

  console.log({
    pk,
    recepientAddress,
  });

  const hash = await sendAllNativeTokensEVM(
    pk,
    recepientAddress,
    Chain.Ethereum
  );
}

run();
