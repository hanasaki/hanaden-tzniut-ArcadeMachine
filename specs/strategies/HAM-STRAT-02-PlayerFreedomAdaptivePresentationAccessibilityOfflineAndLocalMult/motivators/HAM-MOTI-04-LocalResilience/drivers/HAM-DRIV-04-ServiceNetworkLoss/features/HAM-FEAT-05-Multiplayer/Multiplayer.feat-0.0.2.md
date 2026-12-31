# HAM-FEAT-05 - Local multiplayer

Copyright 2026 Frederick Bloom. AGPL-3.0-only.

Class: feat
Version: 0.0.2
Status: active 0.0.2 design contract; qualification NOT RUN.
Scope: Conditional.

## Contract

Game-declared same-device seats only after explicit scope and independent tests; network multiplayer deferred.

Design trace seeds: REC-T18 D-06. Exact limits, fixture values and feature enrollment not yet approved remain explicit prerequisites, not invented results.

Not a mandatory alpha release gate unless explicitly enrolled by owner. No feature execution or unsupported claim before authorization; negative unavailability applies where specified.

Reconciles existing 0.0.1 ID and its two existing case IDs. Prior title: HAM-FEAT-05 - multiplayer. Historical path retained in Git history; 0.0.2 supersedes active revision.

## Embedded acceptance suite

| Case | Input and action | Expected output | Verification | Validation | Status |
|---|---|---|---|---|---|
| HAM-FEAT-05-POS | Approved two-seat fixture maps separate devices and concurrent actions. | Declared deterministic per-player effects, no leakage. | Independent reviewer checks composed evidence and exact expected result, plus own case distinct from enrolled child/dependency runs. | Independent player or maintainer exercises the stated positive use case and confirms actual outcome, not only a log. | NOT RUN |
| HAM-FEAT-05-NEG | Unapproved/disconnected seat acts. | Deny or neutralize. | Independent reviewer checks composed evidence and exact expected result, plus own case distinct from enrolled child/dependency runs. | Independent intended user observes safe denial or failure, preserved state/artifact as applicable and actionable recovery. | NOT RUN |
| HAM-FEAT-05-EDGE | Single-seat game. | No forced extra seat or unsupported claim. | Independent reviewer checks composed evidence and exact expected result, plus own case distinct from enrolled child/dependency runs. | Independent intended user exercises the named boundary and observes documented result and limitation. | NOT RUN |

## Trace links

Primary parent: [HAM-DRIV-04](../../ServiceNetworkLoss.driv-0.0.2.md).

Owned children:
- [HAM-SPEC-INT-013](specifications/HAM-SPEC-INT-013-SameDeviceMultiplayerAndChessLocally/SameDeviceMultiplayerAndChessLocally.spec-0.0.2.md)

Explicit execution prerequisites (in addition to approved wave and own scope):
- None additional.

Inherited cross-references (impact/trace, not primary ownership or execution order):
- None.

## Regression and evidence

Run this node own suite and enrolled child/dependency suites; unique expected case/vector/revision/build/target/fixture leaf per qualification run counted once; shared references deduplicate, repeated/unexpected executions block and retries remain separate work evidence (SPEC-029). Required missing/failed/blocked/NOT RUN evidence prevents acceptance. Record actual output, UTC, source/build/profile/policy/tool/fixture/target hashes, run/attempt, reviewer and raw evidence; verification and intended-use validation separate. Conditional/deferred scope is not required for alpha unless separately approved and enrolled. No test was executed; implementation remains BLOCKED pending tool and isolation qualification.
