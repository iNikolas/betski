export const headerKeysMap = {
  date: "date",
  amount: "amount",
  tokens: "tokens",
} as const;

export const header = [
  {
    key: headerKeysMap.date,
    label: "Date & Time",
  },
  {
    key: headerKeysMap.amount,
    label: "Amount",
  },
  {
    key: headerKeysMap.tokens,
    label: "Token amount",
  },
];
