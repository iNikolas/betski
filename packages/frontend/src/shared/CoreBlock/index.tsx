import React, { ReactNode } from "react";
import st from "./CoreBlock.module.scss";

interface CoreBlockProps {
  children: ReactNode;
}

const CoreBlock = ({ children }: CoreBlockProps) => {
  return <div className={st.coreBlock}>{children}</div>;
};

export default CoreBlock;
