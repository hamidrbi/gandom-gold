export function numeric(value: string) {
  const text = value
    .trim()
    .replace(/[۰-۹٠-٩]/g, (digit) => String(digit.charCodeAt(0) % 16))
    .replace(/[٬,]/g, "")
    .replace(/٫/g, ".");
  return /^(\d+\.?\d*|\.\d+)$/.test(text) ? Number(text) : NaN;
}
export interface GoldInput {
  rate: number;
  weight: number;
  work: number;
  workMode: "amount" | "percent";
  profit: number;
  tax: number;
  extras: number;
  discount: number;
}
export function calculateGold(input: GoldInput) {
  const { rate, weight, work, workMode, profit, tax, extras, discount } = input;
  if (
    [rate, work, extras, discount].some(
      (v) => !Number.isFinite(v) || v < 0 || v > 1e12,
    ) ||
    !Number.isFinite(weight) ||
    weight <= 0 ||
    weight > 10000 ||
    rate === 0 ||
    [profit, tax, ...(workMode === "percent" ? [work] : [])].some(
      (v) => !Number.isFinite(v) || v < 0 || v > 100,
    )
  )
    return null;
  const gold = Math.round(rate * weight);
  const labor = Math.round(workMode === "percent" ? (gold * work) / 100 : work);
  const margin = Math.round(((gold + labor) * profit) / 100);
  const levy = Math.round(((labor + margin) * tax) / 100);
  const gross = gold + labor + margin + levy + extras;
  if (
    !Number.isSafeInteger(gross) ||
    !Number.isInteger(discount) ||
    discount > gross
  )
    return null;
  return {
    gold,
    labor,
    margin,
    levy,
    extras,
    discount,
    total: gross - discount,
  };
}
