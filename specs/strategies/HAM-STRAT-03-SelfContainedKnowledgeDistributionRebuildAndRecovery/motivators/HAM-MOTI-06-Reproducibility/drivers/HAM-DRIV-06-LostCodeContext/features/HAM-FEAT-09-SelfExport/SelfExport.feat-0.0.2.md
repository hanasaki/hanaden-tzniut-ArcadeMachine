# HAM-FEAT-09 - Self-export and rebuild

Copyright 2026 Frederick Bloom. AGPL-3.0-only.

Class: feat
Version: 0.0.2
Status: active 0.0.2 design contract; qualification NOT RUN.
Scope: Alpha.

## Contract

One native artifact embeds source examples/docs/VSIX/browser export; safe explicit extraction and independently reproducible offline docs/distribution.

Design trace seeds: REC-T16 REC-T17. Exact limits, fixture values and feature enrollment not yet approved remain explicit prerequisites, not invented results.

Reconciles existing 0.0.1 ID and its two existing case IDs. Prior title: HAM-FEAT-09 - self-export. Historical path retained in Git history; 0.0.2 supersedes active revision.

## Embedded acceptance suite

| Case | Input and action | Expected output | Verification | Validation | Status |
|---|---|---|---|---|---|
| HAM-FEAT-09-POS | Extract website/docs/system into clean target and independently compare inventory/bytes. | Exact manifest, no private data/bundled browser. | Independent reviewer checks composed evidence and exact expected result, plus own case distinct from enrolled child/dependency runs. | Independent player or maintainer exercises the stated positive use case and confirms actual outcome, not only a log. | NOT RUN |
| HAM-FEAT-09-NEG | Path escape, overwrite or corrupted output. | Fail with original intact. | Independent reviewer checks composed evidence and exact expected result, plus own case distinct from enrolled child/dependency runs. | Independent intended user observes safe denial or failure, preserved state/artifact as applicable and actionable recovery. | NOT RUN |
| HAM-FEAT-09-EDGE | Destination exists. | Denial or specifically authorized atomic transaction. | Independent reviewer checks composed evidence and exact expected result, plus own case distinct from enrolled child/dependency runs. | Independent intended user exercises the named boundary and observes documented result and limitation. | NOT RUN |

## Trace links

Primary parent: [HAM-DRIV-06](../../LostCodeContext.driv-0.0.2.md).

Owned children:
- [HAM-SPEC-INT-026](specifications/HAM-SPEC-INT-026-WebsiteDocsAndFullDistributionExtractExactly/WebsiteDocsAndFullDistributionExtractExactly.spec-0.0.2.md)
- [HAM-SPEC-INT-027](specifications/HAM-SPEC-INT-027-SelfContainedDocumentationRebuildsOffline/SelfContainedDocumentationRebuildsOffline.spec-0.0.2.md)

Explicit execution prerequisites (in addition to approved wave and own scope):
- None additional.

Inherited cross-references (impact/trace, not primary ownership or execution order):
- None.

## Regression and evidence

Run this node own suite and enrolled child/dependency suites; unique expected case/vector/revision/build/target/fixture leaf per qualification run counted once; shared references deduplicate, repeated/unexpected executions block and retries remain separate work evidence (SPEC-029). Required missing/failed/blocked/NOT RUN evidence prevents acceptance. Record actual output, UTC, source/build/profile/policy/tool/fixture/target hashes, run/attempt, reviewer and raw evidence; verification and intended-use validation separate. Conditional/deferred scope is not required for alpha unless separately approved and enrolled. No test was executed; implementation remains BLOCKED pending tool and isolation qualification.
