import { defaultBatchSize } from "../config/constants";

export function batchList<T>(list: T[], batchSize = defaultBatchSize): T[][] {
  return Array.from({ length: Math.ceil(list.length / batchSize) }, (_, i) =>
    list.slice(i * batchSize, i * batchSize + batchSize)
  );
}
