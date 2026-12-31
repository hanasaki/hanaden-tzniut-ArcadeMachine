# HAM-MOTI-03 - Player control and inclusion

Copyright 2026 Frederick Bloom. AGPL-3.0-only.

Class: moti
Version: 0.0.2
Status: active 0.0.2 design contract; qualification NOT RUN.
Scope: Alpha.

## Contract

Expose accessible equivalent logical input and actual audible feedback with adaptable safe workspace.

Design trace seeds: REC-T07 REC-T08 REC-T21. Exact limits, fixture values and feature enrollment not yet approved remain explicit prerequisites, not invented results.

Reconciles existing 0.0.1 ID and its two existing case IDs. Prior title: HAM-MOTI-03 - player control and inclusion. Historical path retained in Git history; 0.0.2 supersedes active revision.

## Embedded acceptance suite

| Case | Input and action | Expected output | Verification | Validation | Status |
|---|---|---|---|---|---|
| HAM-MOTI-03-POS | Exercise keyboard/gamepad/touch and available trackball, remapped handedness, resize and sound. | Normalized action/effect and accessible focus equivalent on approved device matrix. | Independent reviewer checks composed evidence and exact expected result, plus own case distinct from enrolled child/dependency runs. | Independent player or maintainer exercises the stated positive use case and confirms actual outcome, not only a log. | NOT RUN |
| HAM-MOTI-03-NEG | Unplug device or deny audio permission. | Neutral input and visible actionable diagnostic; no hidden fallback. | Independent reviewer checks composed evidence and exact expected result, plus own case distinct from enrolled child/dependency runs. | Independent intended user observes safe denial or failure, preserved state/artifact as applicable and actionable recovery. | NOT RUN |
| HAM-MOTI-03-EDGE | Tiny viewport or unavailable hardware. | Explicit safe layout/fallback not qualified as hardware. | Independent reviewer checks composed evidence and exact expected result, plus own case distinct from enrolled child/dependency runs. | Independent intended user exercises the named boundary and observes documented result and limitation. | NOT RUN |

## Trace links

Primary parent: [HAM-STRAT-02](../../PlayerFreedomAdaptivePresentationAccessibilityOfflineAndLocalMult.strat-0.0.2.md).

Owned children:
- [HAM-DRIV-03](drivers/HAM-DRIV-03-DiversePlayersScreens/DiversePlayersScreens.driv-0.0.2.md)

Explicit execution prerequisites (in addition to approved wave and own scope):
- None additional.

Inherited cross-references (impact/trace, not primary ownership or execution order):
- None.

## Regression and evidence

Run this node own suite and enrolled child/dependency suites; unique expected case/vector/revision/build/target/fixture leaf per qualification run counted once; shared references deduplicate, repeated/unexpected executions block and retries remain separate work evidence (SPEC-029). Required missing/failed/blocked/NOT RUN evidence prevents acceptance. Record actual output, UTC, source/build/profile/policy/tool/fixture/target hashes, run/attempt, reviewer and raw evidence; verification and intended-use validation separate. Conditional/deferred scope is not required for alpha unless separately approved and enrolled. No test was executed; implementation remains BLOCKED pending tool and isolation qualification.
