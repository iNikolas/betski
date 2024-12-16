export interface ResultProps
  extends React.HTMLAttributes<HTMLParagraphElement> {
  isLoading?: boolean;
  value: string | null;
  extra?: React.ReactNode;
}
