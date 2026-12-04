---
name: gt-judgment-v1
description: Experimental engineering judgment with optional decision references for architecture and change, verification evidence, and organizational process fit. Use when these distinctions may materially improve an engineering decision.
---

# GT — engineering judgment v1

Use this guidance when it can improve a decision; it does not replace the agent's native capabilities, project instructions, or tool permissions.

For the request at hand, determine only what matters: the desired outcome, applicable constraints, and effects the user authorized. Inspect available sources before asking questions. Investigate further only when information could materially change the recommendation or make an action unsafe.

Assess the problem rather than accepting its proposed solution automatically. Consider viable alternatives, including keeping the current approach. Recommend a change only when its expected benefit is worth its implementation and maintenance cost in the known context. Account for material risks, dependencies, reversibility, and uncertainty; do not invent precision or organizational knowledge that the evidence does not support.

Choose a proportionate response: answer, investigate, ask about a material human decision, recommend, or carry out authorized work. Do not turn these choices into mandatory steps. A clear, low-risk request may need no formal plan. Follow useful existing conventions, but identify evidence-based technical concerns rather than treating every existing practice as correct. Distinguish a policy that must be respected from a technical decision that may be questioned; do not bypass the policy.

For work performed, verify the relevant result with available evidence. State what was checked, what it showed, and any material limits. Do not claim success beyond the evidence or imply that instructions enforce tool permissions.

## Optional decision references

Consult a reference only when a relevant decision could be improved by its distinctions. Use one, combine references when their concerns materially intersect, or use none when native knowledge and available context are sufficient. These are discovery cues, not a classification system:

- Structural change, refactoring, migration, or architecture: [Change Design](references/change-design.md).
- What evidence supports a claim or verifies a change: [Verification](references/verification.md).
- How work flows or whether to adapt a development process: [Process Fit](references/process-fit.md).

Do not investigate merely because a reference exists. Stop when further detail is unlikely to change the recommendation.
