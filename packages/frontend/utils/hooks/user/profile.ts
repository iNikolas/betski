import React from "react";

import { usePrivy } from "@privy-io/react-auth";

import { useProfileQueryData } from "../queries";
import { useUpdateProfileMutation } from "../mutations";

export function useProfileDataSync() {
  const { user } = usePrivy();
  const { data } = useProfileQueryData();
  const { mutate, isPending } = useUpdateProfileMutation();

  React.useEffect(() => {
    if (user && data && user.discord?.username && !data.discordAccount) {
      mutate();
    }
  }, [data, mutate, user]);

  return {
    isPending,
  };
}
