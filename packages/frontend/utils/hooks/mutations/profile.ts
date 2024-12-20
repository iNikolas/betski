import isEmail from "validator/lib/isEmail";
import { useMutation, useQueryClient } from "@tanstack/react-query";

import { updateProfile } from "@/api/profile";
import {
  useEmailValueStore,
  useFirstShowStore,
  useNameValueStore,
} from "@/components/containers/intro-modal/store";
import { showErrorMessage, showSuccessMessage } from "@/utils/helpers";
import { getApiAccessToken } from "@/api/auth";
import { usePrivy } from "@privy-io/react-auth";

export function useUpdateProfileMutation() {
  const client = useQueryClient();
  const { user, getAccessToken } = usePrivy();
  const { value: email } = useEmailValueStore();
  const { value: name } = useNameValueStore();
  const { firstShow } = useFirstShowStore();

  const mutation = useMutation({
    mutationKey: ["update-profile-tokens"],
    mutationFn: async () => {
      const address = user?.wallet?.address;
      const signature = await getAccessToken();

      if (!address || !signature) {
        throw new Error(
          "Can't update user details without actual access token"
        );
      }

      const accessToken = await getApiAccessToken({ address, signature });

      if (firstShow && !isEmail(email)) {
        throw new Error("Email is not valid");
      }

      const response = await updateProfile({
        accessToken,
        ...(!!name && { name: name.trim() }),
        ...(!!email && { email: email.trim() }),
        ...(!!user.discord?.username && {
          discordAccount: user.discord.username,
        }),
      });

      return response;
    },

    onSuccess: (data) => {
      showSuccessMessage("Your profile updated successfully");
      client.setQueryData(["balance-details"], data);
    },
    onError: showErrorMessage,
  });

  return mutation;
}
