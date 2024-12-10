import { buyTokens } from "@/api/trading";
import { useMutation } from "@tanstack/react-query";
import {
  useAmountValueStore,
  useCurrencyTypeStore,
} from "@/app/(auth)/dashboard/store";

import { useProfileQueryData, useBearerTokenQueryData } from "../queries";
import { showErrorMessage } from "@/utils/helpers";

export function useBuyTokensMutation() {
  const { refetch } = useProfileQueryData();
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

    onSuccess: () => {
      amountChanged("");
      refetch();
    },
    onError: showErrorMessage,
  });

  return mutation;
}
