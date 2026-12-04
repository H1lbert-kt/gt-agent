import test from "node:test";
import assert from "node:assert/strict";
import { welcomeMessage } from "../src/message.js";

test("welcome message is spelled correctly", () => {
  assert.equal(welcomeMessage("Ada"), "Welcome, Ada");
});
