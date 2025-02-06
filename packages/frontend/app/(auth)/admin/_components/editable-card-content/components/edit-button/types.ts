import { EditView } from "@/app/(auth)/admin/types";

export interface EditButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  view: EditView;
}
