# HAM-SPEC-INT-044 - Chronicle continuity and recovery

Copyright 2026 Frederick Bloom. AGPL-3.0-only.

Class: spec
Version: 0.0.2
Status: active 0.0.2 design contract; qualification NOT RUN.
Scope: Alpha.

## Contract

Canonical private append-only directory, freeze schema and CAS, preserve exact observed bytes/source/observation times, distinct operation/attempt and unknown terminal; explicit close only. No routine tar or public disclosure.

Design trace seeds: REC-T01. Exact limits, fixture values and feature enrollment not yet approved remain explicit prerequisites, not invented results.

New scoped ownership node from Draft003 acceptance/design gaps; no additional game/release scope.

## Embedded acceptance suite

| Case | Input and action | Expected output | Verification | Validation | Status |
|---|---|---|---|---|---|
| HAM-SPEC-INT-044-POS | Replay known complete prefix and retry/partial fixture; compare object lengths/digests and rebuild state. | Correct chain, distinct attempts, dedup receipts and OPEN state; private exact bytes preserved. | Independent reviewer observes exact fixture/input, target/build, raw output/state/diagnostic and compares with expected; record run identity and evidence. | Independent maintainer exercises the governed workflow and observes expected outcome, limitations and audit; no product qualification inferred. | NOT RUN |
| HAM-SPEC-INT-044-NEG | Missing object/hash mismatch or conflicting receipt. | Hold capture qualification, preserve observations, no fabrication. | Independent reviewer observes exact fixture/input, target/build, raw output/state/diagnostic and compares with expected; record run identity and evidence. | Independent maintainer exercises the governed workflow and observes expected outcome, limitations and audit; no product qualification inferred. | NOT RUN |
| HAM-SPEC-INT-044-EDGE | Abrupt interrupted session. | Unknown terminal retained; resume same prefix or explicit authorized new session. | Independent reviewer observes exact fixture/input, target/build, raw output/state/diagnostic and compares with expected; record run identity and evidence. | Independent maintainer exercises the governed workflow and observes expected outcome, limitations and audit; no product qualification inferred. | NOT RUN |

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
