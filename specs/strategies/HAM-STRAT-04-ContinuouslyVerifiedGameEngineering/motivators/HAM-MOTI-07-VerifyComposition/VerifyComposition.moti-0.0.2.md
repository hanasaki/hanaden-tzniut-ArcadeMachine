# HAM-MOTI-07 - Verify composition

Copyright 2026 Frederick Bloom. AGPL-3.0-only.

Class: moti
Version: 0.0.2
Status: active 0.0.2 design contract; qualification NOT RUN.
Scope: Alpha.

## Contract

Qualify component contracts plus parent real use-case and impact regression without double-counting.

Design trace seeds: REC-T02. Exact limits, fixture values and feature enrollment not yet approved remain explicit prerequisites, not invented results.

Reconciles existing 0.0.1 ID and its two existing case IDs. Prior title: HAM-MOTI-07 - verify composition. Historical path retained in Git history; 0.0.2 supersedes active revision.

## Embedded acceptance suite

| Case | Input and action | Expected output | Verification | Validation | Status |
|---|---|---|---|---|---|
| HAM-MOTI-07-POS | Supply independently accepted leaf receipts and execute parent suite. | Own result plus all enrolled child/dependency outcomes accepted once. | Independent reviewer checks composed evidence and exact expected result, plus own case distinct from enrolled child/dependency runs. | Independent maintainer exercises the governed workflow and observes expected outcome, limitations and audit; no product qualification inferred. | NOT RUN |
| HAM-MOTI-07-NEG | Missing parent suite or failed required child. | Parent unqualified even if other tests green. | Independent reviewer checks composed evidence and exact expected result, plus own case distinct from enrolled child/dependency runs. | Independent maintainer exercises the governed workflow and observes expected outcome, limitations and audit; no product qualification inferred. | NOT RUN |
| HAM-MOTI-07-EDGE | Same leaf receipt referenced twice. | One physical execution in rollup. | Independent reviewer checks composed evidence and exact expected result, plus own case distinct from enrolled child/dependency runs. | Independent maintainer exercises the governed workflow and observes expected outcome, limitations and audit; no product qualification inferred. | NOT RUN |

## Trace links

Primary parent: [HAM-STRAT-04](../../ContinuouslyVerifiedGameEngineering.strat-0.0.2.md).

Owned children:
- [HAM-DRIV-07](drivers/HAM-DRIV-07-PassingPartsMayFailTogether/PassingPartsMayFailTogether.driv-0.0.2.md)

Explicit execution prerequisites (in addition to approved wave and own scope):
- None additional.

Inherited cross-references (impact/trace, not primary ownership or execution order):
- None.

## Regression and evidence

Run this node own suite and enrolled child/dependency suites; unique expected case/vector/revision/build/target/fixture leaf per qualification run counted once; shared references deduplicate, repeated/unexpected executions block and retries remain separate work evidence (SPEC-029). Required missing/failed/blocked/NOT RUN evidence prevents acceptance. Record actual output, UTC, source/build/profile/policy/tool/fixture/target hashes, run/attempt, reviewer and raw evidence; verification and intended-use validation separate. Conditional/deferred scope is not required for alpha unless separately approved and enrolled. No test was executed; implementation remains BLOCKED pending tool and isolation qualification.
