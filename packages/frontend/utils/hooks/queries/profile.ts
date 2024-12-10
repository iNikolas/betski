import { useQuery } from "@tanstack/react-query";

import { getProfileDetails } from "@/api/profile";
import { pollingIntervalMs } from "@/config/constants";

import { useBearerTokenQueryData } from "./auth";

export function useProfileQueryData() {
  const { data: tokens } = useBearerTokenQueryData();

  const query = useQuery({
    // eslint-disable-next-line @tanstack/query/exhaustive-deps
    queryKey: ["balance-details"],
    queryFn: async () => {
      const accessToken = tokens?.accessToken;

      if (!accessToken) {
        throw new Error("Access token is required");
      }

      const data = await getProfileDetails({ accessToken });
      return data;
    },
    staleTime: Infinity,
    refetchInterval: pollingIntervalMs,
  });

  return query;
}
