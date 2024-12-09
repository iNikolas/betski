import { useQuery } from "@tanstack/react-query";

import { getBalanceDetails } from "@/api/profile";
import { pollingIntervalMs } from "@/config/constants";

export function useBalanceDetailsQueryData() {
  const query = useQuery({
    queryKey: ["balance-details"],
    queryFn: async () => {
      const data = await getBalanceDetails();
      return data;
    },
    staleTime: Infinity,
    refetchInterval: pollingIntervalMs,
  });

  return query;
}
