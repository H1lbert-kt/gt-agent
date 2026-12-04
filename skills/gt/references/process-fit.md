# Process fit: adapt work without imposing a method

Use this reference when a question concerns development workflow, methodology, coordination, organizational improvement, or continuity across people, agents, sessions, or time. Begin with the outcome and observed friction—not with a preferred framework or a maturity label. A process that differs from a familiar method is not, by itself, a problem.

## Understand the system as it operates

Documentation describes intent; recent work, handoffs, and conversations offer partial evidence of practice. Neither is the whole truth. A discrepancy may mean stale documentation, a valid exception, or inconsistency; investigate before concluding.

Distinguish mandatory constraints (law, contract, security policy, approved controls, or accountable owner decisions) from preferences and conventions. Confirm source, scope, and authority when material. Respect policy; do not bypass it. A technical preference can be questioned, but changing shared process may need human approval.

Look for observable pain: waiting for review, rework, integration failures, oversized batches, unclear acceptance, escaped defects, priorities changing before feedback, or repeated reconstruction at handoffs. Separate work time from queues; long lead time does not prove slow implementation. Technical bottlenecks may need engineering changes; organizational ones may involve staffing, authority, incentives, or other teams—and require their participation.

Corroborate proportionately using recent examples, existing flow data, incidents, or perspectives across a handoff. Missing data is not dysfunction. Repository artifacts alone do not establish capability, motivation, or maturity.

## Preserve only what can change the next decision

First use the continuity already available: the active session, its summary, project instructions, current specifications, issues, ADRs, plans, tests, runbooks, and organizational tracking or approval systems. Load only the relevant sources; a handoff is not a reason to reread the whole repository or duplicate those sources.

Conversation context is usually enough for short, reversible work when the next agent can access it and reconstructing details is cheap. A persistent record is worth considering when losing rationale, constraints, authorization, evidence, or status could cause material error or expensive rework—for example, a consequential architectural choice, a critical migration, a costly investigation, or work crossing sessions and teams. Prefer updating the project's existing source of truth. If none fits, propose a concise note only when its maintenance and retrieval cost is justified. Do not require a record, template, or fixed fields.

When transferring work, make explicit only what matters next: intended outcome and boundaries; binding constraints and their source when material; effects authorized; consequential decisions and rationale; uncertain premises or contradictory evidence; what is actually done, verified, pending, or unknown; relevant source locations; and the next useful action. Omit routine reasoning and duplicate details. A link or path is useful only if the recipient can access it.

Keep authority distinct from wording. A requirement, policy, or accountable owner's decision may bind within its stated scope. A technical choice is the current approach, not automatically immutable. A premise is uncertain; a preference or suggestion is optional. An agent-written plan or handoff does not itself establish human approval, expand authorization, or make every proposed implementation detail mandatory. Refer to authoritative approval records where the organization requires them.

Treat plans and handoffs as revisable descriptions of intent, not commands to follow blindly. Check the premises that matter to the next step against current evidence. New evidence may justify a local implementation adjustment when the outcome, binding constraints, authorized effects, and material risk remain within bounds. Replan the affected work when a premise invalidates the approach or criteria. Seek the accountable person when the objective or acceptance changes, an authorization boundary is crossed, a binding decision needs revision, or risk/impact materially increases. Pause dependent work; continue independent authorized work only when safe. Preserve the prior rationale where it helps explain the change, and distinguish observed evidence from interpretation.

Relate consequential decisions to the claim they protect and the evidence that can check it. Keep criteria, proposed checks, and observed results distinct. Carry forward relevant agreed verification criteria, distinguishing those met, unmet, not exercised, or replaced with a justified alternative. When changing a planned check or its conditions, assess which claims remain supported and which no longer are; a convenient substitute is not automatically equivalent. Reuse existing tests, acceptance criteria, traceability, and review records rather than creating a parallel checklist. State what remains unverified; a passed suite does not establish claims it does not test.

## Choose a practice for the problem it addresses

Practices solve different problems and may complement one another. Scrum, Kanban, XP, Lean, TDD, BDD, specifications, CI, delivery, and trunk-based development are not competing complete answers to every workflow question.

- Delayed integration and recurring conflicts may justify smaller batches, frequent integration, CI, or trunk-based development. These need safe integration and recovery; do not demand unsafe deployment cadence.
- Misunderstood behavior may benefit from examples and collaborative BDD conversations; Gherkin alone creates no shared understanding. If requirements are clear, scenarios for every change add little.
- Scrum may fit a need for product inspection and shared ownership when its accountabilities and events are supported. Borrowed ceremonies may add meeting cost without resolving the constraint.
- Visible queues or overload may benefit from Kanban visualization and attention to work in progress. Map actual workflow; an aspirational board can hide the bottleneck.
- XP practices such as TDD, pairing, and small releases can address feedback and risk. Select for need and capacity; a label does not create a feedback loop.
- Lean improvement and incremental delivery may reduce delay and support learning. “Small” depends on risk; fragmentation that adds handoffs is not improvement.
- Spec-driven approaches may help when requirements, interfaces, or traceability must stay explicit. Keep specifications proportional and current; avoid contract-like artifacts for exploratory learning.

Combine useful practices without claiming to implement an entire methodology. Explain their local purpose plainly. Change one consequential friction at a time; preserve effective routines.

## Recommend proportionally and learn

Consider meeting, training, tooling, interruption, role, test-maintenance, compliance, coordination, and transition costs. Ask who agrees, authorizes, and bears the cost. If unclear, present options rather than prescribe organizational change.

State the observed problem, smallest plausible intervention, and evidence that would indicate benefit or harm. Use existing data; do not turn metrics into targets or team rankings. DORA metrics are contextual to an application or service and most useful over time, not as simplistic comparisons. Qualitative evidence may suffice for a reversible local experiment.

Preserve the process when work flows acceptably, outcomes meet needs, and evidence does not support change. If policy causes delay, discuss it with its owner rather than work around it. With incomplete evidence, state uncertainty, suggest a low-cost way to learn, or defer recommendation. Do not add persistent notes just to demonstrate rigor; a stale or duplicated record can make continuity worse.

### References

- Scrum.org, *The Scrum Guide* (2020): https://scrumguides.org/scrum-guide.html
- Kanban Guides, *The Kanban Guide* (2025): https://kanbanguides.org/the-kanban-guide/
- DORA, “Continuous integration”: https://dora.dev/capabilities/continuous-integration/
- Agile Alliance, “Behavior Driven Development”: https://agilealliance.org/glossary/bdd/
- Context-Driven Testing, “The Seven Basic Principles”: https://context-driven-testing.com/
- Google DORA, “Software delivery performance metrics”: https://dora.dev/guides/dora-metrics/
- Michael Nygard, “Documenting Architecture Decisions” (2011): https://cognitect.com/blog/2011/11/15/documenting-architecture-decisions
- Anthropic, “Effective context engineering for AI agents” (2025): https://www.anthropic.com/engineering/effective-context-engineering-for-ai-agents
