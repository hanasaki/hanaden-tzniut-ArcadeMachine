# HAM-SPEC-INT-040 - Complete original direct-host reference before ABI

Copyright 2026 Frederick Bloom. AGPL-3.0-only.

Class: spec
Version: 0.0.2
Status: active 0.0.2 design contract; qualification NOT RUN.
Scope: Alpha.

## Contract

Before G5 and formal ABI/HGL freeze, complete original asteroid reference using common host libraries directly native/browser: launch/move/action/collision/score/end/restart/save, three render modes, controls/audio/live settings.

Design trace seeds: D-04 REC-T05 REC-T06. Exact limits, fixture values and feature enrollment not yet approved remain explicit prerequisites, not invented results.

New scoped ownership node from Draft003 acceptance/design gaps; no additional game/release scope.

## G5 discovery acceptance and handoff

Use the original authorized asteroid reference directly against common host libraries; no HGL/game-bytecode dependency or game-specific host shortcut. Prerequisites: W03 execution qualification and scoped assignment, verified exact source/assets and rights, native/Linux hardware and approved browser capability, common tick/state interface and instrumentation, reviewed game-rule oracle. Plan independent observation and composition test before coding. No formal HGL/ABI freeze before G5.

| Scenario, same pinned seed/input fixture per target | Observation and acceptance |
|---|---|
| Boot, start, movement/action and life/score scenario | Declare starting positions, velocities, entities, score and lives, seed and tick sequence in fixture. Inject normalized movement/fire/release and a known hit/collision at selected ticks. Independently derive exact score/life/entity outcomes from approved rules and compare each canonical serialization checkpoint/effect. Repeat to end and restart; expected start state/revision returns, no stale controls. |
| 2D, 2.5D and true 3D play | Actual camera/geometry and physical movement; all six directed transitions in SPEC-003, including invalid migration rollback. Demonstrate z-axis movement and collision where projected views overlap but geometry differs. |
| Controls, layout, sound and accessibility | Actual required keyboard, touch, joystick/gamepad and trackball where enrolled; verify normalized actions and remapped sensitivity/handedness, release on focus loss/disconnect. Resize/rotate safe viewport while playing; open on-demand settings then close. Capture audible authorized cues, permitted volume/mute and actual device/recovery; software fallback not native hardware acceleration. |
| Settings and durable state | Apply game-declared valid skill/player/lives and presentation/audio changes at safe tick using revision receipt; record assistance classification if required, reject invalid capacity/stale/quota/crash, save and restart offline. |
| Target and fault evidence | Native GPU/backend/driver + actual input/audio, browser engine/capability and per-target build identity; canonical replay compared across targets. Late/duplicate messages, cancellation and queue bounds do not partially commit state; hardware missing or unsupported path remains explicit unqualified. |

Acceptance is a reviewed matrix of actual independent native and browser results (not mock, screenshots alone, synthetic guessed pass or static docs). Record exact source/fixture/build/tool/target identities, expected and observed tick states, effects, GPU/audio witnesses, input transformations, normalized log IDs, performance samples and independent receipts. Target/device matrix, game rule constants, benchmark loads and numeric budgets are unresolved approval/measurement gates, not invented values. Failure or missing case holds G5; repair and regress affected dependencies. G6 specialist receives only G5 accepted evidence, actual required host calls/costs/data/errors and a trace of deferred needs, then derives typed ABI/HGL decisions. G8 first source-only equivalent cartridge follows G6/G7; distinct second title only later.

For the fixture structure and concrete synthetic seed/tick/position/score/life illustration, see owned prerequisite HAM-SPEC-INT-001. Its sample constants are not actual asteroid rules. G5 requires a game-specific independently derived exact expected table, not acceptance based solely on that synthetic microvector.

## Embedded acceptance suite

| Case | Input and action | Expected output | Verification | Validation | Status |
|---|---|---|---|---|---|
| HAM-SPEC-INT-040-POS | Run declared full direct reference scenarios independently both targets. | Actual progression and canonical effects, hardware and transition witnesses; G5 evidence. | Independent reviewer observes exact fixture/input, target/build, raw output/state/diagnostic and compares with expected; record run identity and evidence. | Independent player or maintainer exercises the stated positive use case and confirms actual outcome, not only a log. | NOT RUN |
| HAM-SPEC-INT-040-NEG | Missing authorized source, per-title bypass or corrupt state. | Hold G5; no formal freeze. | Independent reviewer observes exact fixture/input, target/build, raw output/state/diagnostic and compares with expected; record run identity and evidence. | Independent intended user observes safe denial or failure, preserved state/artifact as applicable and actionable recovery. | NOT RUN |
| HAM-SPEC-INT-040-EDGE | Required mode/target unavailable. | Block pending scoped owner decision. | Independent reviewer observes exact fixture/input, target/build, raw output/state/diagnostic and compares with expected; record run identity and evidence. | Independent intended user exercises the named boundary and observes documented result and limitation. | NOT RUN |

## Trace links

Primary parent: [HAM-FEAT-12](../../OriginalCartridgePortfolio.feat-0.0.2.md).

Owned children:
- None; atomic specification owns the suite above.

Explicit execution prerequisites (in addition to approved wave and own scope):
- [HAM-SPEC-INT-001](../../../../../../../../../HAM-STRAT-01-PortableUniversalGameEngineAndSafeCartridgeEcosystem/motivators/HAM-MOTI-01-CommonPortableEngine/drivers/HAM-DRIV-01-FragmentedDevices/features/HAM-FEAT-01-UniversalCabinet/specifications/HAM-SPEC-INT-001-SameReplayMatchesNativeWasmCanonicalHashes/SameReplayMatchesNativeWasmCanonicalHashes.spec-0.0.2.md)
- [HAM-SPEC-INT-002](../../../../../../../../../HAM-STRAT-01-PortableUniversalGameEngineAndSafeCartridgeEcosystem/motivators/HAM-MOTI-01-CommonPortableEngine/drivers/HAM-DRIV-01-FragmentedDevices/features/HAM-FEAT-01-UniversalCabinet/specifications/HAM-SPEC-INT-002-LaunchAndPlayOffline/LaunchAndPlayOffline.spec-0.0.2.md)
- [HAM-SPEC-INT-003](../../../HAM-FEAT-02-Graphics/specifications/HAM-SPEC-INT-003-2d25dLiveSwitchPreservesState/2d25dLiveSwitchPreservesState.spec-0.0.2.md)
- [HAM-SPEC-INT-004](../../../HAM-FEAT-02-Graphics/specifications/HAM-SPEC-INT-004-True3dEntityMovesInAllDeclaredAxes/True3dEntityMovesInAllDeclaredAxes.spec-0.0.2.md)
- [HAM-SPEC-INT-005](../../../HAM-FEAT-02-Graphics/specifications/HAM-SPEC-INT-005-GrayscaleMediumHighPaletteSwitch/GrayscaleMediumHighPaletteSwitch.spec-0.0.2.md)
- [HAM-SPEC-INT-006](../../../../../../../HAM-MOTI-03-PlayerControlAndInclusion/drivers/HAM-DRIV-03-DiversePlayersScreens/features/HAM-FEAT-03-InputAudio/specifications/HAM-SPEC-INT-006-PortraitLandscapeUsesFullAvailableSafeArea/PortraitLandscapeUsesFullAvailableSafeArea.spec-0.0.2.md)
- [HAM-SPEC-INT-007](../../../../../../../HAM-MOTI-03-PlayerControlAndInclusion/drivers/HAM-DRIV-03-DiversePlayersScreens/features/HAM-FEAT-03-InputAudio/specifications/HAM-SPEC-INT-007-KeyboardTouchGamepadEquivalentLogicalActions/KeyboardTouchGamepadEquivalentLogicalActions.spec-0.0.2.md)
- [HAM-SPEC-INT-008](../../../../../../../HAM-MOTI-03-PlayerControlAndInclusion/drivers/HAM-DRIV-03-DiversePlayersScreens/features/HAM-FEAT-03-InputAudio/specifications/HAM-SPEC-INT-008-ActualHardwareTestToneAndGameSoundsAudible/ActualHardwareTestToneAndGameSoundsAudible.spec-0.0.2.md)
- [HAM-SPEC-INT-009](../../../../../../../HAM-MOTI-04-LocalResilience/drivers/HAM-DRIV-04-ServiceNetworkLoss/features/HAM-FEAT-04-CabinetSession/specifications/HAM-SPEC-INT-009-LiveDifficultyChangesAtValidBoundary/LiveDifficultyChangesAtValidBoundary.spec-0.0.2.md)
- [HAM-SPEC-INT-010](../../../../../../../HAM-MOTI-04-LocalResilience/drivers/HAM-DRIV-04-ServiceNetworkLoss/features/HAM-FEAT-04-CabinetSession/specifications/HAM-SPEC-INT-010-UserAddsLivesAndAssistedScoreIsDistinguished/UserAddsLivesAndAssistedScoreIsDistinguished.spec-0.0.2.md)
- [HAM-SPEC-INT-032](../../../../../../../../../HAM-STRAT-05-ContentRightsSoftwareAndGameStateIntegrity/motivators/HAM-MOTI-10-DistributionCompatibility/drivers/HAM-DRIV-10-PlatformRestrictions/features/HAM-FEAT-11-PlatformDistributionAndReleasePolicy/specifications/HAM-SPEC-INT-032-OfflineEligibleNativeAndBrowserModes/OfflineEligibleNativeAndBrowserModes.spec-0.0.2.md)
- [HAM-SPEC-INT-035](../../../../../../../../../HAM-STRAT-01-PortableUniversalGameEngineAndSafeCartridgeEcosystem/motivators/HAM-MOTI-01-CommonPortableEngine/drivers/HAM-DRIV-01-FragmentedDevices/features/HAM-FEAT-01-UniversalCabinet/specifications/HAM-SPEC-INT-035-VerifiedEmbeddedHostLibraryGraph/VerifiedEmbeddedHostLibraryGraph.spec-0.0.2.md)
- [HAM-SPEC-INT-037](../../../../../../../HAM-MOTI-04-LocalResilience/drivers/HAM-DRIV-04-ServiceNetworkLoss/features/HAM-FEAT-04-CabinetSession/specifications/HAM-SPEC-INT-037-DurableScopedSettings/DurableScopedSettings.spec-0.0.2.md)
- [HAM-SPEC-INT-038](../../../../../../../HAM-MOTI-04-LocalResilience/drivers/HAM-DRIV-04-ServiceNetworkLoss/features/HAM-FEAT-04-CabinetSession/specifications/HAM-SPEC-INT-038-GameplayFirstOnDemandSettings/GameplayFirstOnDemandSettings.spec-0.0.2.md)

Inherited cross-references (impact/trace, not primary ownership or execution order):
- None.

## Regression and evidence

Run this node own suite and enrolled child/dependency suites; unique expected case/vector/revision/build/target/fixture leaf per qualification run counted once; shared references deduplicate, repeated/unexpected executions block and retries remain separate work evidence (SPEC-029). Required missing/failed/blocked/NOT RUN evidence prevents acceptance. Record actual output, UTC, source/build/profile/policy/tool/fixture/target hashes, run/attempt, reviewer and raw evidence; verification and intended-use validation separate. Conditional/deferred scope is not required for alpha unless separately approved and enrolled. No test was executed; implementation remains BLOCKED pending tool and isolation qualification.
