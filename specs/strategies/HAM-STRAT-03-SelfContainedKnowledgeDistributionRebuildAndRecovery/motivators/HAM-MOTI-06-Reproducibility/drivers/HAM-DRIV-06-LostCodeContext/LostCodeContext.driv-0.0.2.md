# HAM-DRIV-06 - Lost code and context

Copyright 2026 Frederick Bloom. AGPL-3.0-only.

Class: driv
Version: 0.0.2
Status: active 0.0.2 design contract; qualification NOT RUN.
Scope: Alpha.

## Contract

Mitigate context and source loss through exact reconstructable artifacts and verified offline copies.

Design trace seeds: REC-T01 REC-T16. Exact limits, fixture values and feature enrollment not yet approved remain explicit prerequisites, not invented results.

Reconciles existing 0.0.1 ID and its two existing case IDs. Prior title: HAM-DRIV-06 - lost code/context. Historical path retained in Git history; 0.0.2 supersedes active revision.

## Embedded acceptance suite

| Case | Input and action | Expected output | Verification | Validation | Status |
|---|---|---|---|---|---|
| HAM-DRIV-06-POS | Restore project/docs from pinned export. | Exact identity and replay/tool workflow. | Independent reviewer checks composed evidence and exact expected result, plus own case distinct from enrolled child/dependency runs. | Independent player or maintainer exercises the stated positive use case and confirms actual outcome, not only a log. | NOT RUN |
| HAM-DRIV-06-NEG | Remove payload/manifest link. | Detect missing ref and hold. | Independent reviewer checks composed evidence and exact expected result, plus own case distinct from enrolled child/dependency runs. | Independent intended user observes safe denial or failure, preserved state/artifact as applicable and actionable recovery. | NOT RUN |
| HAM-DRIV-06-EDGE | PDF encoding differs. | Report mismatch vs measured text/pixels. | Independent reviewer checks composed evidence and exact expected result, plus own case distinct from enrolled child/dependency runs. | Independent intended user exercises the named boundary and observes documented result and limitation. | NOT RUN |

## Trace links

Primary parent: [HAM-MOTI-06](../../Reproducibility.moti-0.0.2.md).

Owned children:
- [HAM-FEAT-08](features/HAM-FEAT-08-UnifiedTooling/UnifiedTooling.feat-0.0.2.md)
- [HAM-FEAT-09](features/HAM-FEAT-09-SelfExport/SelfExport.feat-0.0.2.md)

Explicit execution prerequisites (in addition to approved wave and own scope):
- None additional.

Inherited cross-references (impact/trace, not primary ownership or execution order):
- None.

## Regression and evidence

Run this node own suite and enrolled child/dependency suites; unique expected case/vector/revision/build/target/fixture leaf per qualification run counted once; shared references deduplicate, repeated/unexpected executions block and retries remain separate work evidence (SPEC-029). Required missing/failed/blocked/NOT RUN evidence prevents acceptance. Record actual output, UTC, source/build/profile/policy/tool/fixture/target hashes, run/attempt, reviewer and raw evidence; verification and intended-use validation separate. Conditional/deferred scope is not required for alpha unless separately approved and enrolled. No test was executed; implementation remains BLOCKED pending tool and isolation qualification.
