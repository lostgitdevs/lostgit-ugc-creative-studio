import { describe, expect, it } from "vitest";
import { calculateEstimate, defaultCalcInput } from "@/lib/pricing-calc";

describe("pricing calculator", () => {
  it("prices one faceless advertisement at the Starter rate of $49", () => {
    expect(calculateEstimate(defaultCalcInput).total).toBe(49);
  });
  it("prices creator-style advertisements from $79 each", () => {
    const r = calculateEstimate({ ...defaultCalcInput, style: "creator", videos: 3 });
    expect(r.total).toBe(237);
    expect(r.from).toBe(true);
  });
  it("never charges for add-ons without a configured price", () => {
    const r = calculateEstimate({ ...defaultCalcInput, rawFootage: true, rush: true, usage: "paid-3" });
    expect(r.total).toBe(49);
    expect(r.quoteItems).toEqual(expect.arrayContaining(["Raw footage", "Rush delivery"]));
    expect(r.quoteItems.some((i) => i.includes("Paid ads"))).toBe(true);
  });
  it("sends styles without a published rate for quotation", () => {
    expect(calculateEstimate({ ...defaultCalcInput, style: "ai" }).total).toBeNull();
  });
});
