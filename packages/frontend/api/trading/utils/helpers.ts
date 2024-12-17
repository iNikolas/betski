import { Order } from "@/entities/trading";

import { OrderApiResponse } from "../types";

export function parseApiOrderData(data: OrderApiResponse): Order {
  return {
    id: data.orderId.toString(),
    paymentId: data._id,
    address: data.walletAddress,
    amount: data.amount,
    status: data.status,
    validUntill: data.expireAt,
    network: data.network,
    coin: data.coinId,
  };
}
