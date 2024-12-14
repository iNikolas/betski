import React from "react";

import { cn } from "@/utils/helpers";

import { ModalProps } from "./types";
import { ContentCard } from "../content-card";

export function Modal({
  className,
  show,
  children,
  onCloseHandler,
  titleComponent,
  ...props
}: ModalProps) {
  const dialogRef = React.useRef<HTMLDialogElement | null>(null);

  React.useEffect(() => {
    if (show) {
      dialogRef.current?.showModal();
      dialogRef.current?.focus();
      dialogRef.current?.blur();
    } else {
      dialogRef.current?.close();
    }
  }, [show]);

  return (
    <dialog
      onClose={onCloseHandler}
      ref={dialogRef}
      className={cn("modal", className)}
      {...props}
    >
      <div className="modal-box p-0 rounded-none bg-transparent max-w-[434px] px-3 w-full">
        <form method="dialog">
          <button
            onClick={onCloseHandler}
            className="btn btn-sm btn-circle btn-ghost absolute right-3 top-0"
          >
            ✕
          </button>
        </form>
        <ContentCard
          contentTitle={
            <div className="min-h-[51px] flex items-center justify-center">
              {titleComponent}
            </div>
          }
        >
          <div className="px-[18px] pt-[21px] pb-6 bg-base-180">{children}</div>
        </ContentCard>
      </div>
    </dialog>
  );
}
