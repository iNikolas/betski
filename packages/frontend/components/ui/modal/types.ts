export interface ModalProps
  extends React.DialogHTMLAttributes<HTMLDialogElement> {
  show: boolean;
  onCloseHandler: () => void;
  titleComponent: React.ReactNode;
}
