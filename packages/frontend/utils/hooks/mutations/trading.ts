import { buyTokens } from "@/api/trading";
import { getApiAccessToken } from "@/api/auth";
import { usePrivy } from "@privy-io/react-auth";
import { showErrorMessage } from "@/utils/helpers";
import { useMutation } from "@tanstack/react-query";
import {
  useAmountValueStore,
  useCurrencyTypeStore,
} from "@/app/(auth)/dashboard/store";
import { useActiveOrderStore } from "@/components/containers/order-modal/store";

export function useBuyTokensMutation() {
  const { user, getAccessToken } = usePrivy();
  const { orderCreated } = useActiveOrderStore();
  const { value: amount, valueChanged: amountChanged } = useAmountValueStore();
  const { id: currency } = useCurrencyTypeStore();

  const mutation = useMutation({
    mutationKey: ["buy-tokens"],
    mutationFn: async () => {
      const address = user?.wallet?.address;
      const signature = await getAccessToken();

      if (!address || !signature) {
        throw new Error("Can't update balance without actual access token");
      }

      const accessToken = await getApiAccessToken({ address, signature });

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
