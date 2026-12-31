# HAM-STRAT-05 - Content, rights, software and game-state integrity

Copyright 2026 Frederick Bloom. AGPL-3.0-only.

Class: strat
Version: 0.0.2
Status: active 0.0.2 design contract; qualification NOT RUN.
Scope: Alpha.

## Contract

Qualify target/platform distribution, reject unsafe or unreviewed inputs and preserve prior state; use rights and dependency gates.

Design trace seeds: D-05 D-08 REC-T04 REC-T13 REC-T14 REC-T17. Exact limits, fixture values and feature enrollment not yet approved remain explicit prerequisites, not invented results.

Reconciles existing 0.0.1 ID and its two existing case IDs. Prior title: HAM-STRAT-05 - Content, rights, software and game-state integrity.. Historical path retained in Git history; 0.0.2 supersedes active revision.

## Embedded acceptance suite

| Case | Input and action | Expected output | Verification | Validation | Status |
|---|---|---|---|---|---|
| HAM-STRAT-05-POS | Run known admitted package offline on qualified native/browser targets and verify platform/rights inventory. | Both applicable targets and exact package evidence accepted; no unauthorized ambient access. | Independent reviewer checks composed evidence and exact expected result, plus own case distinct from enrolled child/dependency runs. | Independent player or maintainer exercises the stated positive use case and confirms actual outcome, not only a log. | NOT RUN |
| HAM-STRAT-05-NEG | Switch to unsafe input, unsupported target or unreviewed dependency. | Reject or report unavailable; no release admission and prior state unchanged. | Independent reviewer checks composed evidence and exact expected result, plus own case distinct from enrolled child/dependency runs. | Independent intended user observes safe denial or failure, preserved state/artifact as applicable and actionable recovery. | NOT RUN |
| HAM-STRAT-05-EDGE | Browser private/quota denial. | Explicit persistence limitation and safe recovery path. | Independent reviewer checks composed evidence and exact expected result, plus own case distinct from enrolled child/dependency runs. | Independent intended user exercises the named boundary and observes documented result and limitation. | NOT RUN |

## Trace links

Primary parent: product Constitution/charter (owner ratification pending).

Owned children:
- [HAM-MOTI-10](motivators/HAM-MOTI-10-DistributionCompatibility/DistributionCompatibility.moti-0.0.2.md)

Explicit execution prerequisites (in addition to approved wave and own scope):
- None additional.

Inherited cross-references (impact/trace, not primary ownership or execution order):
- None.

## Regression and evidence

Run this node own suite and enrolled child/dependency suites; unique expected case/vector/revision/build/target/fixture leaf per qualification run counted once; shared references deduplicate, repeated/unexpected executions block and retries remain separate work evidence (SPEC-029). Required missing/failed/blocked/NOT RUN evidence prevents acceptance. Record actual output, UTC, source/build/profile/policy/tool/fixture/target hashes, run/attempt, reviewer and raw evidence; verification and intended-use validation separate. Conditional/deferred scope is not required for alpha unless separately approved and enrolled. No test was executed; implementation remains BLOCKED pending tool and isolation qualification.
