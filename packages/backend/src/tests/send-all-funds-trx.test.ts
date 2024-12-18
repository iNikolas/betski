import {decrypt, sendAllFundsBitcoin, sendAllFundsTrx} from "../utils";

async function run() {
  const pk = decrypt(
    "U2FsdGVkX19VebvVK/im+76XUyfx6RltJTQZmBTXb+4rC3xjrQ54NvDxx8qqr1aAclM1iVNlNJeBaqGl73pFSW+XUMX3Nji9e4f0wYYIVpB9nvrP+jZcQ4tuK+cM5Ug8"
  );
  const fromAddress = "TMF4sVFx4bYCivC2ePhJWZKXFjx8KxGCBG";
  const recipientAddress = "TBprFoc3aj7MDZpENBXDZb91K5ysuAYD8J";
  console.log('pk: ', pk)
  await sendAllFundsTrx(pk, fromAddress, recipientAddress);
}

run();
