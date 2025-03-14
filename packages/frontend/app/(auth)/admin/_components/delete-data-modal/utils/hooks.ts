import React from "react";

import { useSelectedTransactionHashStore } from "../../../store";

export function useCloseModal(isSuccess: boolean) {
  const { valueChanged } = useSelectedTransactionHashStore();

  React.useEffect(() => {
    if (isSuccess) {
      valueChanged("");
    }
  }, [isSuccess, valueChanged]);
}
