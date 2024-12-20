import { useLogin as usePrivyLogin } from "@privy-io/react-auth";

import { useFirstShowStore } from "@/components/containers/intro-modal/store";
import { useFirstShowDiscordStore } from "@/components/containers/discord-modal/store";

export function useLogin() {
  const { login } = usePrivyLogin();
  const { firstShowChanged } = useFirstShowStore();
  const { firstShowChanged: firstShowDiscordChanged } =
    useFirstShowDiscordStore();

  return () => {
    login();
    firstShowChanged(true);
    firstShowDiscordChanged(true);
  };
}
