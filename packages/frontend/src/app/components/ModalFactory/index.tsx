import { ReactNode } from "react";
import { useModalsContext } from "@/app/providers/ModalProvider/provider";
import Modal from "../Modal";
import UpdateUser from "@/shared/Modals/UpdateUser";

interface ModalDefinition {
  component: ReactNode;
  title: string;
}

interface Modals {
  [key: string]: ModalDefinition;
}

export const ModalsFactory = () => {
  const { modalName, setModalName } = useModalsContext();

  const handleClose = () => {
    setModalName("");
  };

  const modals: Modals = {
    UPDATE_USER: {
      component: <UpdateUser />,
      title: "Your successfuly entered Betski!",
    },
  };

  return (
    <Modal handleClose={handleClose} title={modals[modalName]?.title || ""}>
      {modals[modalName]?.component ?? null}
    </Modal>
  );
};
