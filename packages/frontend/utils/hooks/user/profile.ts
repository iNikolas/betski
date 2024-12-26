import React from "react";
import { usePrivy } from "@privy-io/react-auth";

import { useFirstShowStore } from "@/components/containers/intro-modal/store";

import { useProfileQueryData } from "../queries";
import { useUpdateProfileMutation } from "../mutations";

export function useProfileDataSync() {
  const { user, ready, authenticated } = usePrivy();
  const { data, isLoading, isFetching } = useProfileQueryData();
  const { firstShow } = useFirstShowStore();
  const { mutate } = useUpdateProfileMutation();

  React.useEffect(() => {
    if (
      ready &&
      authenticated &&
      user &&
      data &&
      user.discord?.username &&
      !firstShow &&
      !isLoading &&
      !isFetching &&
      !data.discordAccount
    ) {
      mutate({ discordAccount: user.discord.username });
    }
  }, [
    data,
    isLoading,
    isFetching,
    mutate,
    ready,
    user,
    authenticated,
    firstShow,
  ]);
}
