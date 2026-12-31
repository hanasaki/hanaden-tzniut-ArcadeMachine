# HAM-FEAT-08 - Unified CLI and editor tooling

Copyright 2026 Frederick Bloom. AGPL-3.0-only.

Class: feat
Version: 0.0.2
Status: active 0.0.2 design contract; qualification NOT RUN.
Scope: Alpha.

## Contract

One typed rich CLI graph, full explicit help/status, actual runtime LSP/DAP, embedded offline thin VSIX, inspection and read-only fsck/repair; standalone deferred.

Design trace seeds: REC-T16 REC-T24 D-02. Exact limits, fixture values and feature enrollment not yet approved remain explicit prerequisites, not invented results.

Reconciles existing 0.0.1 ID and its two existing case IDs. Prior title: HAM-FEAT-08 - unified tooling. Historical path retained in Git history; 0.0.2 supersedes active revision.

## Embedded acceptance suite

| Case | Input and action | Expected output | Verification | Validation | Status |
|---|---|---|---|---|---|
| HAM-FEAT-08-POS | Extract VSIX, edit example copy, compile/play/debug offline. | Exact diagnostics/source map/step and unchanged original, help parity. | Independent reviewer checks composed evidence and exact expected result, plus own case distinct from enrolled child/dependency runs. | Independent player or maintainer exercises the stated positive use case and confirms actual outcome, not only a log. | NOT RUN |
| HAM-FEAT-08-NEG | Invalid arguments, incompatible editor or unauthorized attach. | Typed denial without mutation. | Independent reviewer checks composed evidence and exact expected result, plus own case distinct from enrolled child/dependency runs. | Independent intended user observes safe denial or failure, preserved state/artifact as applicable and actionable recovery. | NOT RUN |
| HAM-FEAT-08-EDGE | Request deferred standalone variant. | Unavailable without separate approval. | Independent reviewer checks composed evidence and exact expected result, plus own case distinct from enrolled child/dependency runs. | Independent intended user exercises the named boundary and observes documented result and limitation. | NOT RUN |

## Trace links

Primary parent: [HAM-DRIV-06](../../LostCodeContext.driv-0.0.2.md).

Owned children:
- [HAM-SPEC-INT-021](specifications/HAM-SPEC-INT-021-EveryCliCommandProvidesFullHelpAndSchema/EveryCliCommandProvidesFullHelpAndSchema.spec-0.0.2.md)
- [HAM-SPEC-INT-022](specifications/HAM-SPEC-INT-022-DebugCurrentActualRuntimeAcrossTargets/DebugCurrentActualRuntimeAcrossTargets.spec-0.0.2.md)
- [HAM-SPEC-INT-023](specifications/HAM-SPEC-INT-023-FsckIsReadOnlyAndRepairWritesSeparateCandidate/FsckIsReadOnlyAndRepairWritesSeparateCandidate.spec-0.0.2.md)
- [HAM-SPEC-INT-024](specifications/HAM-SPEC-INT-024-ThinIdePackageAndCompatibleCliStart/ThinIdePackageAndCompatibleCliStart.spec-0.0.2.md)
- [HAM-SPEC-INT-025](specifications/HAM-SPEC-INT-025-StandaloneTargetVsixIfApprovedBootsOffline/StandaloneTargetVsixIfApprovedBootsOffline.spec-0.0.2.md)
- [HAM-SPEC-INT-041](specifications/HAM-SPEC-INT-041-EmbeddedReferenceDeveloperOnboarding/EmbeddedReferenceDeveloperOnboarding.spec-0.0.2.md)

Explicit execution prerequisites (in addition to approved wave and own scope):
- None additional.

Inherited cross-references (impact/trace, not primary ownership or execution order):
- None.

## Regression and evidence

Run this node own suite and enrolled child/dependency suites; unique expected case/vector/revision/build/target/fixture leaf per qualification run counted once; shared references deduplicate, repeated/unexpected executions block and retries remain separate work evidence (SPEC-029). Required missing/failed/blocked/NOT RUN evidence prevents acceptance. Record actual output, UTC, source/build/profile/policy/tool/fixture/target hashes, run/attempt, reviewer and raw evidence; verification and intended-use validation separate. Conditional/deferred scope is not required for alpha unless separately approved and enrolled. No test was executed; implementation remains BLOCKED pending tool and isolation qualification.
