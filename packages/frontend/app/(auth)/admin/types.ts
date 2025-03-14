import { ValueOf } from "next/dist/shared/lib/constants";

import { editView } from "./_config/constants";

export type EditView = ValueOf<typeof editView>;

export interface RevertTransactionFormValues {
  handlePaymentResult: boolean;
  applyReferralReward: boolean;
}

export interface AddTransactionFormValues extends RevertTransactionFormValues {
  amount: string;
  wallet: string;
  transactionHash: string;
  tokenPriceUsd: string;
}
