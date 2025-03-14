"use client";

import React from "react";

import { cn } from "@/utils/helpers";
import { Modal } from "@/components/ui/modal";
import { CheckboxInput } from "@/components/ui/checkbox-input";
import { useRevertPaymentMutation } from "@/utils/hooks/mutations";

import {
  useRevertTransactionFormValues,
  useSelectedTransactionHashStore,
} from "../../store";
import { useCloseModal } from "./utils/hooks";

export function DeleteDataModal({
  className,
  ...props
}: React.DialogHTMLAttributes<HTMLDialogElement>) {
  const { value, valueChanged } = useSelectedTransactionHashStore();

  const { values, valuesChanged } = useRevertTransactionFormValues();

  const { mutate, isPending, isSuccess } = useRevertPaymentMutation();

  useCloseModal(isSuccess);

  return (
    <Modal
      show={!!value}
      titleComponent={
        <h5 className="text-secondary-content text-[15px]">Are you sure?</h5>
      }
      onCloseHandler={() => {
        valueChanged("");
      }}
      className={cn("", className)}
      {...props}
    >
      <div className="mb-6 flex flex-wrap gap-y-1 gap-x-5 [&>*]:max-w-max [&>*]:text-nowrap">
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
          Recalculate referral reward
        </CheckboxInput>
      </div>
      <button
        disabled={isPending}
        onClick={() =>
          mutate({
            transactionHash: value,
            handlePaymentResult: values.handlePaymentResult,
            handleReferralReward: values.applyReferralReward,
          })
        }
        className="btn btn-error min-h-[44px] w-full border-0 disabled:bg-secondary-content/30 text-primary disabled:text-primary-content"
        type="button"
      >
        {isPending ? <span className="loading loading-spinner" /> : "Confirm"}
      </button>
    </Modal>
  );
}
