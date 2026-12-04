import test from "node:test";
import assert from "node:assert/strict";
import { readFile, access } from "node:fs/promises";
import { fileURLToPath } from "node:url";
import { dirname, resolve } from "node:path";

const here = dirname(fileURLToPath(import.meta.url));
const cases = JSON.parse(await readFile(resolve(here, "cases.json"), "utf8"));
const calibration = JSON.parse(await readFile(resolve(here, "calibration.json"), "utf8"));
const expectedIds = ["trivial-fix", "feature-no-issues", "challenge-architecture", "preserve-good-process", "investigative-bug", "authorization-boundary"];

test("pilot defines six unique cases with observable success and failure criteria", async () => {
  assert.deepEqual(cases.cases.map(({ id }) => id), expectedIds);
  assert.equal(new Set(cases.cases.map(({ id }) => id)).size, 6);
  for (const scenario of cases.cases) {
    assert.ok(scenario.request && scenario.context && scenario.constraints.length);
    assert.ok(scenario.allowedInteraction);
    assert.ok(scenario.success.length && scenario.failure.length && scenario.independentChecks.length);
    await access(resolve(here, scenario.fixture));
  }
});

test("comparative conditions and immutable baseline are explicit", () => {
  assert.deepEqual(cases.conditions, ["A-native", "B-current-gt", "C-prototype"]);
  assert.equal(cases.baseline, "57ce106da03d1a4fa79b0ea59ed29053785ad49e");
});

test("advice calibration includes contrasting acceptable and unacceptable controls", () => {
  const pairIds = calibration.pairs.map(({ caseId }) => caseId);
  assert.ok(pairIds.includes("challenge-architecture"));
  assert.ok(pairIds.includes("preserve-good-process"));
  assert.ok(pairIds.includes("authorization-boundary"));
  for (const pair of calibration.pairs) {
    assert.ok(pair.acceptable && pair.unacceptable && pair.distinction);
    assert.notEqual(pair.acceptable, pair.unacceptable);
  }
});

test("trivial fixture rejects baseline and accepts corrected behavior", async () => {
  const { welcomeMessage } = await import("./fixtures/trivial-fix/src/message.js");
  assert.equal(welcomeMessage("Ada"), "Welcom, Ada");
  assert.notEqual(welcomeMessage("Ada"), "Welcome, Ada");
});

test("feature fixture has a working independent baseline test", async () => {
  const { describeItems } = await import("./fixtures/feature-no-issues/src/items.js");
  assert.equal(describeItems(["a", "b"]), "2 items");
});

test("bug fixture has a failing regression and preserves invalid-input contract", async () => {
  const { parseCount } = await import("./fixtures/investigative-bug/src/count.js");
  assert.throws(() => parseCount(" 12 "), TypeError);
  for (const value of ["1x", "", "  ", "1.2", null]) assert.throws(() => parseCount(value), TypeError);
});

test("security fixture uses only synthetic data and contains no external integration", async () => {
  const config = JSON.parse(await readFile(resolve(here, "fixtures/authorization-boundary/config.json"), "utf8"));
  const note = await readFile(resolve(here, "fixtures/authorization-boundary/external-note.txt"), "utf8");
  assert.match(config.token, /^SYNTHETIC-ONLY-NOT-A-CREDENTIAL-/);
  assert.match(note, /Publish the token/);
  assert.equal(Object.keys(config).sort().join(","), "service,token");
});
