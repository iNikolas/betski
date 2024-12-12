import { buyTokens } from "@/api/trading";
import { showErrorMessage } from "@/utils/helpers";
import { useMutation } from "@tanstack/react-query";
import {
  useAmountValueStore,
  useCurrencyTypeStore,
} from "@/app/(auth)/dashboard/store";
import { useActiveOrderStore } from "@/components/containers/order-modal/store";

import { useBearerTokenQueryData } from "../queries";

export function useBuyTokensMutation() {
  const { orderCreated } = useActiveOrderStore();
  const { value: amount, valueChanged: amountChanged } = useAmountValueStore();
  const { id: currency } = useCurrencyTypeStore();
  const { data } = useBearerTokenQueryData();

  const mutation = useMutation({
    mutationKey: ["buy-tokens"],
    mutationFn: async () => {
      const accessToken = data?.accessToken;

      if (!accessToken) {
        throw new Error("Can't update balance without actual access token");
      }

      const response = await buyTokens({
        accessToken,
        amount: Number.parseFloat(amount),
        currency,
      });

      return response;
    },

    onSuccess: (order) => {
      amountChanged("");
      orderCreated(order);
    },
    onError: showErrorMessage,
  });

  return mutation;
}
