export const headerKeysMap = {
  address: "address",
  date: "date",
  transactionHash: "tx-hash",
  referrals: "referrals",
  amount: "amount",
  destinationAddress: "destination-address",
} as const;

export const header = [
  {
    key: headerKeysMap.address,
    label: "Wallet Address",
  },
  {
    key: headerKeysMap.date,
    label: "Date",
  },
  {
    key: headerKeysMap.transactionHash,
    label: "Transaction Hash",
  },
  {
    key: headerKeysMap.referrals,
    label: "Referrals",
    className: "text-center",
  },
  {
    key: headerKeysMap.amount,
    label: "Amount Invested",
    className: "text-end",
  },
  {
    key: headerKeysMap.destinationAddress,
    label: "Destination Wallet Address",
    className: "text-end text-primary/60",
  },
];
