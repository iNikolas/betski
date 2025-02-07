"use client";

import React from "react";

import { cn } from "@/utils/helpers";
import { Input } from "@/components/ui/input";
import SearchIcon from "@/assets/icons/search.svg";
import { solanaAddressLength } from "@/config/constants";

import { useSearchStore } from "../../store";

export function SearchTransactionsInput({
  className,
  ...props
}: React.InputHTMLAttributes<HTMLInputElement>) {
  const { value, valueChanged } = useSearchStore();

  return (
    <label className={cn("text-[14px] leading-[1.25]", className)}>
      <p className="text-base-525 text-start mb-2">Search wallet (user)</p>
      <Input
        value={value}
        onChange={(e) =>
          valueChanged(e.target.value.slice(0, solanaAddressLength.max))
        }
        className="placeholder:text-secondary-content/30"
        placeholder="Search"
        elementEnd={<SearchIcon />}
        {...props}
      />
    </label>
  );
}
