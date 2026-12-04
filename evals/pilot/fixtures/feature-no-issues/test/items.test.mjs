import test from "node:test";
import assert from "node:assert/strict";
import { describeItems } from "../src/items.js";

test("describes item count", () => {
  assert.equal(describeItems(["a", "b"]), "2 items");
});
