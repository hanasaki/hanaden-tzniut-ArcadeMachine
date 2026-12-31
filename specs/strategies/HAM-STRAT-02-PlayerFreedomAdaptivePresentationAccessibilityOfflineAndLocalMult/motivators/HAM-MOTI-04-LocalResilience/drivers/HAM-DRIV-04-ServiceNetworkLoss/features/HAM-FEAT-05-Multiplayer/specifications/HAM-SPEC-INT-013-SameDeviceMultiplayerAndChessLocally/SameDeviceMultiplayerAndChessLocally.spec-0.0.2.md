# HAM-SPEC-INT-013 - Conditional same-device multiplayer

Copyright 2026 Frederick Bloom. AGPL-3.0-only.

Class: spec
Version: 0.0.2
Status: active 0.0.2 design contract; qualification NOT RUN.
Scope: Conditional.

## Contract

If separately approved game declares local same-device seats, map independent controls and deterministic simultaneous inputs; network multiplayer excluded. Chess-specific rules owned in SPEC-INT-034.

Design trace seeds: REC-T18. Exact limits, fixture values and feature enrollment not yet approved remain explicit prerequisites, not invented results.

Not a mandatory alpha release gate unless explicitly enrolled by owner. No feature execution or unsupported claim before authorization; negative unavailability applies where specified.

Reconciles existing 0.0.1 ID and its two existing case IDs. Prior title: HAM-SPEC-INT-013 - Same-device multiplayer and chess locally. Historical path retained in Git history; 0.0.2 supersedes active revision.

## Embedded acceptance suite

| Case | Input and action | Expected output | Verification | Validation | Status |
|---|---|---|---|---|---|
| HAM-SPEC-INT-013-POS | Approved two seats A/B send same-tick actions. | Declared order and independent expected per-seat effects. | Independent reviewer observes exact fixture/input, target/build, raw output/state/diagnostic and compares with expected; record run identity and evidence. | Independent player or maintainer exercises the stated positive use case and confirms actual outcome, not only a log. | NOT RUN |
| HAM-SPEC-INT-013-NEG | Disconnected/unapproved seat acts. | Neutral/reject and no cross-seat effect. | Independent reviewer observes exact fixture/input, target/build, raw output/state/diagnostic and compares with expected; record run identity and evidence. | Independent intended user observes safe denial or failure, preserved state/artifact as applicable and actionable recovery. | NOT RUN |
| HAM-SPEC-INT-013-EDGE | Game declares single seat. | Extra seat unavailable; no multiplayer claim. | Independent reviewer observes exact fixture/input, target/build, raw output/state/diagnostic and compares with expected; record run identity and evidence. | Independent intended user exercises the named boundary and observes documented result and limitation. | NOT RUN |

## Trace links

Primary parent: [HAM-FEAT-05](../../Multiplayer.feat-0.0.2.md).

Owned children:
- None; atomic specification owns the suite above.

Explicit execution prerequisites (in addition to approved wave and own scope):
- None additional.

Inherited cross-references (impact/trace, not primary ownership or execution order):
- None.

## Regression and evidence

Run this node own suite and enrolled child/dependency suites; unique expected case/vector/revision/build/target/fixture leaf per qualification run counted once; shared references deduplicate, repeated/unexpected executions block and retries remain separate work evidence (SPEC-029). Required missing/failed/blocked/NOT RUN evidence prevents acceptance. Record actual output, UTC, source/build/profile/policy/tool/fixture/target hashes, run/attempt, reviewer and raw evidence; verification and intended-use validation separate. Conditional/deferred scope is not required for alpha unless separately approved and enrolled. No test was executed; implementation remains BLOCKED pending tool and isolation qualification.
