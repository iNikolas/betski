import React from "react";

import { useQueryClient } from "@tanstack/react-query";
import { apiPaymentStatuses } from "@/api/config/constants";
import { useOrderDetailsQueryData } from "@/utils/hooks/queries";

import { showErrorMessage } from "@/utils/helpers";

import { useActiveOrderStore } from "../store";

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

  const isOldOrder = !!order && !order.qrCode;

  const isCompletedOrder =
    !!order && order.status === apiPaymentStatuses.completed;

  const isFailedOrder =
    !!order &&
    (order.status === apiPaymentStatuses.failed ||
      order.status === apiPaymentStatuses.cancelled ||
      order.status === apiPaymentStatuses.expired);

  const isPendingOrder =
    !!order &&
    (order.status === apiPaymentStatuses.pending ||
      order.status === apiPaymentStatuses.awaitingConfirmation ||
      order.status === apiPaymentStatuses.processing);

  return {
    isOldOrder,
    isCompletedOrder,
    isFailedOrder,
    isPendingOrder,
  };
}

export function useCompletedOrderEffect() {
  const queryClient = useQueryClient();
  const { isCompletedOrder } = useOrderStatuses();

  React.useEffect(() => {
    if (isCompletedOrder) {
      queryClient.refetchQueries({
        queryKey: [
          "leaderboard",
          "balance-details",
          "purchase-history",
          "current-seed",
          "recent-transactions",
        ],
      });
    }
  }, [isCompletedOrder, queryClient]);
}
