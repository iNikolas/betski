export const headerKeysMap = {
  title: "title",
  description: "description",
  validUntil: "valid-until",
  code: "code",
  bonus: "bonus",
  address: "address",
  delete: "delete",
} as const;

export const header = [
  {
    key: headerKeysMap.title,
    label: "Name",
  },
  {
    key: headerKeysMap.description,
    label: "Description",
  },
  {
    key: headerKeysMap.validUntil,
    label: "End Date",
  },
  {
    key: headerKeysMap.code,
    label: "Code",
    className: "text-center",
  },
  {
    key: headerKeysMap.bonus,
    label: "Bonus",
    className: "text-center",
  },
  {
    key: headerKeysMap.address,
    label: "Address",
    className: "text-center",
  },
  {
    key: headerKeysMap.delete,
    label: "Delete",
    className: "text-end text-primary/60",
  },
];
