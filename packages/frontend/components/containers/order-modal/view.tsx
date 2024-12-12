"use client";

import React from "react";

import { cn } from "@/utils/helpers";
import { Modal } from "@/components/ui/modal";
import { useActiveOrderStore } from "./store";
import { BlurCard } from "@/components/ui/blur-card";

import InfoIcon from "@/assets/icons/info.svg";

export function OrderModal({
  className,
  ...props
}: React.DialogHTMLAttributes<HTMLDialogElement>) {
  const { order, orderDismissed } = useActiveOrderStore();

  console.log(order);

  return (
    <Modal
      show={!!order}
      titleComponent={
        <div className="py-4">
          <h5 className="text-secondary-content text-[15px] mb-4">
            Your order has been placed successfuly
          </h5>
          <BlurCard className="min-h-[37px] w-full flex items-center justify-center mb-[14px] border-none">
            <p className="text-[14px] leading-[1.25] text-base-525">
              Order No: <em className="font-bold text-[16px]">{order?.id}</em>
            </p>
          </BlurCard>
          <div className="flex gap-1.5">
            <InfoIcon className="min-w-max" />
            <p className="w-[90%] text-[12px] leading-[1.36] text-secondary-content/60 text-start">
              Save this Order No, in case of a problem you can contact us with
              this
            </p>
          </div>
        </div>
      }
      onCloseHandler={orderDismissed}
      className={cn("", className)}
      {...props}
    ></Modal>
  );
}
