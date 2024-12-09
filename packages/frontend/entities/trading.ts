import { currencyTypes } from "@/config/constants";
import { ValueOf } from "next/dist/shared/lib/constants";

export interface BuyTokensOrder {
  amount: number;
  currency: ValueOf<typeof currencyTypes>;
}

export interface Currency {
  id: string;
  name: string;
  img: string;
}
