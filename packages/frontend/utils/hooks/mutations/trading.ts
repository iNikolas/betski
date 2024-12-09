import { buyTokens } from "@/api/trading";
import { usePrivy } from "@privy-io/react-auth";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import {
  useAmountValueStore,
  useCurrencyTypeStore,
} from "@/app/(auth)/dashboard/store";

import { useBearerTokenQueryData } from "../queries";
import { BalanceDetails } from "@/entities/profile";

export function useBuyTokensMutation() {
  const queryClient = useQueryClient();
  const { user } = usePrivy();
  const { value: amount, valueChanged: amountChanged } = useAmountValueStore();
  const { type: currency } = useCurrencyTypeStore();
  const { data } = useBearerTokenQueryData();

  const mutation = useMutation({
    mutationKey: ["buy-tokens"],
    mutationFn: async () => {
      const wallet = user?.wallet?.address;
      const accessToken = data?.accessToken;

      if (!wallet || !accessToken) {
        throw new Error(
          "Can't update balance without actual wallet and access token"
        );
      }

      const response = await buyTokens({
        wallet,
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
