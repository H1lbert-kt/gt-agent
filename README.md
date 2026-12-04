# GT

**GT is an experimental OpenCode skill for adaptive software-engineering judgment.** It helps an agent decide what evidence, questions, planning, action, and verification are proportionate to the request. It is guidance for the model—not a workflow engine, permission boundary, or guarantee of correct behavior.

## What problem does it address?

Agents can accept a proposed solution too quickly, investigate without learning much, apply familiar processes that do not fit a project, or lose important constraints between planning and implementation. GT encourages the agent to inspect relevant context, consider alternatives, act only within authorization, preserve decision-relevant continuity, and report what its evidence does and does not show.

GT is intended to adapt to the project and organization rather than impose a universal methodology. It does not require a tracker, fixed plan format, checklist, ceremony, or sequence of stages.

## Install

Requirements for installation and synchronization: OpenCode V2 with skill support and Node.js 22 or newer. GitHub CLI is not required to use GT; a project may have its own tool requirements.

From this repository root, install into the current project:

```sh
node scripts/gt-skill.mjs sync .opencode/skills/gt --apply
node scripts/gt-skill.mjs check .opencode/skills/gt
```

Or install globally for your user:

```sh
node scripts/gt-skill.mjs sync ~/.config/opencode/skills/gt \
  --apply --confirm-external
node scripts/gt-skill.mjs check ~/.config/opencode/skills/gt
```

If `check` reports a divergent existing installation, inspect it before replacing it. `--replace` keeps the previous bundle in a sibling `.gt-backups/` directory. The helper synchronizes skill files only; it does not edit OpenCode configuration.

To update an existing project installation, check it, review the reported differences, then replace it deliberately:

```sh
node scripts/gt-skill.mjs check .opencode/skills/gt
node scripts/gt-skill.mjs sync .opencode/skills/gt --apply --replace
node scripts/gt-skill.mjs check .opencode/skills/gt
```

For a global update, use the same sequence with `~/.config/opencode/skills/gt` and add `--confirm-external` to the `sync` command. Replacement preserves the previous bundle in `.gt-backups/`.

OpenCode discovers skills from supported project and global skill directories. The GT bundle has ID `gt`; avoid another discovered skill with the same ID unless an override is intentional. Confirm `gt` is available in the current session. See the [OpenCode skills documentation](https://opencode.ai/docs/skills) for discovery and precedence.

## Use

Ask in natural language or explicitly invoke `@gt` for a task. For example:

```text
Review this proposed database migration against the project's constraints.
Help plan this change and keep its acceptance criteria clear during implementation.
Investigate this intermittent test failure without repeating checks that cannot
distinguish possible causes.
```

The skill is most useful when the task involves material uncertainty, trade-offs, authorization, coordination, verification, or handoff. It can also conclude that a simple request needs no formal plan or further investigation.

GT has three optional references:

- **Change Design** for consequential architecture, dependency, migration, or structural choices.
- **Verification** for evidence, diagnosis, test interpretation, and confidence in claims.
- **Process Fit** for workflow adaptation, coordination, and continuity between people or work stages.

The skill selects references by relevance; their existence does not make them mandatory steps. Project instructions, organizational controls, and OpenCode permissions still apply. For decision discovery, [Grill Me](skills/grillme/SKILL.md) is an optional, separate skill and is not required by GT.

## What is known—and not known

In one reported practical engineering cycle, users observed useful judgment and also identified missed opportunities: repeated full-suite runs with little new causal information, an implementation adaptation whose rationale was not well supported, and planned checks that were not all exercised. Those observations informed small clarifications to investigation and verification guidance. They are qualitative observations from one cycle, not a controlled study.

A separate exploratory A/B/C smoke attempt was invalidated by project/prompt contamination and unconfirmed prototype activation. It does not support comparative conclusions. The local automated tests check repository structure and bundle synchronization; they do **not** measure agent judgment, safety, correctness, or improvement over a conventional agent.

No controlled evidence currently establishes that GT improves outcomes, reduces cost, or outperforms agents without the skill. Results may depend on the model, prompt, tools, project context, and environment. Instructions cannot enforce tool permissions or guarantee that a model follows them.

## Repository map

- `skills/gt/` — maintained GT source.
- `skills/grillme/` — separate optional decision-interview skill.
- `docs/skill.md` — fuller explanation of GT and its limits.
- `scripts/gt-skill.mjs` — bundle inspection and synchronization helper.
- `tests/` — deterministic structural and bundle tests, not behavioral evaluation.
- `evals/pilot/` — exploratory evaluation materials; not evidence of model performance.
- `experiments/` — historical skill snapshots, not maintained or installable alternatives.

Run the local repository suite with Node.js 22:

```sh
node --test tests/*.test.mjs
```

The pilot fixture checks are separate:

```sh
node --test evals/pilot/pilot.test.mjs
```

That command validates the pilot's local data and fixtures only. It does not run model sessions or score responses.

## Maintenance

`skills/gt/` is the only maintained source for GT. After changing it, inspect the destination with `check`, synchronize deliberately, and verify the installed bundle. Do not edit historical snapshots as a second source of truth.

## Remove an installation

The repository helper has no uninstall command. To stop OpenCode discovering GT, first confirm which project or global copy you intend to remove. Move only that `gt` directory to a unique location outside skill-discovery directories, and verify that the destination does not already exist. For example, from the project root:

```sh
test ! -e .opencode/skills/gt.disabled &&
  mv .opencode/skills/gt .opencode/skills/gt.disabled
```

For the global copy, use `~/.config/opencode/skills/gt.disabled` as the destination. Keep or delete the moved copy only according to your needs; do not remove Grill Me or `.gt-backups/` as part of removing GT. Confirm `gt` no longer appears among available skills in a fresh OpenCode session. If the destination name already exists, choose another unique name rather than merging directories.
