import { Order } from "@/entities/trading";
import { transformToSentenceCase } from "@/utils/helpers";

import { OrderApiResponse } from "../types";

export function parseApiOrderData(data: OrderApiResponse): Order {
  return {
    id: data.orderId.toString(),
    paymentId: data._id,
    address: data.walletAddress,
    amount: data.amount,
    status: transformToSentenceCase(data.status),
    validUntill: data.expireAt,
  };
}
