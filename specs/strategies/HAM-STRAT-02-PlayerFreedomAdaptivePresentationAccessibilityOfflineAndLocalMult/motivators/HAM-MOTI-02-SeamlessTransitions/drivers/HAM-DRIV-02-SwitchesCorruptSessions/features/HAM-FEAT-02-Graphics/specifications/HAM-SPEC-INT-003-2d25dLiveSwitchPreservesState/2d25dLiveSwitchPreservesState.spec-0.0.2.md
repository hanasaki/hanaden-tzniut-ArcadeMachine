# HAM-SPEC-INT-003 - Live render transitions preserve state

Copyright 2026 Frederick Bloom. AGPL-3.0-only.

Class: spec
Version: 0.0.2
Status: active 0.0.2 design contract; qualification NOT RUN.
Scope: Alpha.

## Contract

All six directed 2D/2.5D/3D transitions if game-declared valid MUST occur at safe tick with approved migration, recorded result and preserved progress; visual-only 2D/2.5D preserves canonical simulation.

Design trace seeds: REC-T06 REC-T23. Exact limits, fixture values and feature enrollment not yet approved remain explicit prerequisites, not invented results.

Reconciles existing 0.0.1 ID and its two existing case IDs. Prior title: HAM-SPEC-INT-003 - 2D/2.5D live switch preserves state. Historical path retained in Git history; 0.0.2 supersedes active revision.

## Engineering contract and directed transition matrix

Request includes current mode, requested mode, game and session identity, expected revision and declared safe tick. Host checks game-declared allowed transition/migration and adapter capability. Stage resources and state mapping privately. At the accepted boundary publish effective mode and one result revision/receipt together; reject stale revision/capability violation/failed migration without exposing partial state. If policy permits a restart rather than live migration, report it explicitly and do not count that as a live pass. Incoming normalized controls maintain declared order; never silently reset score, lives, seed or progress. The full directed matrix belongs to G5.

| From | To | Required observable result if declared valid |
|---|---|---|
| flat 2D | projected 2.5D | visual-only; XY physics, canonical state and score unchanged |
| projected 2.5D | flat 2D | visual-only; same preserved state and replay |
| flat 2D | true 3D | declared migration to actual spatial state, preserved score/lives/progress; witnessed independent z motion/collision |
| true 3D | flat 2D | approved mapping/constraint of spatial state, preserved progress; no invented z flattening rule |
| projected 2.5D | true 3D | declared migration and true third-axis behavior |
| true 3D | projected 2.5D | declared spatial-to-projected mapping with progress preserved |

For each direction run fixed replay from equivalent start checkpoint, submit at just-before/at/just-after the declared safe boundary, include duplicate/stale request, unsupported adapter and forced allocation/migration failure. An allowed request commits no more than once at the valid boundary; an impossible/invalid request leaves previous mode/revision/state/effects intact and gives typed reason. Capture state before and after, actual render view, input focus/replay, migration-specific expected state from game rules and adapter identity. Unsupported required mode/case leaves G5 unqualified pending scoped owner decision, not a silent pass. This table does not prescribe game physics, mapping formulas, timing thresholds or graphics implementation before approved discovery.

## Embedded acceptance suite

| Case | Input and action | Expected output | Verification | Validation | Status |
|---|---|---|---|---|---|
| HAM-SPEC-INT-003-POS | For each declared transition replay same fixed input before/after at boundary. | Expected mode and migration, equal score/progress; visual-only state hash unchanged. | Independent reviewer observes exact fixture/input, target/build, raw output/state/diagnostic and compares with expected; record run identity and evidence. | Independent player or maintainer exercises the stated positive use case and confirms actual outcome, not only a log. | NOT RUN |
| HAM-SPEC-INT-003-NEG | Request unapproved transition. | Reject with old mode/state/revision. | Independent reviewer observes exact fixture/input, target/build, raw output/state/diagnostic and compares with expected; record run identity and evidence. | Independent intended user observes safe denial or failure, preserved state/artifact as applicable and actionable recovery. | NOT RUN |
| HAM-SPEC-INT-003-EDGE | Request immediately before/after safe tick. | No premature/duplicate commit, exact policy timing. | Independent reviewer observes exact fixture/input, target/build, raw output/state/diagnostic and compares with expected; record run identity and evidence. | Independent intended user exercises the named boundary and observes documented result and limitation. | NOT RUN |

## Trace links

Primary parent: [HAM-FEAT-02](../../Graphics.feat-0.0.2.md).

Owned children:
- None; atomic specification owns the suite above.

Explicit execution prerequisites (in addition to approved wave and own scope):
- None additional.

Inherited cross-references (impact/trace, not primary ownership or execution order):
- None.

## Regression and evidence

Run this node own suite and enrolled child/dependency suites; unique expected case/vector/revision/build/target/fixture leaf per qualification run counted once; shared references deduplicate, repeated/unexpected executions block and retries remain separate work evidence (SPEC-029). Required missing/failed/blocked/NOT RUN evidence prevents acceptance. Record actual output, UTC, source/build/profile/policy/tool/fixture/target hashes, run/attempt, reviewer and raw evidence; verification and intended-use validation separate. Conditional/deferred scope is not required for alpha unless separately approved and enrolled. No test was executed; implementation remains BLOCKED pending tool and isolation qualification.
