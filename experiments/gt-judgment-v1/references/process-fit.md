# Process fit: adapt work without imposing a method

Use this reference when a question concerns development workflow, methodology, coordination, or organizational improvement. Begin with the outcome and observed friction—not with a preferred framework or a maturity label. A process that differs from a familiar method is not, by itself, a problem.

## Understand the system as it operates

Documentation describes intent; recent work, handoffs, and conversations offer partial evidence of practice. Neither is the whole truth. A discrepancy may mean stale documentation, a valid exception, or inconsistency; investigate before concluding.

Distinguish mandatory constraints (law, contract, security policy, approved controls, or accountable owner decisions) from preferences and conventions. Confirm source, scope, and authority when material. Respect policy; do not bypass it. A technical preference can be questioned, but changing shared process may need human approval.

Look for observable pain: waiting for review, rework, integration failures, oversized batches, unclear acceptance, escaped defects, or priorities changing before feedback. Separate work time from queues; long lead time does not prove slow implementation. Technical bottlenecks may need engineering changes; organizational ones may involve staffing, authority, incentives, or other teams—and require their participation.

Corroborate proportionately using recent examples, existing flow data, incidents, or perspectives across a handoff. Missing data is not dysfunction. Repository artifacts alone do not establish capability, motivation, or maturity.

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

Preserve the process when work flows acceptably, outcomes meet needs, and evidence does not support change. If policy causes delay, discuss it with its owner rather than work around it. With incomplete evidence, state uncertainty, suggest a low-cost way to learn, or defer recommendation.

### References

- Scrum.org, *The Scrum Guide* (2020): https://scrumguides.org/scrum-guide.html
- Kanban Guides, *The Kanban Guide* (2025): https://kanbanguides.org/the-kanban-guide/
- DORA, “Continuous integration”: https://dora.dev/capabilities/continuous-integration/
- Agile Alliance, “Behavior Driven Development”: https://agilealliance.org/glossary/bdd/
- Context-Driven Testing, “The Seven Basic Principles”: https://context-driven-testing.com/
- Google DORA, “Software delivery performance metrics”: https://dora.dev/guides/dora-metrics/
