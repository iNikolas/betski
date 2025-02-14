import { useQuery } from "@tanstack/react-query";

import { getActivePromos } from "@/api/promo";
import { getAccessToken } from "@/utils/helpers";
import { pollingIntervalMs } from "@/config/constants";

export function useActivePromosQueryData() {
  const query = useQuery({
    queryKey: ["active-promos"],
    queryFn: async () => {
      const accessToken = getAccessToken();

      const data = await getActivePromos({ accessToken });
      return data;
    },
    staleTime: Infinity,
    refetchInterval: pollingIntervalMs,
  });

  return query;
}
