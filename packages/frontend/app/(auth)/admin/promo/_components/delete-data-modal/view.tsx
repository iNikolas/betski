"use client";

import React from "react";

import { cn } from "@/utils/helpers";
import { Modal } from "@/components/ui/modal";
import { useDeletePromoMutation } from "@/utils/hooks/mutations/promo";

import { useSelectedIdStore } from "../../store";

export function DeleteDataModal({
  className,
  ...props
}: React.DialogHTMLAttributes<HTMLDialogElement>) {
  const { id, idChanged } = useSelectedIdStore();

  const { mutate, isPending } = useDeletePromoMutation();

  return (
    <Modal
      show={!!id}
      titleComponent={
        <h5 className="text-secondary-content text-[15px]">Are you sure?</h5>
      }
      onCloseHandler={() => {
        idChanged("");
      }}
      className={cn("", className)}
      {...props}
    >
      <button
        disabled={isPending}
        onClick={() => mutate(id)}
        className="btn btn-error min-h-[44px] w-full border-0 disabled:bg-secondary-content/30 text-primary disabled:text-primary-content"
        type="button"
      >
        {isPending ? <span className="loading loading-spinner" /> : "Confirm"}
      </button>
    </Modal>
  );
}
