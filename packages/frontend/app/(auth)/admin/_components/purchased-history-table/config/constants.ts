export const headerKeysMap = {
  address: "address",
  date: "date",
  transactionHash: "tx-hash",
  referrals: "referrals",
  amount: "amount",
  bonus: "bonus",
  destinationAddress: "destination-address",
  delete: "delete",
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
    key: headerKeysMap.bonus,
    label: "Bonus",
    className: "text-end",
  },
  {
    key: headerKeysMap.destinationAddress,
    label: "Destination Wallet Address",
    className: "text-end",
  },
  {
    key: headerKeysMap.delete,
    label: "Delete",
    className: "text-end text-primary/60",
  },
];
