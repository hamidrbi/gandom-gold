import { describe, expect, it } from "vitest";
import { calculateGold, numeric } from "../lib/gold";
import { normalize, pieces, groups, collections } from "../lib/catalog";
const input = {
  rate: 5000000,
  weight: 2,
  work: 10,
  workMode: "percent" as const,
  profit: 5,
  tax: 10,
  extras: 200000,
  discount: 100000,
};
describe("gold demo", () => {
  it("excludes original gold and extras from tax", () =>
    expect(calculateGold(input)).toEqual({
      gold: 10000000,
      labor: 1000000,
      margin: 550000,
      levy: 155000,
      extras: 200000,
      discount: 100000,
      total: 11805000,
    }));
  it("accepts fixed labor and rounds line items", () =>
    expect(
      calculateGold({ ...input, workMode: "amount", work: 125000.5 })?.labor,
    ).toBe(125001));
  it("rejects invalid values and unsafe totals", () => {
    for (const candidate of [NaN, Infinity, -1, 1e15])
      expect(calculateGold({ ...input, weight: candidate })).toBeNull();
    expect(calculateGold({ ...input, discount: 1e10 })).toBeNull();
    expect(calculateGold({ ...input, tax: 100.1 })).toBeNull();
  });
  it("parses Persian and Arabic decimal digits", () => {
    expect(numeric("۱٬۲۳۴٫۵")).toBe(1234.5);
    expect(numeric("١٢٫٥")).toBe(12.5);
    for (const value of ["", "1e9", "-1", "Infinity", "NaN"])
      expect(numeric(value)).toBeNaN();
  });
});
describe("catalog", () => {
  it("normalizes Arabic/Persian characters and whitespace", () =>
    expect(normalize("  يك   گردنبند  ")).toBe("یک گردنبند"));
  it("has unique products and connected taxonomy", () => {
    expect(pieces).toHaveLength(120);
    expect(new Set(pieces.map((p) => p.id)).size).toBe(120);
    expect(groups).toHaveLength(15);
    expect(collections).toHaveLength(8);
    expect(
      pieces.every((p) =>
        p.related.every((id) => pieces.some((other) => other.id === id)),
      ),
    ).toBe(true);
  });
});
