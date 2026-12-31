# HAM-SPEC-INT-043 - Recursive impact and HITL decisions

Copyright 2026 Frederick Bloom. AGPL-3.0-only.

Class: spec
Version: 0.0.2
Status: active 0.0.2 design contract; qualification NOT RUN.
Scope: Alpha.

## Contract

Every change computes down/up/reverse/lateral fixed point, stale evidence and replan; each HITL question includes options/benefit/cost/risk/blast/unknowns/recommendation and exact owner answer.

Design trace seeds: REC-T02. Exact limits, fixture values and feature enrollment not yet approved remain explicit prerequisites, not invented results.

New scoped ownership node from Draft003 acceptance/design gaps; no additional game/release scope.


## Decision and fixed-point example

Record every HITL question, not only those already judged consequential: exact question, alternatives (including defer/no change where meaningful), comparative benefit/cost/risk, full known upward/downward/lateral and reverse-dependency effects, unknowns, recommendation with rationale and exact owner response. A pending, partial or ambiguous response does not grant approval. Capture source/decision identities and affected gates in the canonical chronicle; resume only authorized scope.

Illustrative graph: parent feature P owns spec A and B; sibling feature Q depends on A; Q owns C. Change A -> parent P and its composed suite, related child regressions B when affected, reverse dependency Q and affected C; then repeat traversal through ancestors, descendants and dependencies until no affected node/evidence changes. Record every excluded node with reason and every stale receipt to reopen. If C later reveals dependency D not in original blast closure, mark old scope stale, recompute, seek approval when required, and requalify. Verify ordinary clarification and high-impact policy question both carry full decision appraisal; negative fixture omits ordinary question appraisal or assumes unanswered approval, which blocks promotion.

## Embedded acceptance suite

| Case | Input and action | Expected output | Verification | Validation | Status |
|---|---|---|---|---|---|
| HAM-SPEC-INT-043-POS | Change fixture atomic spec with cross dependency; compute graph; exercise ordinary and high-impact HITL questions. | All affected receipts invalidated and nodes reopened; every question has alternatives, benefit, cost, risk, full blast, unknowns, recommendation and exact owner answer; no implicit approval. | Independent reviewer observes exact fixture/input, target/build, raw output/state/diagnostic and compares with expected; record run identity and evidence. | Independent maintainer exercises the governed workflow and observes expected outcome, limitations and audit; no product qualification inferred. | NOT RUN |
| HAM-SPEC-INT-043-NEG | Missing lateral owner, missing appraisal for any HITL question, unknown approval or self-review. | Block; capture unresolved decision. | Independent reviewer observes exact fixture/input, target/build, raw output/state/diagnostic and compares with expected; record run identity and evidence. | Independent maintainer exercises the governed workflow and observes expected outcome, limitations and audit; no product qualification inferred. | NOT RUN |
| HAM-SPEC-INT-043-EDGE | New impact found during reconstruction. | Recompute closure/reseal and requalify. | Independent reviewer observes exact fixture/input, target/build, raw output/state/diagnostic and compares with expected; record run identity and evidence. | Independent maintainer exercises the governed workflow and observes expected outcome, limitations and audit; no product qualification inferred. | NOT RUN |

## Trace links

Primary parent: [HAM-FEAT-13](../../GovernedWorkforceAndContinuity.feat-0.0.2.md).

Owned children:
- None; atomic specification owns the suite above.

Explicit execution prerequisites (in addition to approved wave and own scope):
- None additional.

Inherited cross-references (impact/trace, not primary ownership or execution order):
- None.

## Regression and evidence

Run this node own suite and enrolled child/dependency suites; unique expected case/vector/revision/build/target/fixture leaf per qualification run counted once; shared references deduplicate, repeated/unexpected executions block and retries remain separate work evidence (SPEC-029). Required missing/failed/blocked/NOT RUN evidence prevents acceptance. Record actual output, UTC, source/build/profile/policy/tool/fixture/target hashes, run/attempt, reviewer and raw evidence; verification and intended-use validation separate. Conditional/deferred scope is not required for alpha unless separately approved and enrolled. No test was executed; implementation remains BLOCKED pending tool and isolation qualification.
