if (process.env.NEXT_PUBLIC_API_URL == null) {
  throw new Error("API URL is required to run the app");
}

export const apiUrl = process.env.NEXT_PUBLIC_API_URL;

export const apiPaymentStatuses = {
  pending: "Pending",
  processing: "Processing",
  completed: "Completed",
  failed: "Failed",
  cancelled: "Cancelled",
  expired: "Expired",
  refunded: "Refunded",
  awaitingConfirmation: "AwaitingConfirmation",
} as const;
