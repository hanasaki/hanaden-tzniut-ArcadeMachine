# HAM-DRIV-05 - Untrusted inputs and packages

Copyright 2026 Frederick Bloom. AGPL-3.0-only.

Class: driv
Version: 0.0.2
Status: active 0.0.2 design contract; qualification NOT RUN.
Scope: Alpha.

## Contract

Mitigate execution and rights compromise via bounded review/compile/load admission.

Design trace seeds: REC-T13 REC-T14. Exact limits, fixture values and feature enrollment not yet approved remain explicit prerequisites, not invented results.

Reconciles existing 0.0.1 ID and its two existing case IDs. Prior title: HAM-DRIV-05 - untrusted inputs and packages. Historical path retained in Git history; 0.0.2 supersedes active revision.

## Embedded acceptance suite

| Case | Input and action | Expected output | Verification | Validation | Status |
|---|---|---|---|---|---|
| HAM-DRIV-05-POS | Admit exact reviewed source/profile. | Declared effects only. | Independent reviewer checks composed evidence and exact expected result, plus own case distinct from enrolled child/dependency runs. | Independent player or maintainer exercises the stated positive use case and confirms actual outcome, not only a log. | NOT RUN |
| HAM-DRIV-05-NEG | Tamper package/root/import or add native code. | Deny before execution. | Independent reviewer checks composed evidence and exact expected result, plus own case distinct from enrolled child/dependency runs. | Independent intended user observes safe denial or failure, preserved state/artifact as applicable and actionable recovery. | NOT RUN |
| HAM-DRIV-05-EDGE | Valid cache but revoked policy. | Deny; cache not trust override. | Independent reviewer checks composed evidence and exact expected result, plus own case distinct from enrolled child/dependency runs. | Independent intended user exercises the named boundary and observes documented result and limitation. | NOT RUN |

## Trace links

Primary parent: [HAM-MOTI-05](../../SafeCartridgeEcosystem.moti-0.0.2.md).

Owned children:
- [HAM-FEAT-06](features/HAM-FEAT-06-CartridgesAndHgl/CartridgesAndHgl.feat-0.0.2.md)
- [HAM-FEAT-07](features/HAM-FEAT-07-ContentAndTechnicalSecurity/ContentAndTechnicalSecurity.feat-0.0.2.md)

Explicit execution prerequisites (in addition to approved wave and own scope):
- None additional.

Inherited cross-references (impact/trace, not primary ownership or execution order):
- [HAM-FEAT-08](../../../../../HAM-STRAT-03-SelfContainedKnowledgeDistributionRebuildAndRecovery/motivators/HAM-MOTI-06-Reproducibility/drivers/HAM-DRIV-06-LostCodeContext/features/HAM-FEAT-08-UnifiedTooling/UnifiedTooling.feat-0.0.2.md)

## Regression and evidence

Run this node own suite and enrolled child/dependency suites; unique expected case/vector/revision/build/target/fixture leaf per qualification run counted once; shared references deduplicate, repeated/unexpected executions block and retries remain separate work evidence (SPEC-029). Required missing/failed/blocked/NOT RUN evidence prevents acceptance. Record actual output, UTC, source/build/profile/policy/tool/fixture/target hashes, run/attempt, reviewer and raw evidence; verification and intended-use validation separate. Conditional/deferred scope is not required for alpha unless separately approved and enrolled. No test was executed; implementation remains BLOCKED pending tool and isolation qualification.
