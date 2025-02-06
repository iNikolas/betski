import React from "react";

import { cn } from "@/utils/helpers";

import { EditableCardContentProps } from "./types";
import { EditButton } from "./components/edit-button";

export function EditableCardContent({
  className,
  children,
  view,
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
      <EditButton view={view} />
    </div>
  );
}
