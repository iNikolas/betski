import React from "react";

import { useActiveOrderStore } from "../../../store";

export function useRemainedTime() {
  const [remainedSec, setRemainedSec] = React.useState(0);

  const { order } = useActiveOrderStore();

  React.useEffect(() => {
    let timer: NodeJS.Timeout;

    if (order) {
      timer = setInterval(() => {
        const remainedMs = new Date(order.validUntill).getTime() - Date.now();
        setRemainedSec(remainedMs > 0 ? Math.floor(remainedMs / 1000) : 0);
      }, 1000);
    }

    return () => {
      if (timer) {
        clearInterval(timer);
      }
    };
  }, [order]);

  return remainedSec;
}
