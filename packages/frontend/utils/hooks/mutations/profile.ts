import isEmail from "validator/lib/isEmail";
import { useMutation, useQueryClient } from "@tanstack/react-query";

import {
  getAccessToken,
  showErrorMessage,
  showSuccessMessage,
} from "@/utils/helpers";
import { updateProfile } from "@/api/profile";
import { ProfileDetails } from "@/entities/profile";

export function useUpdateProfileMutation() {
  const client = useQueryClient();

  const mutation = useMutation({
    mutationKey: ["update-profile-tokens"],
    mutationFn: async ({
      name,
      email,
      discordAccount,
    }: Partial<ProfileDetails>) => {
      const accessToken = getAccessToken();

      if (email && !isEmail(email)) {
        throw new Error("Email is not valid");
      }

      const response = await updateProfile({
        accessToken,
        ...(!!name && { name: name.trim() }),
        ...(!!email && { email: email.trim() }),
        ...(!!discordAccount && { discordAccount }),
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
