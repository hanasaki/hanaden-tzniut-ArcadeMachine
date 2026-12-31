# HAM-DRIV-08 - Unmanaged delegation

Copyright 2026 Frederick Bloom. AGPL-3.0-only.

Class: driv
Version: 0.0.2
Status: active 0.0.2 design contract; qualification NOT RUN.
Scope: Alpha.

## Contract

Mitigate uncontrolled scope via recursive grants, containment, review and promotion controls.

Design trace seeds: REC-T02 REC-T01. Exact limits, fixture values and feature enrollment not yet approved remain explicit prerequisites, not invented results.

Reconciles existing 0.0.1 ID and its two existing case IDs. Prior title: HAM-DRIV-08 - unmanaged delegation. Historical path retained in Git history; 0.0.2 supersedes active revision.

## Embedded acceptance suite

| Case | Input and action | Expected output | Verification | Validation | Status |
|---|---|---|---|---|---|
| HAM-DRIV-08-POS | Return bounded candidate with containment/audit. | Exact parent reconstruction accepted. | Independent reviewer checks composed evidence and exact expected result, plus own case distinct from enrolled child/dependency runs. | Independent maintainer exercises the governed workflow and observes expected outcome, limitations and audit; no product qualification inferred. | NOT RUN |
| HAM-DRIV-08-NEG | Missing sandbox proof or worker Git. | Block; no promotion. | Independent reviewer checks composed evidence and exact expected result, plus own case distinct from enrolled child/dependency runs. | Independent maintainer exercises the governed workflow and observes expected outcome, limitations and audit; no product qualification inferred. | NOT RUN |
| HAM-DRIV-08-EDGE | Interrupted session. | Preserve evidence; freeze affected assignment. | Independent reviewer checks composed evidence and exact expected result, plus own case distinct from enrolled child/dependency runs. | Independent maintainer exercises the governed workflow and observes expected outcome, limitations and audit; no product qualification inferred. | NOT RUN |

## Trace links

Primary parent: [HAM-MOTI-08](../../GovernedWorkforce.moti-0.0.2.md).

Owned children:
- [HAM-FEAT-13](features/HAM-FEAT-13-GovernedWorkforceAndContinuity/GovernedWorkforceAndContinuity.feat-0.0.2.md)

Explicit execution prerequisites (in addition to approved wave and own scope):
- None additional.

Inherited cross-references (impact/trace, not primary ownership or execution order):
- [HAM-FEAT-10](../../../HAM-MOTI-07-VerifyComposition/drivers/HAM-DRIV-07-PassingPartsMayFailTogether/features/HAM-FEAT-10-EngineeringProcess/EngineeringProcess.feat-0.0.2.md)

## Regression and evidence

Run this node own suite and enrolled child/dependency suites; unique expected case/vector/revision/build/target/fixture leaf per qualification run counted once; shared references deduplicate, repeated/unexpected executions block and retries remain separate work evidence (SPEC-029). Required missing/failed/blocked/NOT RUN evidence prevents acceptance. Record actual output, UTC, source/build/profile/policy/tool/fixture/target hashes, run/attempt, reviewer and raw evidence; verification and intended-use validation separate. Conditional/deferred scope is not required for alpha unless separately approved and enrolled. No test was executed; implementation remains BLOCKED pending tool and isolation qualification.
