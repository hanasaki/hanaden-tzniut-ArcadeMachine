# HAM-DRIV-07 - Passing parts may fail together

Copyright 2026 Frederick Bloom. AGPL-3.0-only.

Class: driv
Version: 0.0.2
Status: active 0.0.2 design contract; qualification NOT RUN.
Scope: Alpha.

## Contract

Require parent use case and integration regression beyond passing leaves.

Design trace seeds: REC-T02. Exact limits, fixture values and feature enrollment not yet approved remain explicit prerequisites, not invented results.

Reconciles existing 0.0.1 ID and its two existing case IDs. Prior title: HAM-DRIV-07 - passing parts may fail together. Historical path retained in Git history; 0.0.2 supersedes active revision.

## Embedded acceptance suite

| Case | Input and action | Expected output | Verification | Validation | Status |
|---|---|---|---|---|---|
| HAM-DRIV-07-POS | Accept leaf receipts and execute parent suite. | Own composed result passes. | Independent reviewer checks composed evidence and exact expected result, plus own case distinct from enrolled child/dependency runs. | Independent maintainer exercises the governed workflow and observes expected outcome, limitations and audit; no product qualification inferred. | NOT RUN |
| HAM-DRIV-07-NEG | Force parent regression fail. | Parent unqualified. | Independent reviewer checks composed evidence and exact expected result, plus own case distinct from enrolled child/dependency runs. | Independent maintainer exercises the governed workflow and observes expected outcome, limitations and audit; no product qualification inferred. | NOT RUN |
| HAM-DRIV-07-EDGE | Same leaf reference twice. | Dedup exact execution. | Independent reviewer checks composed evidence and exact expected result, plus own case distinct from enrolled child/dependency runs. | Independent maintainer exercises the governed workflow and observes expected outcome, limitations and audit; no product qualification inferred. | NOT RUN |

## Trace links

Primary parent: [HAM-MOTI-07](../../VerifyComposition.moti-0.0.2.md).

Owned children:
- [HAM-FEAT-10](features/HAM-FEAT-10-EngineeringProcess/EngineeringProcess.feat-0.0.2.md)

Explicit execution prerequisites (in addition to approved wave and own scope):
- None additional.

Inherited cross-references (impact/trace, not primary ownership or execution order):
- [HAM-FEAT-01](../../../../../HAM-STRAT-01-PortableUniversalGameEngineAndSafeCartridgeEcosystem/motivators/HAM-MOTI-01-CommonPortableEngine/drivers/HAM-DRIV-01-FragmentedDevices/features/HAM-FEAT-01-UniversalCabinet/UniversalCabinet.feat-0.0.2.md)
- [HAM-FEAT-06](../../../../../HAM-STRAT-01-PortableUniversalGameEngineAndSafeCartridgeEcosystem/motivators/HAM-MOTI-05-SafeCartridgeEcosystem/drivers/HAM-DRIV-05-UntrustedInputsAndPackages/features/HAM-FEAT-06-CartridgesAndHgl/CartridgesAndHgl.feat-0.0.2.md)
- [HAM-FEAT-08](../../../../../HAM-STRAT-03-SelfContainedKnowledgeDistributionRebuildAndRecovery/motivators/HAM-MOTI-06-Reproducibility/drivers/HAM-DRIV-06-LostCodeContext/features/HAM-FEAT-08-UnifiedTooling/UnifiedTooling.feat-0.0.2.md)
- [HAM-FEAT-12](../../../../../HAM-STRAT-02-PlayerFreedomAdaptivePresentationAccessibilityOfflineAndLocalMult/motivators/HAM-MOTI-02-SeamlessTransitions/drivers/HAM-DRIV-02-SwitchesCorruptSessions/features/HAM-FEAT-12-OriginalCartridgePortfolio/OriginalCartridgePortfolio.feat-0.0.2.md)

## Regression and evidence

Run this node own suite and enrolled child/dependency suites; unique expected case/vector/revision/build/target/fixture leaf per qualification run counted once; shared references deduplicate, repeated/unexpected executions block and retries remain separate work evidence (SPEC-029). Required missing/failed/blocked/NOT RUN evidence prevents acceptance. Record actual output, UTC, source/build/profile/policy/tool/fixture/target hashes, run/attempt, reviewer and raw evidence; verification and intended-use validation separate. Conditional/deferred scope is not required for alpha unless separately approved and enrolled. No test was executed; implementation remains BLOCKED pending tool and isolation qualification.
