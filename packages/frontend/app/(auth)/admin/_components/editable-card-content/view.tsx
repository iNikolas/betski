import React from "react";

import { cn } from "@/utils/helpers";
import SolidEditIcon from "@/assets/icons/solid-edit.svg";

import { EditableCardContentProps } from "./types";

export function EditableCardContent({
  className,
  children,
  ...props
}: EditableCardContentProps) {
  return (
    <div
      className={cn(
        "flex flex-col items-center gap-[19px] p-5 pt-[26px] bg-base-180 font-semibold text-[24px] leading-[1.25] text-primary",
        className
      )}
      {...props}
    >
      {children}
      <button
        type="button"
        className="btn bg-base-150 min-h-[37px] px-[14px] font-normal text-secondary-content/60 gap-1.5 rounded-md"
      >
        <SolidEditIcon />
        Edit
      </button>
    </div>
  );
}
