import { ReactNode } from "react";
import Link from "next/link";
import st from "./CustomNavLink.module.scss";

interface Props {
  to: string;
  children: ReactNode;
  handleClick?: () => void;
  newTab?: boolean;
  isActive?: boolean;
}

export const CustomNavLink = ({
  to,
  children,
  handleClick,
  newTab = false,
  isActive = false,
}: Props) => {
  return (
    <Link
      href={to}
      onClick={handleClick}
      target={newTab ? "_blank" : "_self"}
      rel={newTab ? "noopener noreferrer" : undefined}
      className={isActive ? st.active : st.pending}
    >
      {children}
    </Link>
  );
};
