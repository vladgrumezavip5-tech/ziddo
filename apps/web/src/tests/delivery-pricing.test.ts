import { describe, expect, it } from "vitest";
import { calculateDeliveryFee } from "@/modules/delivery/pricing";

describe("delivery pricing", () => {
  it("calculates surcharge tiers", () => {
    expect(calculateDeliveryFee({ baseFee: 30, distanceKm: 12, distanceFeeKm: 1.5, weightKg: 600 })).toBe(68);
  });
});
