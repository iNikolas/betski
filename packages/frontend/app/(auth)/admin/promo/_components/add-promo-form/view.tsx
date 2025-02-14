"use client";

import React from "react";

import { Input } from "@/components/ui/input";
import { cn, isValidNumericInput } from "@/utils/helpers";
import { useCreatePromoMutation } from "@/utils/hooks/mutations/promo";

import { useAddPromoFormValues } from "../../store";
import { getISO8601DatePlusDays } from "./utils/helpers";

export function AddPromoForm({
  className,
  ...props
}: React.FormHTMLAttributes<HTMLFormElement>) {
  const { mutate, isPending } = useCreatePromoMutation();

  const { values, valuesChanged } = useAddPromoFormValues();

  return (
    <form
      onSubmit={(e) => {
        e.preventDefault();

        if (isPending) {
          return;
        }

        mutate({
          name: values.title,
          description: values.description,
          validUntill: getISO8601DatePlusDays(
            Number.parseFloat(values.daysLeft)
          ),
          code: values.promocode,
          bonusPercentage: Number.parseFloat(values.bonusPercentage),
          userAddress: values.address,
        });
      }}
      className={cn(
        "flex flex-col gap-3.5 [&_input]:placeholder:text-secondary-content/30 [&>.input]:mb-0",
        className
      )}
      {...props}
    >
      <Input
        value={values.title}
        onChange={(e) => valuesChanged({ title: e.target.value })}
        placeholder="Title"
      />
      <Input
        value={values.description}
        onChange={(e) => valuesChanged({ description: e.target.value })}
        placeholder="Description"
      />
      <Input
        value={values.daysLeft}
        onChange={(e) =>
          isValidNumericInput(e.target.value) &&
          valuesChanged({ daysLeft: e.target.value })
        }
        placeholder="Days left"
      />
      <Input
        value={values.address}
        onChange={(e) => valuesChanged({ address: e.target.value })}
        placeholder="Wallet Address"
      />
      <Input
        value={values.promocode}
        onChange={(e) => valuesChanged({ promocode: e.target.value })}
        placeholder="Promocode"
      />
      <Input
        value={values.bonusPercentage}
        onChange={(e) =>
          isValidNumericInput(e.target.value) &&
          valuesChanged({ bonusPercentage: e.target.value })
        }
        placeholder="Bonus %"
      >
        %
      </Input>
      <button type="submit" className="btn btn-accent min-h-11">
        {isPending ? (
          <span className="flex items-center gap-2">
            Saving... <span className="loading loading-spinner loading-sm" />
          </span>
        ) : (
          "Save"
        )}
      </button>
    </form>
  );
}
