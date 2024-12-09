import { buyTokens } from "@/api/trading";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import {
  useAmountValueStore,
  useCurrencyTypeStore,
} from "@/app/(auth)/dashboard/store";

import { useBearerTokenQueryData } from "../queries";
import { BalanceDetails } from "@/entities/profile";

export function useBuyTokensMutation() {
  const queryClient = useQueryClient();
  const { value: amount, valueChanged: amountChanged } = useAmountValueStore();
  const { type: currency } = useCurrencyTypeStore();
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

    onSuccess: (result) => {
      amountChanged("");

      queryClient.setQueryData(
        ["balance-details"],
        (oldData?: BalanceDetails) => {
          return {
            ...oldData,
            ...result,
          };
        }
      );
    },
  });

  return mutation;
}
