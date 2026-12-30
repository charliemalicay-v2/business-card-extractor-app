import { describe, expect, it } from "vitest";
import { createQueryClient, shouldRetryQuery } from "@/lib/query-client";

describe("shouldRetryQuery", () => {
  it("does not retry permanent errors", () => {
    const error = { error_code: "record_not_found", message: "No record." };
    expect(shouldRetryQuery(0, error)).toBe(false);
  });

  it("retries transient errors up to three times", () => {
    const error = { error_code: "persistence_failed", message: "DB error." };
    expect(shouldRetryQuery(0, error)).toBe(true);
    expect(shouldRetryQuery(2, error)).toBe(true);
    expect(shouldRetryQuery(3, error)).toBe(false);
  });

  it("is the default for queries in the app's client", () => {
    expect(createQueryClient().getDefaultOptions().queries?.retry).toBe(
      shouldRetryQuery
    );
  });
});
