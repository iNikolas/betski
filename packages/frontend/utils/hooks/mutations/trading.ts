import {
  useAddTransactionFormValues,
  useEditViewModalStore,
} from "@/app/(auth)/admin/store";
import { useRouter } from "next/navigation";
import { usePrivy } from "@privy-io/react-auth";
import { useMutation, useQueryClient } from "@tanstack/react-query";

import {
  applyPayment,
  buyTokens,
  getWaitingOrders,
  revertPayment,
  sendSignedTx,
  updateCurrentSeedRound,
} from "@/api/trading";
import {
  extractErrorMessage,
  getAccessToken,
  showErrorMessage,
  showSuccessMessage,
} from "@/utils/helpers";
import {
  useAgreeTermsCheckedStore,
  useAmountValueStore,
  useCurrencyTypeStore,
  useReferralCodeStore,
  useShowAgreeTermsCheckboxStore,
} from "@/app/(auth)/dashboard/store";
import { routes } from "@/config/navigation";
import { updateProfile } from "@/api/profile";
import { ApplyPaymentData, RevertPaymentData } from "@/entities/trading";
import { signExistingTransaction } from "@/utils/onchain";
import { SeedRoundUpdateProperties } from "@/entities/stats";
import { BalanceDetails, UserDetails } from "@/entities/profile";
import { useActiveOrderStore } from "@/components/containers/order-modal/store";
import { addTransactionDefaulsFormValues } from "@/app/(auth)/admin/_config/constants";

import { useProfileQueryData } from "../queries";

export function useBuyTokensMutation() {
  const queryClient = useQueryClient();
  const router = useRouter();

  const { user } = usePrivy();
  const { orderCreated } = useActiveOrderStore();
  const { value: amount, valueChanged: amountChanged } = useAmountValueStore();
  const { value: isAgreeWithTerms } = useAgreeTermsCheckedStore();
  const {
    value: showAgreeCheckbox,
    userId: agreeCheckedUserId,
    valueChanged: showAgreeTermsCheckboxChanged,
  } = useShowAgreeTermsCheckboxStore();
  const { id: currency } = useCurrencyTypeStore();

  const { data } = useProfileQueryData();
  const referralCode = useReferralCodeStore((state) => state.value);

  const mutation = useMutation({
    mutationKey: ["buy-tokens"],
    mutationFn: async ({
      skipWaitingOrders,
    }: Partial<{ skipWaitingOrders: boolean }> = {}) => {
      const address = user?.wallet?.address;

      if (!address) {
        router.push(routes.login);
        throw new Error("Can't proceed without actual user wallet address");
      }

      if (
        (showAgreeCheckbox ||
          (!showAgreeCheckbox && address !== agreeCheckedUserId)) &&
        !isAgreeWithTerms
      ) {
        throw new Error("Please agree with terms and conditions");
      }

      const accessToken = getAccessToken();

      showAgreeTermsCheckboxChanged({ value: false, userId: address });

      if (referralCode && !data?.referredBy) {
        await updateProfile({ accessToken, referredBy: referralCode });
        queryClient.setQueryData(
          ["balance-details"],
          (old: BalanceDetails & UserDetails) => {
            return {
              ...old,
              referredBy: referralCode,
            };
          }
        );
      }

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
            const accessToken = getAccessToken();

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
          showErrorMessage(
            msg?.toLowerCase()?.includes("blockhash not found")
              ? "Transaction expired. Try again"
              : msg
          );
        }
      }
    },
    onError: showErrorMessage,
  });

  return mutation;
}

export function useCurrentSeedRoundMutation() {
  const queryClient = useQueryClient();

  const { viewChanged } = useEditViewModalStore();

  const mutation = useMutation({
    mutationKey: ["current-seed-mutation"],
    mutationFn: async ({
      field,
      value,
    }: {
      field: SeedRoundUpdateProperties;
      value: number;
    }) => {
      const accessToken = getAccessToken();

      const response = await updateCurrentSeedRound({
        accessToken,
        field,
        value,
      });

      return response;
    },

    onSuccess: async (seedRound) => {
      queryClient.setQueryData(["current-seed"], seedRound);
      showSuccessMessage("Updated successfully");
      viewChanged(null);
    },
    onError: showErrorMessage,
  });

  return mutation;
}

export function useApplyPaymentMutation() {
  const queryClient = useQueryClient();

  const { valuesChanged } = useAddTransactionFormValues();

  const mutation = useMutation({
    mutationKey: ["apply-payment-mutation"],
    mutationFn: async (data: ApplyPaymentData) => {
      const accessToken = getAccessToken();

      const response = await applyPayment({
        accessToken,
        ...data,
      });

      return response;
    },

    onSuccess: async () => {
      queryClient.invalidateQueries({
        queryKey: ["user-orders-by-wallet-address"],
      });
      showSuccessMessage("Transaction created successfully");
      valuesChanged(addTransactionDefaulsFormValues);
    },
    onError: showErrorMessage,
  });

  return mutation;
}

export function useRevertPaymentMutation() {
  const queryClient = useQueryClient();

  const mutation = useMutation({
    mutationKey: ["revert-payment-mutation"],
    mutationFn: async (data: RevertPaymentData) => {
      const accessToken = getAccessToken();

      await revertPayment({
        accessToken,
        ...data,
      });
    },

    onSuccess: async () => {
      queryClient.invalidateQueries({
        queryKey: ["user-orders-by-wallet-address"],
      });
      showSuccessMessage("Transaction deleted successfully");
    },
    onError: showErrorMessage,
  });

  return mutation;
}
