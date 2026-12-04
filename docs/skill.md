# GT: experimental engineering judgment

GT is an experimental OpenCode skill for adaptive software-engineering judgment. Its purpose is to help an agent choose a proportionate response to a real engineering request—not to prescribe a complete development lifecycle.

The maintained source is [`../skills/gt/SKILL.md`](../skills/gt/SKILL.md). Its three optional references are [`change-design.md`](../skills/gt/references/change-design.md), [`verification.md`](../skills/gt/references/verification.md), and [`process-fit.md`](../skills/gt/references/process-fit.md).

## Problem and approach

An agent may accept a proposed solution without examining the problem, repeat an expensive check without learning more, apply a familiar framework despite a poor fit, or lose important decisions at a handoff. GT encourages it to:

1. Identify the outcome, material constraints, and effects the user authorized.
2. Inspect relevant evidence and assess the problem, alternatives, risks, and uncertainty.
3. Choose an answer, focused investigation, clarification, recommendation, or authorized action as appropriate.
4. Preserve only context that could change a later decision.
5. Verify work proportionately and distinguish what was checked from what remains unknown.

These are judgment cues, not a mandatory checklist or prescribed sequence. A clear, low-risk request may require no formal plan.

## Specialized knowledge

The three references are optional aids:

- **Change Design** helps with consequential structural decisions and their trade-offs.
- **Verification** helps select and interpret evidence for claims, defects, and changes.
- **Process Fit** helps assess workflow adaptation and continuity across agents, sessions, and people.

The core directs the agent to consult a reference when its distinctions could improve a consequential decision. It does not require reading every reference or consulting one merely because a keyword appears.

## Adapting to projects and organizations

GT asks the agent to inspect project instructions and evidence before proposing a process. Existing practices are context, not automatically policy or proof of effectiveness. Binding policy and owner decisions must be respected; technical conventions may be questioned when evidence warrants it. GT favors the smallest useful intervention and allows preserving the current approach.

It does not require a specific issue tracker, architecture, planning framework, approval ceremony, test style, or delivery cadence. Organizational changes may require decisions from people with authority and participation from those who bear their cost.

## Continuity between planning and implementation

A plan or handoff is revisable guidance, not proof of approval and not a reason to continue after important assumptions change. Relevant objectives, constraints, authorization, consequential rationale, uncertainty, progress, and verification criteria should remain available to the next decision.

Local implementation details can adapt when outcome, binding constraints, authorized effects, and material risks remain within bounds. If a premise invalidates the approach, replan the affected work. When a planned check or its conditions change, assess which claims the substitute still supports. Report criteria as met, unmet, not exercised, or replaced with a justified alternative; an approximate check is not automatically equivalent.

This is contextual continuity, not a separate state database or a rigid plan contract. The agent should prefer existing project sources and avoid duplicating records without a material need.

## Difference from rigid methodologies

GT does not define modes, compulsory phases, fixed plan templates, or a universal workflow. It can use practices such as testing, architecture review, or process measurement when they address the observed problem, but it does not prescribe them by label. It may answer, investigate, ask, recommend, or act; those are options, not required gates.

GT is also not an enforcement layer. OpenCode permissions and applicable project or organizational controls remain authoritative. A skill instruction cannot guarantee that an agent will obey an authorization boundary.

## Evidence, observations, and limits

One reported full engineering cycle produced promising observations and specific concerns: repeated full-suite runs did not add much causal information; an implementation adaptation changed validation conditions without adequate evidence for its rationale; and some planned checks were not exercised. These observations motivated limited wording improvements. One cycle is not representative evidence of general behavior.

A separate three-session comparative smoke attempt was invalidated by contamination between conditions and failure to confirm prototype activation. It cannot support A/B/C conclusions. Deterministic repository tests check selected file structure, reference links, and bundle utility behavior. They do not test model responses or establish that GT changes outcomes.

Run the active product and repository tests with Node.js 22:

```sh
node --test tests/*.test.mjs
```

Historical pilot fixture checks are separate and are not included in that command:

```sh
node --test evals/pilot/pilot.test.mjs
```

No controlled comparison currently demonstrates improvement, reduced cost, or superiority over conventional agents. Behavior may vary with model, context, tools, project instructions, and environment. The pilot materials under `../evals/pilot/` are exploratory and their local tests validate fixture consistency only, not behavioral validity.

## Installation and use

Follow installation and synchronization instructions in the repository [README](../README.md). Install GT in a supported OpenCode skills directory, then confirm that the `gt` skill is available in the current session. Use natural language or `@gt`; no separate command language is required.

The optional [Grill Me](../skills/grillme/SKILL.md) skill can help stress-test a consequential human decision. It is separate and not a prerequisite for GT.
