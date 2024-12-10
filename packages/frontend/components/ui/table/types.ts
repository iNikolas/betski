export interface TableProps
  extends React.DetailedHTMLProps<
    React.TableHTMLAttributes<HTMLTableElement>,
    HTMLTableElement
  > {
  headers: Array<{ key: string; label: string; className?: string }>;
  rows: Array<Record<string, React.ReactNode> & Record<"key", string>>;
  showHeader?: boolean;
  onScrollEnd?: () => void;
}
