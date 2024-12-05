import { useQuery } from "@tanstack/react-query";

import { getCurrentSeedRound } from "@/api/trading";
import { pollingIntervalMs } from "@/config/constants";

export function useCurrentSeedRoundQueryData() {
  const query = useQuery({
    queryKey: ["current-seed"],
    queryFn: async () => {
      const data = await getCurrentSeedRound();
      return data;
    },
    staleTime: Infinity,
    refetchInterval: pollingIntervalMs,
  });

  return query;
}
