# HAM-SPEC-INT-041 - Embedded reference developer onboarding

Copyright 2026 Frederick Bloom. AGPL-3.0-only.

Class: spec
Version: 0.0.2
Status: active 0.0.2 design contract; qualification NOT RUN.
Scope: Alpha.

## Contract

Executable embeds source-only starter references, docs/licenses/tests/replays, exact VSIX/browser export; independently modify a copy, compile/play/debug offline unchanged host; measure first-run/change time.

Design trace seeds: REC-T16 REC-T17 D-02. Exact limits, fixture values and feature enrollment not yet approved remain explicit prerequisites, not invented results.

New scoped ownership node from Draft003 acceptance/design gaps; no additional game/release scope.

## Embedded acceptance suite

| Case | Input and action | Expected output | Verification | Validation | Status |
|---|---|---|---|---|---|
| HAM-SPEC-INT-041-POS | Fresh developer extracts starter, installs VSIX and edits approved copy; offline actual run/debug. | Exact identities, source map/replay, unchanged host/original and measured time. | Independent reviewer observes exact fixture/input, target/build, raw output/state/diagnostic and compares with expected; record run identity and evidence. | Independent player or maintainer exercises the stated positive use case and confirms actual outcome, not only a log. | NOT RUN |
| HAM-SPEC-INT-041-NEG | Tampered payload, missing rights/docs or incompatible editor. | Fail safely without overwrite. | Independent reviewer observes exact fixture/input, target/build, raw output/state/diagnostic and compares with expected; record run identity and evidence. | Independent intended user observes safe denial or failure, preserved state/artifact as applicable and actionable recovery. | NOT RUN |
| HAM-SPEC-INT-041-EDGE | IDE absent. | Explicit prerequisite unavailable; no marketplace download. | Independent reviewer observes exact fixture/input, target/build, raw output/state/diagnostic and compares with expected; record run identity and evidence. | Independent intended user exercises the named boundary and observes documented result and limitation. | NOT RUN |

## Trace links

Primary parent: [HAM-FEAT-08](../../UnifiedTooling.feat-0.0.2.md).

Owned children:
- None; atomic specification owns the suite above.

Explicit execution prerequisites (in addition to approved wave and own scope):
- [HAM-SPEC-INT-022](../HAM-SPEC-INT-022-DebugCurrentActualRuntimeAcrossTargets/DebugCurrentActualRuntimeAcrossTargets.spec-0.0.2.md)
- [HAM-SPEC-INT-024](../HAM-SPEC-INT-024-ThinIdePackageAndCompatibleCliStart/ThinIdePackageAndCompatibleCliStart.spec-0.0.2.md)
- [HAM-SPEC-INT-048](../../../../../../../../../HAM-STRAT-01-PortableUniversalGameEngineAndSafeCartridgeEcosystem/motivators/HAM-MOTI-05-SafeCartridgeEcosystem/drivers/HAM-DRIV-05-UntrustedInputsAndPackages/features/HAM-FEAT-06-CartridgesAndHgl/specifications/HAM-SPEC-INT-048-FirstHglCartridgeMatchesDirectHost/FirstHglCartridgeMatchesDirectHost.spec-0.0.2.md)

Inherited cross-references (impact/trace, not primary ownership or execution order):
- None.

## Regression and evidence

Run this node own suite and enrolled child/dependency suites; unique expected case/vector/revision/build/target/fixture leaf per qualification run counted once; shared references deduplicate, repeated/unexpected executions block and retries remain separate work evidence (SPEC-029). Required missing/failed/blocked/NOT RUN evidence prevents acceptance. Record actual output, UTC, source/build/profile/policy/tool/fixture/target hashes, run/attempt, reviewer and raw evidence; verification and intended-use validation separate. Conditional/deferred scope is not required for alpha unless separately approved and enrolled. No test was executed; implementation remains BLOCKED pending tool and isolation qualification.
