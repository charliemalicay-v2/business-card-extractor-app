import { QueryClient } from "@tanstack/react-query";
import { getErrorCopy } from "@/lib/api/errors";
import type { ApiError } from "@/lib/types";

const MAX_QUERY_RETRIES = 3;

// Only transient errors are worth retrying. Retrying something like
// record_not_found just delays the error state by several seconds.
export function shouldRetryQuery(failureCount: number, error: unknown): boolean {
  const { retryable } = getErrorCopy((error as ApiError).error_code);
  return retryable && failureCount < MAX_QUERY_RETRIES;
}

export function createQueryClient(): QueryClient {
  return new QueryClient({
    defaultOptions: { queries: { retry: shouldRetryQuery } },
  });
}
