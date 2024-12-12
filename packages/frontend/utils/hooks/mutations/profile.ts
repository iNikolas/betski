import isEmail from "validator/lib/isEmail";
import { useMutation } from "@tanstack/react-query";

import { updateProfile } from "@/api/profile";
import {
  useEmailValueStore,
  useNameValueStore,
} from "@/components/containers/intro-modal/store";
import { showErrorMessage, showSuccessMessage } from "@/utils/helpers";

import { useBearerTokenQueryData } from "../queries";

export function useUpdateProfileMutation() {
  const { value: email } = useEmailValueStore();
  const { value: name } = useNameValueStore();
  const { data } = useBearerTokenQueryData();

  const mutation = useMutation({
    mutationKey: ["update-profile-tokens"],
    mutationFn: async () => {
      const accessToken = data?.accessToken;

      if (!accessToken) {
        throw new Error(
          "Can't update user details without actual access token"
        );
      }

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
