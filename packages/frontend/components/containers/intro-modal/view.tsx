"use client";

import React from "react";

import { cn } from "@/utils/helpers";
import { Modal } from "@/components/ui/modal";
import { LabelInput } from "@/components/ui/label-input";
import { useUpdateProfileMutation } from "@/utils/hooks/mutations";

import { usePrefillForm, useShow } from "./utils/hooks";
import {
  useEmailValueStore,
  useFirstShowStore,
  useNameValueStore,
} from "./store";

export function IntroModal({
  className,
  ...props
}: React.DialogHTMLAttributes<HTMLDialogElement>) {
  const { mutate, isPending, isSuccess } = useUpdateProfileMutation();
  const { firstShowChanged } = useFirstShowStore();

  const { value: email, valueChanged: emailChanged } = useEmailValueStore();
  const { value: name, valueChanged: nameChanged } = useNameValueStore();

  const [show, setShow] = useShow({ isSuccess });

  usePrefillForm(show);

  return (
    <Modal
      show={show}
      titleComponent={
        <h5 className="text-secondary-content text-[15px]">
          Your successfuly entered Betski!
        </h5>
      }
      onCloseHandler={() => {
        setShow(false);
        firstShowChanged(false);
      }}
      className={cn("", className)}
      {...props}
    >
      <form
        onSubmit={(e) => {
          e.preventDefault();
          mutate({ name, email });
        }}
        className="flex flex-col gap-3"
      >
        <LabelInput
          value={email}
          onChange={(e) => emailChanged(e.target.value)}
          name="email"
          type="email"
          placeholder="Enter your mail addres"
        >
          Your mail
        </LabelInput>
        <LabelInput
          value={name}
          onChange={(e) => nameChanged(e.target.value)}
          name="name"
          placeholder="Enter your name"
        >
          Your name
        </LabelInput>
        <button
          disabled={isPending || (!email && !name)}
          className="btn btn-primary w-full mt-3 min-h-11"
          type="submit"
        >
          {isPending ? <span className="loading" /> : "Confirm"}
        </button>
      </form>
    </Modal>
  );
}
