import isEmail from "validator/lib/isEmail";
import { useMutation } from "@tanstack/react-query";

import { updateProfile } from "@/api/profile";
import {
  useEmailValueStore,
  useNameValueStore,
} from "@/components/containers/intro-modal/store";
import { showErrorMessage, showSuccessMessage } from "@/utils/helpers";
import { getApiAccessToken } from "@/api/auth";
import { usePrivy } from "@privy-io/react-auth";

export function useUpdateProfileMutation() {
  const { user, getAccessToken } = usePrivy();
  const { value: email } = useEmailValueStore();
  const { value: name } = useNameValueStore();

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

      if (!isEmail(email)) {
        throw new Error("Email is not valid");
      }

      const response = await updateProfile({
        accessToken,
        name: name.trim(),
        email: email.trim(),
      });

      return response;
    },

    onSuccess: () => {
      showSuccessMessage("Your profile updated successfully");
    },
    onError: showErrorMessage,
  });

  return mutation;
}
