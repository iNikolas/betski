import { ReactNode } from "react";
import { Button } from "@/shared/Button";
import { ButtonSize, ButtonVariant } from "@/shared/Button/types";
import CloseIconImg from "../../assets/icons/close-icon.svg";
import st from "./Modal.module.scss";
import Image from "next/image";

interface ModalProps {
  title: string;
  children: ReactNode;
  handleClose: () => void;
  className?: string;
}

const Modal = ({ title, children, handleClose, className }: ModalProps) => {
  return (
    <div className={st.backdrop} onClick={handleClose}>
      <div
        className={`${st.content} ${className}`}
        onClick={(event) => event.stopPropagation()}
      >
        <div className={st.header}>
          <span className={st.title}>{title}</span>
          <Button
            className={st.closeButton}
            variant={ButtonVariant.CLEAR}
            size={ButtonSize.M}
            onClick={handleClose}
          >
            <Image src={CloseIconImg} alt="close" />
          </Button>
        </div>
        <div className={st.body}>{children}</div>
      </div>
    </div>
  );
};

export default Modal;
