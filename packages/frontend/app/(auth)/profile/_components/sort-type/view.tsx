"use client";

import React from "react";

import { cn } from "@/utils/helpers";

import ChevronBottomIcon from "@/assets/icons/chevron-bottom.svg";

import { useSortTypeStore } from "../../store";
import { sortOptions } from "@/config/constants";

export function SortType({
  className,
  ...props
}: React.ButtonHTMLAttributes<HTMLButtonElement>) {
  const { type, typeChanged } = useSortTypeStore();
  return (
    <button
      className={cn(
        "btn btn-ghost p-0 min-h-0 text-[14px] text-text-base-525/40",
        className
      )}
      onClick={() =>
        typeChanged(
          type === sortOptions.desc ? sortOptions.asc : sortOptions.desc
        )
      }
      {...props}
    >
      {type}
      <ChevronBottomIcon
        className={cn(
          "scale-75 transition-all",
          type === sortOptions.desc && "rotate-180"
        )}
      />
    </button>
  );
}
