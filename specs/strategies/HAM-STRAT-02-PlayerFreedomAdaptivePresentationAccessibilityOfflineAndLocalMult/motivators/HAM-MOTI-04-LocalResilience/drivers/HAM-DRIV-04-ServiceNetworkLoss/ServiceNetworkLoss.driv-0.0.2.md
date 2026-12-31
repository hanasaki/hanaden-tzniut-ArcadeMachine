# HAM-DRIV-04 - Service and network loss

Copyright 2026 Frederick Bloom. AGPL-3.0-only.

Class: driv
Version: 0.0.2
Status: active 0.0.2 design contract; qualification NOT RUN.
Scope: Alpha.

## Contract

Avoid external service dependency through local registry, durable state and offline play.

Design trace seeds: REC-T09 REC-T21 REC-T25. Exact limits, fixture values and feature enrollment not yet approved remain explicit prerequisites, not invented results.

Reconciles existing 0.0.1 ID and its two existing case IDs. Prior title: HAM-DRIV-04 - service/network loss. Historical path retained in Git history; 0.0.2 supersedes active revision.

## Embedded acceptance suite

| Case | Input and action | Expected output | Verification | Validation | Status |
|---|---|---|---|---|---|
| HAM-DRIV-04-POS | Disconnect network during play/save/help. | Resume exact revision. | Independent reviewer checks composed evidence and exact expected result, plus own case distinct from enrolled child/dependency runs. | Independent player or maintainer exercises the stated positive use case and confirms actual outcome, not only a log. | NOT RUN |
| HAM-DRIV-04-NEG | Simulate failed save or revoked package. | No partial commit/revoked execution. | Independent reviewer checks composed evidence and exact expected result, plus own case distinct from enrolled child/dependency runs. | Independent intended user observes safe denial or failure, preserved state/artifact as applicable and actionable recovery. | NOT RUN |
| HAM-DRIV-04-EDGE | Missing optional root. | Diagnose unavailable; remaining trusted sources visible. | Independent reviewer checks composed evidence and exact expected result, plus own case distinct from enrolled child/dependency runs. | Independent intended user exercises the named boundary and observes documented result and limitation. | NOT RUN |

## Trace links

Primary parent: [HAM-MOTI-04](../../LocalResilience.moti-0.0.2.md).

Owned children:
- [HAM-FEAT-04](features/HAM-FEAT-04-CabinetSession/CabinetSession.feat-0.0.2.md)
- [HAM-FEAT-05](features/HAM-FEAT-05-Multiplayer/Multiplayer.feat-0.0.2.md)

Explicit execution prerequisites (in addition to approved wave and own scope):
- None additional.

Inherited cross-references (impact/trace, not primary ownership or execution order):
- [HAM-FEAT-01](../../../../../HAM-STRAT-01-PortableUniversalGameEngineAndSafeCartridgeEcosystem/motivators/HAM-MOTI-01-CommonPortableEngine/drivers/HAM-DRIV-01-FragmentedDevices/features/HAM-FEAT-01-UniversalCabinet/UniversalCabinet.feat-0.0.2.md)
- [HAM-FEAT-09](../../../../../HAM-STRAT-03-SelfContainedKnowledgeDistributionRebuildAndRecovery/motivators/HAM-MOTI-06-Reproducibility/drivers/HAM-DRIV-06-LostCodeContext/features/HAM-FEAT-09-SelfExport/SelfExport.feat-0.0.2.md)
- [HAM-FEAT-11](../../../../../HAM-STRAT-05-ContentRightsSoftwareAndGameStateIntegrity/motivators/HAM-MOTI-10-DistributionCompatibility/drivers/HAM-DRIV-10-PlatformRestrictions/features/HAM-FEAT-11-PlatformDistributionAndReleasePolicy/PlatformDistributionAndReleasePolicy.feat-0.0.2.md)

## Regression and evidence

Run this node own suite and enrolled child/dependency suites; unique expected case/vector/revision/build/target/fixture leaf per qualification run counted once; shared references deduplicate, repeated/unexpected executions block and retries remain separate work evidence (SPEC-029). Required missing/failed/blocked/NOT RUN evidence prevents acceptance. Record actual output, UTC, source/build/profile/policy/tool/fixture/target hashes, run/attempt, reviewer and raw evidence; verification and intended-use validation separate. Conditional/deferred scope is not required for alpha unless separately approved and enrolled. No test was executed; implementation remains BLOCKED pending tool and isolation qualification.
