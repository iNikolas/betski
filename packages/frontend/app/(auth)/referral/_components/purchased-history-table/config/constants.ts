export const headerKeysMap = {
  user: "user",
  date: "date",
  amount: "amount",
} as const;

export const header = [
  {
    key: headerKeysMap.user,
    label: "Referred User",
  },
  {
    key: headerKeysMap.date,
    label: "Date",
  },
  {
    key: headerKeysMap.amount,
    label: "Amount Generated",
  },
];
