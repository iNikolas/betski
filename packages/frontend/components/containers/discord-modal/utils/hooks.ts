import React from "react";
import { usePrivy } from "@privy-io/react-auth";

import { useProfileQueryData } from "@/utils/hooks/queries";

import { useFirstShowDiscordStore } from "../store";
import { useFirstShowStore } from "../../intro-modal/store";

export function useShow() {
  const { user } = usePrivy();
  const { data } = useProfileQueryData();
  const [show, setShow] = React.useState(false);

  const { firstShow: firstShowProfile } = useFirstShowStore();
  const { firstShow, firstShowChanged } = useFirstShowDiscordStore();

  React.useEffect(() => {
    if (firstShow && !firstShowProfile && !user?.discord?.username) {
      setShow(true);
    }
  }, [data, firstShow, firstShowProfile, user]);

  React.useEffect(() => {
    if (data?.discordAccount) {
      firstShowChanged(false);
      setShow(false);
    }
  }, [data, firstShowChanged]);

  return [show, setShow] as const;
}
