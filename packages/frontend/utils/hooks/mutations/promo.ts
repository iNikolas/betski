import { useMutation, useQueryClient } from "@tanstack/react-query";

import {
  getAccessToken,
  showErrorMessage,
  showSuccessMessage,
} from "@/utils/helpers";
import { createPromo, deletePromo } from "@/api/promo";
import {
  useAddPromoFormValues,
  useSelectedIdStore,
} from "@/app/(auth)/admin/promo/store";
import { ReferralPromo } from "@/entities/promo";
import { addPromoDefaulsFormValues } from "@/app/(auth)/admin/promo/_config/constants";

export function useDeletePromoMutation() {
  const queryClient = useQueryClient();

  const { idChanged } = useSelectedIdStore();

  const mutation = useMutation({
    mutationKey: ["delete-promo-mutation"],
    mutationFn: async (id: string) => {
      const accessToken = getAccessToken();

      const response = await deletePromo({
        accessToken,
        id,
      });

      return response;
    },

    onSuccess: async ({ id }) => {
      queryClient.setQueryData(["active-promos"], (old: ReferralPromo[]) => {
        return old.filter((promo) => promo.id !== id);
      });
      showSuccessMessage("Promo deleted successfully");
      idChanged("");
    },
    onError: showErrorMessage,
  });

  return mutation;
}

export function useCreatePromoMutation() {
  const queryClient = useQueryClient();

  const { valuesChanged } = useAddPromoFormValues();

  const mutation = useMutation({
    mutationKey: ["create-promo-mutation"],
    mutationFn: async (data: Omit<ReferralPromo, "id" | "type">) => {
      const accessToken = getAccessToken();

      const response = await createPromo({
        accessToken,
        ...data,
      });

      return response;
    },

    onSuccess: async (promo) => {
      queryClient.setQueryData(["active-promos"], (old: ReferralPromo[]) => {
        return [promo, ...old];
      });
      showSuccessMessage("Promo created successfully");
      valuesChanged(addPromoDefaulsFormValues);
    },
    onError: showErrorMessage,
  });

  return mutation;
}
