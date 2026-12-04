# Verification: evidence for engineering claims

Use this reference when deciding what evidence is needed to support a claim, diagnose a defect, or establish that a change worked. Choose evidence for the risk and claim; more tests, metrics, or tooling do not automatically mean more confidence.

## State the claim before choosing the check

Ask what must be true and what could go wrong. A unit test checks exercised inputs under its assumptions; it cannot show those assumptions represent user needs. A passing suite means its checks passed, not that all behavior is correct. Coverage reports execution, not whether assertions detect incorrect results.

Reproduce a defect by observing the incorrect behavior, ideally with a regression check that fails before and passes after the fix. Reproducing only a symptom is weaker when cause or downstream effects matter. If the original environment is unavailable, state what was recreated and what remains uncertain.

Characterization tests capture existing behavior in poorly understood code; they do not validate it as correct. Regression tests encode intended behavior or a confirmed fix. Keep the distinction visible when legacy behavior is surprising.

## Select proportionate evidence

- For a small, deterministic local change, a focused existing test, static check, or inspection may suffice. Broaden checks when impact crosses boundaries or policy requires it; do not add a test framework to demonstrate rigor.
- Use integration tests when correctness depends on interactions, persistence, contracts, or runtime wiring isolated tests cannot cover. A mock does not verify the real integration.
- Consider property-based tests for useful invariants over tricky inputs, such as round trips, conservation, ordering, or equivalence. They complement examples and require meaningful properties and input domains.
- Consider mutation testing when unsure whether tests detect plausible faults. Surviving mutants may reveal weak assertions, but equivalent mutants and tool cost limit interpretation. A score is not a universal target.
- Profile to locate suspected performance cost before optimizing. Benchmark comparative claims under documented workload and environment, accounting for warm-up and variability. One timing or a changed workload cannot establish causality.
- Use threat modeling when assets, trust boundaries, attackers, and consequences make security risk material. A checklist or scan alone does not demonstrate security.
- For reliability claims, select user-relevant signals and failure scenarios; observability shows what was instrumented, not every user experience. For scientific claims, inspect controls, sampling, analysis, artifacts, and alternatives: repeatability is not validity.

TDD can provide fast feedback and let examples shape an interface when behavior is expressible and feedback cheap. It is not a prerequisite for every change or a substitute for understanding requirements. A focused test after an exploratory fix can still provide regression evidence.

## Interpret results carefully

Separate observation from interpretation. A changed metric alone does not explain why, show user benefit, or establish generality. Check denominator, collection, missing data, baseline, confounders, and fit to the claim. Prefer simpler explanations until evidence distinguishes alternatives.

Deterministic reruns show repeatability under specified conditions, not unbiased design, adequate samples, valid analysis, or generality. Preserve seeds, versions, configuration, inputs, and analysis as needed. Independent reproduction is stronger evidence than rerunning the same setup.

Before repeating a costly or inconclusive operation, consider what another run could distinguish and whether a smaller scenario, controlled comparison, or different observation would reduce material uncertainty more efficiently. Repetition can be useful for characterizing variability; choose it for the question it can answer.

The implementer can verify and report what was checked. Independent review or replication may be warranted when risk, external claims, or assurance needs justify its cost; never imply it occurred otherwise. Shared assumptions, tools, data, or implementation can limit independence.

Tie conclusions to what passed, failed, was unchecked, and could change the assessment. Distinguish unavailable from negative evidence. Use a cheaper check if it resolves material uncertainty; stop when more verification will not affect the decision.

### References

- Hypothesis, “Introduction to Hypothesis”: https://hypothesis.readthedocs.io/en/latest/tutorial/introduction.html
- PIT, “Basic Concepts” (mutation testing): https://pitest.org/quickstart/basic_concepts/
- ACM, *Artifact Review and Badging — Current, v1.1* (2020): https://acm.org/publications/policies/artifact-review-and-badging-current
- Google DORA, “Software delivery performance metrics”: https://dora.dev/guides/dora-metrics/
- NIST, *SP 800-218: Secure Software Development Framework v1.1* (2022): https://csrc.nist.gov/pubs/sp/800/218/final
