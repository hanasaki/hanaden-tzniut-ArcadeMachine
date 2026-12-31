# HAM-STRAT-02 - Player freedom, inclusion and offline gameplay

Copyright 2026 Frederick Bloom. AGPL-3.0-only.

Class: strat
Version: 0.0.2
Status: active 0.0.2 design contract; qualification NOT RUN.
Scope: Alpha.

## Contract

Give players safe game-declared presentation, controls, skill/audio/player/lives changes, offline state and original portfolio; network multiplayer deferred.

Design trace seeds: D-06 REC-T06 REC-T07 REC-T08 REC-T09 REC-T23. Exact limits, fixture values and feature enrollment not yet approved remain explicit prerequisites, not invented results.

Reconciles existing 0.0.1 ID and its two existing case IDs. Prior title: HAM-STRAT-02 - Player freedom, adaptive presentation, accessibility, offline and local multiplayer.. Historical path retained in Git history; 0.0.2 supersedes active revision.

## Embedded acceptance suite

| Case | Input and action | Expected output | Verification | Validation | Status |
|---|---|---|---|---|---|
| HAM-STRAT-02-POS | Play, resize, change authorized modes/settings and resume offline on both targets. | Actual play progresses without unintended reset; permitted state/score changes recorded, settings hidden until requested. | Independent reviewer checks composed evidence and exact expected result, plus own case distinct from enrolled child/dependency runs. | Independent player or maintainer exercises the stated positive use case and confirms actual outcome, not only a log. | NOT RUN |
| HAM-STRAT-02-NEG | Request prohibited setting or disconnect an active input. | No unauthorized mutation; stale input neutralized; recoverable outcome. | Independent reviewer checks composed evidence and exact expected result, plus own case distinct from enrolled child/dependency runs. | Independent intended user observes safe denial or failure, preserved state/artifact as applicable and actionable recovery. | NOT RUN |
| HAM-STRAT-02-EDGE | Game declares single seat only. | No forced multi-seat support or misleading claim. | Independent reviewer checks composed evidence and exact expected result, plus own case distinct from enrolled child/dependency runs. | Independent intended user exercises the named boundary and observes documented result and limitation. | NOT RUN |

## Trace links

Primary parent: product Constitution/charter (owner ratification pending).

Owned children:
- [HAM-MOTI-02](motivators/HAM-MOTI-02-SeamlessTransitions/SeamlessTransitions.moti-0.0.2.md)
- [HAM-MOTI-03](motivators/HAM-MOTI-03-PlayerControlAndInclusion/PlayerControlAndInclusion.moti-0.0.2.md)
- [HAM-MOTI-04](motivators/HAM-MOTI-04-LocalResilience/LocalResilience.moti-0.0.2.md)

Explicit execution prerequisites (in addition to approved wave and own scope):
- None additional.

Inherited cross-references (impact/trace, not primary ownership or execution order):
- None.

## Regression and evidence

Run this node own suite and enrolled child/dependency suites; unique expected case/vector/revision/build/target/fixture leaf per qualification run counted once; shared references deduplicate, repeated/unexpected executions block and retries remain separate work evidence (SPEC-029). Required missing/failed/blocked/NOT RUN evidence prevents acceptance. Record actual output, UTC, source/build/profile/policy/tool/fixture/target hashes, run/attempt, reviewer and raw evidence; verification and intended-use validation separate. Conditional/deferred scope is not required for alpha unless separately approved and enrolled. No test was executed; implementation remains BLOCKED pending tool and isolation qualification.
