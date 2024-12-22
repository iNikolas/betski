import { toast } from "react-toastify";
import { usePrivy } from "@privy-io/react-auth";
import { useMutation } from "@tanstack/react-query";

import {
  extractErrorMessage,
  showErrorMessage,
  showSuccessMessage,
} from "@/utils/helpers";
import {
  useAgreeTermsCheckedStore,
  useAmountValueStore,
  useCurrencyTypeStore,
  useShowAgreeTermsCheckboxStore,
} from "@/app/(auth)/dashboard/store";
import { getApiAccessToken } from "@/api/auth";
import { signExistingTransaction } from "@/utils/onchain";
import { buyTokens, getWaitingOrders, sendSignedTx } from "@/api/trading";
import { useActiveOrderStore } from "@/components/containers/order-modal/store";

export function useBuyTokensMutation() {
  const { user, getAccessToken } = usePrivy();
  const { orderCreated } = useActiveOrderStore();
  const { value: amount, valueChanged: amountChanged } = useAmountValueStore();
  const { value: isAgreeWithTerms } = useAgreeTermsCheckedStore();
  const {
    value: showAgreeCheckbox,
    userId: agreeCheckedUserId,
    valueChanged: showAgreeTermsCheckboxChanged,
  } = useShowAgreeTermsCheckboxStore();
  const { id: currency } = useCurrencyTypeStore();

  const mutation = useMutation({
    mutationKey: ["buy-tokens"],
    mutationFn: async ({
      skipWaitingOrders,
    }: Partial<{ skipWaitingOrders: boolean }> = {}) => {
      const address = user?.wallet?.address;
      const signature = await getAccessToken();

      if (!address || !signature) {
        throw new Error("Can't proceed without actual access token");
      }

      if (
        (showAgreeCheckbox ||
          (!showAgreeCheckbox && address !== agreeCheckedUserId)) &&
        !isAgreeWithTerms
      ) {
        throw new Error("Please agree with terms and conditions");
      }

      const accessToken = await getApiAccessToken({ address, signature });

      showAgreeTermsCheckboxChanged({ value: false, userId: address });

      try {
        if (!skipWaitingOrders) {
          const waitingOrder = await getWaitingOrders({ accessToken });

          return waitingOrder;
        }
      } catch {}

      const response = await buyTokens({
        accessToken,
        amount: Number.parseFloat(amount),
        currency,
      });

      return response;
    },

    onSuccess: async (order) => {
      if (order.qrCode) {
        amountChanged("");
      }

      orderCreated(order);

      if (order.tx) {
        try {
          const signedTx = await signExistingTransaction(order.tx);
          if (signedTx) {
            const address = user?.wallet?.address;
            const signature = await getAccessToken();

            if (!address || !signature) {
              throw new Error(
                "Can't update balance without actual access token"
              );
            }

            const accessToken = await getApiAccessToken({ address, signature });

            const result = await sendSignedTx({
              accessToken,
              signedTx,
              paymentId: order.paymentId,
            });

            if (result.success) {
              showSuccessMessage(`Transaction successful`);
            }
          }
        } catch (error) {
          const msg = extractErrorMessage(error);

          if (msg?.toLowerCase()?.includes("blockhash not found")) {
            toast.error("Transaction expired. Try again");
          } else {
            showErrorMessage(error);
          }
        }
      }
    },
    onError: showErrorMessage,
  });

  return mutation;
}
