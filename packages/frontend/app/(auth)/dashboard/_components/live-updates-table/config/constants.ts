export const headerKeysMap = {
  account: "account",
  amount: "amount",
  bonus: "betskiBonus",
  leaderboard: "class",
  recent: "recent",
} as const;

export const header = [
  {
    key: headerKeysMap.account,
    label: "Account",
  },
  {
    key: headerKeysMap.amount,
    label: "Amount Raised",
  },
  {
    key: headerKeysMap.bonus,
    label: "Betski bonus",
  },
  {
    key: headerKeysMap.leaderboard,
    label: "Leaderboard",
  },
  {
    key: headerKeysMap.recent,
    label: "Recent Purchases",
  },
];
