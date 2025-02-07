import { ValueOf } from "next/dist/shared/lib/constants";

import { editView } from "./_config/constants";

export type EditView = ValueOf<typeof editView>;

export interface AddTransactionFormValues {
  amount: string;
  wallet: string;
  transactionHash: string;
  tokenPriceUsd: string;
  handlePaymentResult: boolean;
  applyReferralReward: boolean;
}
