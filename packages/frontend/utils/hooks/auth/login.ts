import { useLogin as usePrivyLogin } from "@privy-io/react-auth";

import { useFirstShowStore } from "@/components/containers/intro-modal/store";

export function useLogin() {
  const { login } = usePrivyLogin();
  const { firstShowChanged } = useFirstShowStore();

  return () => {
    login();
    firstShowChanged(true);
  };
}
