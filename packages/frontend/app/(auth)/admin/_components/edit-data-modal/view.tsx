"use client";

import React from "react";

import { cn } from "@/utils/helpers";
import { Input } from "@/components/ui/input";
import { Modal } from "@/components/ui/modal";
import { useCurrentSeedRoundMutation } from "@/utils/hooks/mutations";

import { viewDetails } from "./config/data";
import { useEditViewModalStore } from "../../store";

export function EditDataModal({
  className,
  ...props
}: React.DialogHTMLAttributes<HTMLDialogElement>) {
  const [value, setValue] = React.useState("");

  const { view, viewChanged } = useEditViewModalStore();
  const { mutate, isPending } = useCurrentSeedRoundMutation();

  const data = view ? viewDetails[view] : null;

  React.useEffect(() => {
    if (!view) {
      setValue("");
    }
  }, [view]);

  return (
    <Modal
      show={!!view}
      titleComponent={
        <h5 className="text-secondary-content text-[15px]">Edit</h5>
      }
      onCloseHandler={() => {
        viewChanged(null);
      }}
      className={cn("", className)}
      {...props}
    >
      <form
        onSubmit={(e) => {
          e.preventDefault();
          if (!view) {
            return;
          }

          mutate({ value: Number.parseFloat(value), field: view });
        }}
      >
        <label className="text-[14px] leading-[1.25]">
          <p className="mb-2 text-start text-base-525/80">{data?.title}</p>
          <Input
            value={value}
            onChange={(e) => {
              const input = e.target.value;
              if (/^\d*\.?\d*$/.test(input)) {
                setValue(input);
              }
            }}
            className="placeholder:text-secondary-content/30 mb-6"
            placeholder="Enter amount"
          />
        </label>
        <button
          disabled={
            !value || Number.isNaN(Number.parseFloat(value)) || isPending
          }
          className="btn btn-primary min-h-[44px] w-full border-0 disabled:bg-secondary-content/30 disabled:text-primary-content"
          type="submit"
        >
          {isPending ? <span className="loading loading-spinner" /> : "Confirm"}
        </button>
      </form>
    </Modal>
  );
}
