"use client";

import React from "react";
import Image from "next/image";

import { Modal } from "@/components/ui/modal";
import { BlurCard } from "@/components/ui/blur-card";
import { CopyInput } from "@/components/ui/copy-input";
import { apiPaymentStatuses } from "@/api/config/constants";
import { useBuyTokensMutation } from "@/utils/hooks/mutations";
import { useOrderDetailsQueryData } from "@/utils/hooks/queries";
import {
  cn,
  extractErrorMessage,
  shortenWalletAddress,
  transformToSentenceCase,
} from "@/utils/helpers";

import InfoIcon from "@/assets/icons/info.svg";

import { useActiveOrderStore } from "./store";
import { Countdown } from "./components/countdown";
import {
  useCompletedOrderEffect,
  useOrderStatuses,
  useUpdateOrderDetails,
} from "./utils/hooks";

export function OrderModal({
  className,
  ...props
}: React.DialogHTMLAttributes<HTMLDialogElement>) {
  const { error, isStale } = useOrderDetailsQueryData();
  const { mutate, isPending } = useBuyTokensMutation();
  const { order, orderDismissed } = useActiveOrderStore();

  useUpdateOrderDetails();
  useCompletedOrderEffect();

  const { isOldOrder, isCompletedOrder, isFailedOrder, isPendingOrder } =
    useOrderStatuses();

  const errorMessage = extractErrorMessage(error);

  return (
    <Modal
      show={!!order && !order.tx}
      titleComponent={
        <div className="py-4">
          <h5 className="text-secondary-content text-[15px] mb-4">
            {isOldOrder
              ? "If you create a new order, all “waiting” orders will be cancelled"
              : "Your order has been placed successfuly"}
          </h5>
          <BlurCard className="min-h-[37px] w-full flex items-center justify-center mb-[14px] border-none bg-accent">
            <p className="text-[14px] leading-[1.25] text-base-525">
              Order No: <em className="font-bold text-[16px]">{order?.id}</em>
            </p>
          </BlurCard>
          <div className="flex gap-1.5">
            <InfoIcon className="min-w-max" />
            <p className="w-[80%] text-[12px] leading-[1.36] text-secondary-content/60 text-start">
              Save this Order No, in case of a problem you can contact us with
              this
            </p>
          </div>
        </div>
      }
      onCloseHandler={orderDismissed}
      className={cn("", className)}
      {...props}
    >
      {order?.qrCode && (
        <div className="bg-base-150 rounded-lg px-2.5 py-3 flex gap-3 mb-[18px]">
          {
            <Image
              className="min-w-[115px]"
              src={order.qrCode}
              alt="qr code"
              width={115}
              height={115}
            />
          }
          <div>
            <h4 className="text-start mb-2 text-base-525">Scan the Address</h4>
            <p className="leading-[1.36] text-[12px] text-secondary-content/60 text-start">
              This waller address is valid for a single transaction. Please do
              not reuse. Token balance will appear in you account only after
              your transaction gets approved
            </p>
          </div>
        </div>
      )}
      <CopyInput
        readOnly
        className={cn("mb-3", order?.network === "SOL" && "hidden")}
        value={order ? shortenWalletAddress(order.address) : ""}
        clipboardContent={order?.address ?? ""}
      >
        {`Address (${order?.network})`}
      </CopyInput>
      <CopyInput
        readOnly
        className={cn("mb-6", order?.network === "SOL" && "hidden")}
        value={order ? order?.amount : ""}
        clipboardContent={order?.amount.toString() ?? ""}
      >
        {`Payment Amount (${order?.coin.symbol}) `}
        <span className="text-error text-[12px]">
          Strictly<span className="max-xs:hidden"> this amount</span> ⚠️
        </span>
      </CopyInput>
      <div className="flex gap-3 h-[59px]">
        <div
          className={cn(
            "w-full rounded-md bg-secondary-content flex flex-col gap-1 justify-center text-base-100 leading-[1.25] font-medium px-[19px]",
            isCompletedOrder && "bg-accent text-secondary-content",
            (isFailedOrder || !!error || isStale) &&
              "bg-error text-secondary-content"
          )}
        >
          <p className={cn("text-start opacity-40 text-[12px]")}>
            Payment Status
          </p>
          <p className="text-start text-[16px]">
            {!!order &&
              !error &&
              (order.status === apiPaymentStatuses.pending
                ? "Waiting"
                : transformToSentenceCase(order.status))}
            {!!order && error && errorMessage}
            {isCompletedOrder && "!"}
            {isPendingOrder && !error && ".."}
          </p>
        </div>
        <div className="min-w-[119px] p-2.5 leading-[1.25] font-medium text-secondary-content flex flex-col justify-center gap-1">
          <p className="text-start opacity-40 text-[12px]">Expire time</p>
          {isCompletedOrder || isFailedOrder || !!error || isStale ? (
            <p
              className={cn(
                "text-[16px] text-start [&_span]:text-secondary-content/30",
                (isFailedOrder || !!error) &&
                  "text-error [&_span]:text-error/30"
              )}
            >
              <span>--</span>m <span>--</span>sec
            </p>
          ) : (
            <Countdown />
          )}
        </div>
      </div>
      {isOldOrder && (
        <div className="flex justify-end gap-2 mt-6">
          <button
            onClick={orderDismissed}
            className="btn btn-secondary"
            type="button"
          >
            Wait
          </button>
          <button
            disabled={isPending}
            onClick={() => {
              mutate({ skipWaitingOrders: true });
            }}
            className="btn btn-primary min-w-[125px]"
            type="button"
          >
            {isPending ? (
              <span className="loading loading-spinner" />
            ) : (
              "Create new"
            )}
          </button>
        </div>
      )}
    </Modal>
  );
}
