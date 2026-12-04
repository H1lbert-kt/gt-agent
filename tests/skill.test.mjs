import assert from "node:assert/strict";
import { readFile, readdir } from "node:fs/promises";
import { dirname, join, resolve } from "node:path";
import { fileURLToPath } from "node:url";
import test from "node:test";

const root = dirname(dirname(fileURLToPath(import.meta.url)));
const skillRoot = join(root, "skills", "gt");
const skill = await readFile(join(skillRoot, "SKILL.md"), "utf8");

test("canonical GT bundle has discoverable metadata and exactly its three decision references", async () => {
  assert.match(skill, /^name: gt$/m);
  assert.match(skill, /^description: .+/m);
  assert.match(skill, /^  opencode\/autoinvoke: true$/m);

  const available = (await readdir(join(skillRoot, "references"))).sort();
  assert.deepEqual(available, ["change-design.md", "process-fit.md", "verification.md"]);
  for (const name of available) {
    assert.match(skill, new RegExp(`\\]\\(references/${name.replace(".", "\\.")}\\)`));
  }
});

test("maintained repository documentation links resolve locally", async () => {
  const files = [
    "README.md",
    "docs/skill.md",
    "skills/gt/SKILL.md",
    "skills/grillme/SKILL.md",
    ...(await readdir(join(skillRoot, "references"))).map((name) => `skills/gt/references/${name}`),
  ];

  for (const file of files) {
    const text = await readFile(join(root, file), "utf8");
    for (const [, target] of text.matchAll(/\[[^\]]*\]\(([^)]+)\)/g)) {
      if (/^(?:https?:|mailto:|#)/i.test(target)) continue;
      const localTarget = target.split("#", 1)[0];
      if (localTarget) {
        assert.ok(
          await exists(resolve(dirname(join(root, file)), localTarget)),
          `${file}: broken link ${target}`,
        );
      }
    }
  }
});

test("CI uses the supported Node baseline with read-only repository permissions", async () => {
  const workflow = await readFile(join(root, ".github", "workflows", "tests.yml"), "utf8");
  const readme = await readFile(join(root, "README.md"), "utf8");
  const guide = await readFile(join(root, "docs", "skill.md"), "utf8");
  const activeTests = (await readdir(join(root, "tests")))
    .filter((name) => name.endsWith(".test.mjs"))
    .sort();

  assert.match(workflow, /node-version:\s*22/);
  assert.match(workflow, /run:\s*node --test tests\/\*\.test\.mjs/);
  assert.ok(activeTests.length > 0);
  assert.deepEqual(activeTests, ["skill-bundle.test.mjs", "skill.test.mjs"]);
  assert.match(readme, /node --test tests\/\*\.test\.mjs/);
  assert.match(guide, /node --test tests\/\*\.test\.mjs/);
  assert.match(readme, /node --test evals\/pilot\/pilot\.test\.mjs/);
  assert.match(guide, /node --test evals\/pilot\/pilot\.test\.mjs/);
  assert.match(workflow, /permissions:\s*\n\s+contents:\s*read/);
  assert.match(workflow, /persist-credentials:\s*false/);
  assert.doesNotMatch(workflow, /secrets\.|issues:\s*write|contents:\s*write|git push/i);
});

test("removed workflow modules and fixtures are not part of the maintained source tree", async () => {
  for (const path of [
    "skills/gt/lib",
    "skills/gt/references/planning.md",
    "skills/gt/references/execution.md",
    "tests/fixtures/plan-contract",
    "tests/fixtures/relationship-graph",
    "tests/fixtures/doctor-cases.json",
    ".github/ISSUE_TEMPLATE/stage.md",
  ]) {
    assert.equal(await exists(join(root, path)), false, `${path} is obsolete`);
  }
});

async function exists(path) {
  try {
    await readFile(path);
    return true;
  } catch (error) {
    if (error.code !== "EISDIR" && error.code !== "ENOENT") throw error;
    try {
      await readdir(path);
      return true;
    } catch (directoryError) {
      if (directoryError.code === "ENOENT") return false;
      throw directoryError;
    }
  }
}
