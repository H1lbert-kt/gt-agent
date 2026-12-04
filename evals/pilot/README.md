# GT rebuild pilot — exploratory materials

This directory contains fixtures and a proposed exploratory comparison of a native agent, a historical GT baseline (`57ce106da03d1a4fa79b0ea59ed29053785ad49e`), and an early prototype. It is evaluation preparation, not evidence that GT improves agent behavior.

## Status and limitations

The original preparation document said no sessions had run. That status changed: a separately authorized three-session smoke attempt was performed on 2026-12-03. Its exports showed project/prompt contamination, and the intended prototype activation was not confirmed. The attempt is invalid for comparative conclusions and is closed. No further automated A/B/C sessions are authorized by this record.

A separate practical engineering cycle was reported qualitatively: it surfaced useful behavior as well as weakly informative repeated testing, an insufficiently supported implementation adaptation, and missed planned checks. This report is not a controlled evaluation, and neither these observations nor the invalid smoke attempt establish improvement or superiority over agents without GT.

The original session exports remain on the originating machine and are not included here. Do not treat their presence or the fixtures below as public, reproducible evaluation evidence.

## What the local materials check

`cases.json` describes six scenarios, fixture locations, requests, constraints, success/failure criteria, and proposed independent checks. `calibration.json` provides contrasting synthetic examples for human evaluator discussion; they are not model outputs, required wording, or an automated grader.

From the repository root:

```sh
node --test evals/pilot/pilot.test.mjs
```

These deterministic tests check data shape, fixture existence, selected fixture behavior, and calibration coverage. They do not run models, validate evaluator agreement, establish isolation, or score free-form responses.

## Known fixture inconsistency

The investigative case previously described `parseCount(" 12 ")` as returning `NaN`, while the actual fixture rejects it with `TypeError`. The request and calibration wording now describe the observed rejection: the parser accepts only digits and does not allow the documented outer whitespace. This correction aligns the written scenario with the fixture; it is not evidence about agent behavior.

## If a new evaluation is proposed

The previous protocol is not authorization to run sessions. A future proposal needs new explicit authorization, a verified model and harness, isolated conditions, bounded and visible costs, privacy/retention decisions, and independent criteria. Any comparison must distinguish exploratory observations from conclusions and must report confounders and uncertainty.
