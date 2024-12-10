import { decrypt, sendAllFundsBitcoin } from "../utils";

async function run() {
  const pk = decrypt(
    "U2FsdGVkX18IG++TCh9brwqwO+zZy3fhM5qf8oP0mY6FhgRm54ur4j8Aqai6p4/gVLsp3UKhID1U="
  );
  const fromAddress = "1Hv2xa6c4tqQUNiCrYngxrmSzKYWSvnw2x";
  const recipientAddress = "bc1qnm0nmudhzv6hx79nukduw6uvucx2tpx5gvza6a";

  await sendAllFundsBitcoin("bitcoin", fromAddress, pk, recipientAddress);
}

run();
