import { beforeEach, describe, expect, it } from "vitest";
import { _resetRateLimit, rateLimit } from "@/lib/rate-limit";

beforeEach(_resetRateLimit);

describe("rateLimit", () => {
  it("blocks after the limit and recovers after the window", () => {
    for (let i = 0; i < 3; i++) expect(rateLimit("ip", 3, 1000, 0).ok).toBe(true);
    expect(rateLimit("ip", 3, 1000, 10).ok).toBe(false);
    expect(rateLimit("ip", 3, 1000, 1500).ok).toBe(true);
  });
  it("tracks keys separately", () => {
    rateLimit("a", 1, 1000, 0);
    expect(rateLimit("b", 1, 1000, 0).ok).toBe(true);
  });
});
