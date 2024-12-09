import { ValueOf } from "next/dist/shared/lib/constants";

import { views } from "../../config/constants";

export interface SelectButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  children: ValueOf<typeof views>;
}
