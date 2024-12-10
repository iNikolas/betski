export const headerKeysMap = {
  position: "position",
  account: "account",
  stats: "stats",
} as const;

export const header = [
  {
    key: headerKeysMap.position,
    label: "",
  },
  {
    key: headerKeysMap.account,
    label: "",
  },
  {
    key: headerKeysMap.stats,
    label: "",
  },
];
