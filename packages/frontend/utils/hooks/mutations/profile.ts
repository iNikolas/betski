import isEmail from "validator/lib/isEmail";
import { useMutation, useQueryClient } from "@tanstack/react-query";

import {
  getAccessToken,
  showErrorMessage,
  showSuccessMessage,
} from "@/utils/helpers";
import { updateProfile } from "@/api/profile";
import { usePrivy } from "@privy-io/react-auth";
import {
  useEmailValueStore,
  useFirstShowStore,
  useNameValueStore,
} from "@/components/containers/intro-modal/store";

export function useUpdateProfileMutation() {
  const client = useQueryClient();
  const { user } = usePrivy();
  const { value: email } = useEmailValueStore();
  const { value: name } = useNameValueStore();
  const { firstShow } = useFirstShowStore();

  const mutation = useMutation({
    mutationKey: ["update-profile-tokens"],
    mutationFn: async () => {
      if (!user) {
        throw new Error("Can't update user without User data");
      }

      const accessToken = getAccessToken();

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

    onSuccess: () => {
      showSuccessMessage("Your profile updated successfully");
      client.invalidateQueries({
        queryKey: [
          "leaderboard",
          "balance-details",
          "purchase-history",
          "current-seed",
          "recent-transactions",
        ],
      });
    },
    onError: showErrorMessage,
  });

  return mutation;
}
