import { Dispatch, ReactNode, SetStateAction } from "react";

export interface ContextProps {
  modalName: string;
  setModalName: Dispatch<SetStateAction<string>>;
}

export interface ModalsProviderProps {
  children: ReactNode;
}
