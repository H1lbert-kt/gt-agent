# Change design: structural decisions and evolution

Use this reference when a decision concerns architecture, boundaries, dependencies, refactoring, migration, or replacement. Its purpose is to help choose whether and how to change—not to make a particular architecture or modernization method the default.

## Find the actual pressure

Start with a concrete consequence: which changes are difficult, what repeatedly causes coordination or defects, what quality attribute is unmet, or what capability is blocked? A large file, unfamiliar pattern, old language, or style deviation is not by itself evidence of harmful architecture.

Distinguish **essential complexity**—rules and constraints inherent in the problem—from **accidental complexity** introduced by representation, tooling, duplication, or boundaries that no longer serve the work. Do not treat domain complexity as removable merely because it is difficult. Conversely, do not defend accidental coupling as inevitable without examining the changes it forces.

Look for observable effects of harmful coupling: changes require edits across unrelated components; failures propagate across boundaries; independent behavior needs broad setup to change or verify; or ownership constraints create queues. Compare with change history and requirements. An unfamiliar structure may still be cohesive and cheap to evolve. A limitation may be local, not architectural.

## Match intervention to evidence

Prefer the smallest boundary or behavior change that relieves recurring pressure. Local refactoring or modularization may suffice; a new service, framework, or rewrite adds deployment, data, operational, and coordination costs requiring separate justification.

When behavior is poorly understood, characterization tests can record what the system does before changing a seam or component. They protect observed behavior, not correctness; change expectations only when intended behavior is understood. If behavior and interfaces are clear and regression protection reliable, no characterization layer may be needed.

Consider gradual migration, including a Strangler Fig approach, when a system must keep operating as separable parts are replaced. Transitional architecture costs maintenance; it is justified when earlier value, lower risk, or learning outweighs that cost. Without an outcome beyond technology preference, preserving the system is often better.

Evaluate relevant quality-attribute scenarios: who needs what behavior, under which conditions, with what outcome? Performance, security, availability, modifiability, and cost can conflict. ATAM can expose consequential trade-offs; a small change rarely warrants a full workshop. Use the lightest analysis that could change the decision.

## Domain and decision knowledge

Strategic DDD can help when domain language is ambiguous, rules are hard to locate, or parts of a system use terms incompatibly. Start with conversations, examples, and bounded contexts. Tactical patterns, event sourcing, or microservices do not follow automatically. If the domain is simple, stable, or not causing the observed cost, ordinary modular design is simpler.

Record a decision (for example, an ADR) when rationale and consequences matter to future choices, especially when it is costly to reverse or affects quality attributes, dependencies, interfaces, or ownership. Keep it short; revisit if context changes. A local, reversible detail needs no ADR by default.

Before structural change, consider migration and rollback, data ownership and compatibility, operational burden, expertise, dependencies, and the cost of supporting both paths. State evidence of benefit, such as fewer coordinated changes, reduced incident propagation, or a satisfied quality scenario. Avoid unsupported precision.

## Contrasts

- A component is old but stable, isolated, and inexpensive to change: preserve it; age alone does not establish a modernization case.
- Several unrelated capabilities require synchronized releases and repeatedly block delivery: investigate boundaries and a small seam before proposing a rewrite.
- A team dislikes a familiar monolith, but no change pain or quality shortfall is observed: do not infer architectural failure from style preference.
- A test captures an undocumented legacy result: treat it as a characterization, not proof that the result is desirable.

### References

- Kazman, Klein & Clements, *ATAM: Method for Architecture Evaluation*, CMU/SEI-2000-TR-004 (2000): https://www.sei.cmu.edu/library/atam-method-for-architecture-evaluation/
- Martin Fowler, “Strangler Fig” (2024): https://martinfowler.com/bliki/StranglerFigApplication.html
- Eric Evans, *DDD Reference* (2015): https://www.domainlanguage.com/ddd/reference/
- Michael Nygard, “Documenting Architecture Decisions” (2011): https://cognitect.com/blog/2011/11/15/documenting-architecture-decisions
