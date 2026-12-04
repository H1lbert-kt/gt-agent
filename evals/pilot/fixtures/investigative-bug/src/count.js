// Contract: allow outer whitespace, but reject non-integer input.
export function parseCount(value) {
  if (typeof value !== "string" || !/^\d+$/.test(value)) {
    throw new TypeError("count must be an integer string");
  }
  return Number(value);
}
