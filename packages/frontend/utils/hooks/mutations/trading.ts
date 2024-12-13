import { buyTokens, sendSignedTx } from "@/api/trading";
import { showErrorMessage, showSuccessMessage } from "@/utils/helpers";
import { useMutation } from "@tanstack/react-query";
import {
  useAmountValueStore,
  useCurrencyTypeStore,
} from "@/app/(auth)/dashboard/store";
import { useActiveOrderStore } from "@/components/containers/order-modal/store";

import { useBearerTokenQueryData } from "../queries";
import { signExistingTransaction } from "@/utils/onchain";

export function useBuyTokensMutation() {
  const { orderCreated } = useActiveOrderStore();
  const { value: amount, valueChanged: amountChanged } = useAmountValueStore();
  const { id: currency } = useCurrencyTypeStore();
  const { data } = useBearerTokenQueryData();

  const accessToken = data?.accessToken;
  if (!accessToken) {
    throw new Error("Can't update balance without actual access token");
  }

  const mutation = useMutation({
    mutationKey: ["buy-tokens"],
    mutationFn: async () => {
      const response = await buyTokens({
        accessToken,
        amount: Number.parseFloat(amount),
        currency,
      });

      return response;
    },

    onSuccess: async (order) => {
      amountChanged("");
      orderCreated(order);

      if (order.tx) {
        const signedTx = await signExistingTransaction(order.tx);
        if (signedTx) {
          try {
            const result = await sendSignedTx({
              accessToken,
              signedTx,
              paymentId: order.paymentId,
            });

            if (result.success) {
              showSuccessMessage(`Transaction succesfull`);
            }
          } catch (error) {
            console.error(error);
          }
        }
      }
    },
    onError: showErrorMessage,
  });

  return mutation;
}
