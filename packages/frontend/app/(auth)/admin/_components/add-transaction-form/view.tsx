"use client";

import React from "react";

import { Input } from "@/components/ui/input";
import { cn, isValidNumericInput } from "@/utils/helpers";
import { CheckboxInput } from "@/components/ui/checkbox-input";
import { useApplyPaymentMutation } from "@/utils/hooks/mutations";

import {
  useAddTransactionFormValues,
  usePaymentMethodStore,
} from "../../store";
import { PaymentMethodSelect } from "./components/payment-method-select";

export function AddTransactionForm({
  className,
  ...props
}: React.FormHTMLAttributes<HTMLFormElement>) {
  const { mutate, isPending } = useApplyPaymentMutation();

  const { values, valuesChanged } = useAddTransactionFormValues();

  const { value: currency } = usePaymentMethodStore();

  return (
    <form
      onSubmit={(e) => {
        e.preventDefault();

        if (isPending) {
          return;
        }

        mutate({
          currency,
          wallet: values.wallet,
          transactionHash: values.transactionHash,
          tokenPriceUsd: Number.parseFloat(values.tokenPriceUsd),
          handlePaymentResult: values.handlePaymentResult,
          handleReferralReward: values.applyReferralReward,
          amount: Number.parseFloat(values.amount),
        });
      }}
      className={cn(
        "flex flex-col gap-3.5 [&_input]:placeholder:text-secondary-content/30 [&>.input]:mb-0",
        className
      )}
      {...props}
    >
      <PaymentMethodSelect />
      <Input
        value={values.wallet}
        onChange={(e) => valuesChanged({ wallet: e.target.value })}
        placeholder="Wallet Address"
      />
      <Input
        value={values.transactionHash}
        onChange={(e) => valuesChanged({ transactionHash: e.target.value })}
        placeholder="Transaction Hash"
      />
      <Input
        value={values.tokenPriceUsd}
        onChange={(e) =>
          isValidNumericInput(e.target.value) &&
          valuesChanged({ tokenPriceUsd: e.target.value })
        }
        placeholder="Betski token price"
      />
      <Input
        value={values.amount}
        onChange={(e) =>
          isValidNumericInput(e.target.value) &&
          valuesChanged({ amount: e.target.value })
        }
        placeholder="Amount Invested"
      >
        $
      </Input>
      <div className="mt-2 mb-3 flex flex-wrap gap-y-1 gap-x-5 [&>*]:max-w-max [&>*]:text-nowrap">
        <CheckboxInput
          checked={values.handlePaymentResult}
          onChange={(e) =>
            valuesChanged({ handlePaymentResult: e.target.checked })
          }
        >
          Include in general statistics
        </CheckboxInput>
        <CheckboxInput
          checked={values.applyReferralReward}
          onChange={(e) =>
            valuesChanged({ applyReferralReward: e.target.checked })
          }
        >
          Calculate referral reward
        </CheckboxInput>
      </div>
      <button type="submit" className="btn btn-accent min-h-11">
        {isPending ? (
          <span className="flex items-center gap-2">
            Saving... <span className="loading loading-spinner loading-sm" />
          </span>
        ) : (
          "Save"
        )}
      </button>
    </form>
  );
}
