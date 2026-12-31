# HAM-SPEC-INT-038 - Gameplay-first on-demand settings

Copyright 2026 Frederick Bloom. AGPL-3.0-only.

Class: spec
Version: 0.0.2
Status: active 0.0.2 design contract; qualification NOT RUN.
Scope: Alpha.

## Contract

Main game viewport with compact score/lives/player/settings affordance only; settings explicitly invoked, accessible focus/close/cancel, valid safe-tick apply; no persistent panel or state reset.

Design trace seeds: REC-T23. Exact limits, fixture values and feature enrollment not yet approved remain explicit prerequisites, not invented results.

New scoped ownership node from Draft003 acceptance/design gaps; no additional game/release scope.

## Embedded acceptance suite

| Case | Input and action | Expected output | Verification | Validation | Status |
|---|---|---|---|---|---|
| HAM-SPEC-INT-038-POS | Observe ordinary play; open settings each required accessible input, change permitted value, close. | No unsolicited panel, valid receipt and unchanged canonical score/progress. | Independent reviewer observes exact fixture/input, target/build, raw output/state/diagnostic and compares with expected; record run identity and evidence. | Independent player or maintainer exercises the stated positive use case and confirms actual outcome, not only a log. | NOT RUN |
| HAM-SPEC-INT-038-NEG | Spontaneous overlay, stale/invalid change or cancel. | No unintended mutation; deny invalid operation. | Independent reviewer observes exact fixture/input, target/build, raw output/state/diagnostic and compares with expected; record run identity and evidence. | Independent intended user observes safe denial or failure, preserved state/artifact as applicable and actionable recovery. | NOT RUN |
| HAM-SPEC-INT-038-EDGE | Resize/rotate with settings open. | Safe focus/layout and declared pause policy conserved. | Independent reviewer observes exact fixture/input, target/build, raw output/state/diagnostic and compares with expected; record run identity and evidence. | Independent intended user exercises the named boundary and observes documented result and limitation. | NOT RUN |

## Trace links

Primary parent: [HAM-FEAT-04](../../CabinetSession.feat-0.0.2.md).

Owned children:
- None; atomic specification owns the suite above.

Explicit execution prerequisites (in addition to approved wave and own scope):
- [HAM-SPEC-INT-003](../../../../../../../HAM-MOTI-02-SeamlessTransitions/drivers/HAM-DRIV-02-SwitchesCorruptSessions/features/HAM-FEAT-02-Graphics/specifications/HAM-SPEC-INT-003-2d25dLiveSwitchPreservesState/2d25dLiveSwitchPreservesState.spec-0.0.2.md)
- [HAM-SPEC-INT-006](../../../../../../../HAM-MOTI-03-PlayerControlAndInclusion/drivers/HAM-DRIV-03-DiversePlayersScreens/features/HAM-FEAT-03-InputAudio/specifications/HAM-SPEC-INT-006-PortraitLandscapeUsesFullAvailableSafeArea/PortraitLandscapeUsesFullAvailableSafeArea.spec-0.0.2.md)
- [HAM-SPEC-INT-007](../../../../../../../HAM-MOTI-03-PlayerControlAndInclusion/drivers/HAM-DRIV-03-DiversePlayersScreens/features/HAM-FEAT-03-InputAudio/specifications/HAM-SPEC-INT-007-KeyboardTouchGamepadEquivalentLogicalActions/KeyboardTouchGamepadEquivalentLogicalActions.spec-0.0.2.md)
- [HAM-SPEC-INT-009](../HAM-SPEC-INT-009-LiveDifficultyChangesAtValidBoundary/LiveDifficultyChangesAtValidBoundary.spec-0.0.2.md)
- [HAM-SPEC-INT-010](../HAM-SPEC-INT-010-UserAddsLivesAndAssistedScoreIsDistinguished/UserAddsLivesAndAssistedScoreIsDistinguished.spec-0.0.2.md)
- [HAM-SPEC-INT-037](../HAM-SPEC-INT-037-DurableScopedSettings/DurableScopedSettings.spec-0.0.2.md)

Inherited cross-references (impact/trace, not primary ownership or execution order):
- None.

## Regression and evidence

Run this node own suite and enrolled child/dependency suites; unique expected case/vector/revision/build/target/fixture leaf per qualification run counted once; shared references deduplicate, repeated/unexpected executions block and retries remain separate work evidence (SPEC-029). Required missing/failed/blocked/NOT RUN evidence prevents acceptance. Record actual output, UTC, source/build/profile/policy/tool/fixture/target hashes, run/attempt, reviewer and raw evidence; verification and intended-use validation separate. Conditional/deferred scope is not required for alpha unless separately approved and enrolled. No test was executed; implementation remains BLOCKED pending tool and isolation qualification.
