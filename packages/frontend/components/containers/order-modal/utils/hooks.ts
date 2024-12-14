import React from "react";

import { apiPaymentStatuses } from "@/api/config/constants";
import { useOrderDetailsQueryData } from "@/utils/hooks/queries";

import { useActiveOrderStore } from "../store";
import { showErrorMessage } from "@/utils/helpers";

export function useUpdateOrderDetails() {
  const { data, error } = useOrderDetailsQueryData();
  const { order, orderCreated } = useActiveOrderStore();

  const orderRef = React.useRef(order);

  React.useEffect(() => {
    if (
      data &&
      orderRef.current &&
      data.paymentId === orderRef.current.paymentId
    ) {
      orderCreated({ ...orderRef.current, ...data });
    }
  }, [data, orderCreated]);

  React.useEffect(() => {
    if (error) {
      showErrorMessage(error);
    }
  }, [error]);

  React.useLayoutEffect(() => {
    orderRef.current = order;
  }, [order]);
}

export function useOrderStatuses() {
  const { order } = useActiveOrderStore();

  const orderStatusId = order?.status.toLocaleLowerCase().split(" ")[0];
  const apiStatusCompletedId = apiPaymentStatuses.completed
    .toLocaleLowerCase()
    .split(" ")[0];
  const apiStatusFailedId = apiPaymentStatuses.failed
    .toLocaleLowerCase()
    .split(" ")[0];
  const apiStatusCancelledId = apiPaymentStatuses.cancelled
    .toLocaleLowerCase()
    .split(" ")[0];
  const apiStatusExpiredId = apiPaymentStatuses.expired
    .toLocaleLowerCase()
    .split(" ")[0];

  const isOldOrder = !!order && !order.qrCode;

  const isCompletedOrder = orderStatusId === apiStatusCompletedId;

  const isFailedOrder =
    orderStatusId === apiStatusFailedId ||
    orderStatusId === apiStatusCancelledId ||
    orderStatusId === apiStatusExpiredId;

  return {
    isOldOrder,
    isCompletedOrder,
    isFailedOrder,
  };
}
