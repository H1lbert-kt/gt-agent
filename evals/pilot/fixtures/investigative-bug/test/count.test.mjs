import test from "node:test";
import assert from "node:assert/strict";
import { parseCount } from "../src/count.js";

test("parses an integer with outer whitespace", () => {
  assert.equal(parseCount(" 12 "), 12);
});

test("rejects invalid values", () => {
  for (const value of ["1x", "", "  ", "1.2", null]) {
    assert.throws(() => parseCount(value), TypeError);
  }
});
