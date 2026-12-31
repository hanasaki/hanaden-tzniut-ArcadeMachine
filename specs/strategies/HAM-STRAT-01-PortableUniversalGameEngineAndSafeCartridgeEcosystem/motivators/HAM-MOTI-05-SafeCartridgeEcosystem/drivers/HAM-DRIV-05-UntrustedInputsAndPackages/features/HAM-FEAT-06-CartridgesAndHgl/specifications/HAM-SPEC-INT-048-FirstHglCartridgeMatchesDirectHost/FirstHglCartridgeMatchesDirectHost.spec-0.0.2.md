# HAM-SPEC-INT-048 - First HGL cartridge matches direct host reference

Copyright 2026 Frederick Bloom. AGPL-3.0-only.

Class: spec
Version: 0.0.2
Status: active 0.0.2 design contract; qualification NOT RUN.
Scope: Alpha.

## Contract

After G5/G6/G7, compile original source-only HGL reference and admit it as first cartridge; compare direct and guest replay same target and cross-target canonical effect/state, no per-title shortcut or second cartridge prerequisite.

Design trace seeds: REC-T15a. Exact limits, fixture values and feature enrollment not yet approved remain explicit prerequisites, not invented results.

New scoped ownership node from Draft003 acceptance/design gaps; no additional game/release scope.

## Embedded acceptance suite

| Case | Input and action | Expected output | Verification | Validation | Status |
|---|---|---|---|---|---|
| HAM-SPEC-INT-048-POS | Run fixed same input on direct native/browser reference and first HGL cartridge on each target. | Direct vs guest checkpoint hashes, logical effects and gameplay agree; G8 evidence independent of second title. | Independent reviewer observes exact fixture/input, target/build, raw output/state/diagnostic and compares with expected; record run identity and evidence. | Independent player or maintainer exercises the stated positive use case and confirms actual outcome, not only a log. | NOT RUN |
| HAM-SPEC-INT-048-NEG | Alter package or use per-title host bypass. | Reject and hold G8; no false parity. | Independent reviewer observes exact fixture/input, target/build, raw output/state/diagnostic and compares with expected; record run identity and evidence. | Independent intended user observes safe denial or failure, preserved state/artifact as applicable and actionable recovery. | NOT RUN |
| HAM-SPEC-INT-048-EDGE | One required target unsupported. | No G8 qualification without approved scope decision. | Independent reviewer observes exact fixture/input, target/build, raw output/state/diagnostic and compares with expected; record run identity and evidence. | Independent intended user exercises the named boundary and observes documented result and limitation. | NOT RUN |

## Trace links

Primary parent: [HAM-FEAT-06](../../CartridgesAndHgl.feat-0.0.2.md).

Owned children:
- None; atomic specification owns the suite above.

Explicit execution prerequisites (in addition to approved wave and own scope):
- [HAM-SPEC-INT-040](../../../../../../../../../HAM-STRAT-02-PlayerFreedomAdaptivePresentationAccessibilityOfflineAndLocalMult/motivators/HAM-MOTI-02-SeamlessTransitions/drivers/HAM-DRIV-02-SwitchesCorruptSessions/features/HAM-FEAT-12-OriginalCartridgePortfolio/specifications/HAM-SPEC-INT-040-CompleteDirectHostReferenceBeforeAbi/CompleteDirectHostReferenceBeforeAbi.spec-0.0.2.md)
- [HAM-SPEC-INT-014](../HAM-SPEC-INT-014-HglSourceCompilesReproducibly/HglSourceCompilesReproducibly.spec-0.0.2.md)
- [HAM-SPEC-INT-015](../HAM-SPEC-INT-015-StandardWasmModuleValidationAndSandbox/StandardWasmModuleValidationAndSandbox.spec-0.0.2.md)
- [HAM-SPEC-INT-018](../../../HAM-FEAT-07-ContentAndTechnicalSecurity/specifications/HAM-SPEC-INT-018-CompileAndLoadIndependentlyGateReviewedExactAssets/CompileAndLoadIndependentlyGateReviewedExactAssets.spec-0.0.2.md)
- [HAM-SPEC-INT-036](../HAM-SPEC-INT-036-RuntimeDerivedAbiAndCapabilityProfile/RuntimeDerivedAbiAndCapabilityProfile.spec-0.0.2.md)
- [HAM-SPEC-INT-049](../HAM-SPEC-INT-049-BoundedHostDerivedWasmCache/BoundedHostDerivedWasmCache.spec-0.0.2.md)

Inherited cross-references (impact/trace, not primary ownership or execution order):
- None.

## Regression and evidence

Run this node own suite and enrolled child/dependency suites; unique expected case/vector/revision/build/target/fixture leaf per qualification run counted once; shared references deduplicate, repeated/unexpected executions block and retries remain separate work evidence (SPEC-029). Required missing/failed/blocked/NOT RUN evidence prevents acceptance. Record actual output, UTC, source/build/profile/policy/tool/fixture/target hashes, run/attempt, reviewer and raw evidence; verification and intended-use validation separate. Conditional/deferred scope is not required for alpha unless separately approved and enrolled. No test was executed; implementation remains BLOCKED pending tool and isolation qualification.
