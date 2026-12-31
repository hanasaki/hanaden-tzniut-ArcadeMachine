# HAM-FEAT-07 - Content and technical security

Copyright 2026 Frederick Bloom. AGPL-3.0-only.

Class: feat
Version: 0.0.2
Status: active 0.0.2 design contract; qualification NOT RUN.
Scope: Alpha.

## Contract

Independently gate exact assets/content/rating/rights/trust at compile/load; bounded extraction and no preview bypass.

Design trace seeds: D-05 REC-T13 REC-T14. Exact limits, fixture values and feature enrollment not yet approved remain explicit prerequisites, not invented results.

Reconciles existing 0.0.1 ID and its two existing case IDs. Prior title: HAM-FEAT-07 - content and technical security. Historical path retained in Git history; 0.0.2 supersedes active revision.

## Embedded acceptance suite

| Case | Input and action | Expected output | Verification | Validation | Status |
|---|---|---|---|---|---|
| HAM-FEAT-07-POS | Admit lawful reviewed package. | Only approved assets/profile execute. | Independent reviewer checks composed evidence and exact expected result, plus own case distinct from enrolled child/dependency runs. | Independent player or maintainer exercises the stated positive use case and confirms actual outcome, not only a log. | NOT RUN |
| HAM-FEAT-07-NEG | Tampered content or archive escape/bomb. | Reject before execution/escape. | Independent reviewer checks composed evidence and exact expected result, plus own case distinct from enrolled child/dependency runs. | Independent intended user observes safe denial or failure, preserved state/artifact as applicable and actionable recovery. | NOT RUN |
| HAM-FEAT-07-EDGE | Unknown rights/rating or revoked trust. | Unapproved/quarantine. | Independent reviewer checks composed evidence and exact expected result, plus own case distinct from enrolled child/dependency runs. | Independent intended user exercises the named boundary and observes documented result and limitation. | NOT RUN |

## Trace links

Primary parent: [HAM-DRIV-05](../../UntrustedInputsAndPackages.driv-0.0.2.md).

Owned children:
- [HAM-SPEC-INT-018](specifications/HAM-SPEC-INT-018-CompileAndLoadIndependentlyGateReviewedExactAssets/CompileAndLoadIndependentlyGateReviewedExactAssets.spec-0.0.2.md)
- [HAM-SPEC-INT-019](specifications/HAM-SPEC-INT-019-RatingsProvenanceAndLicenseVisible/RatingsProvenanceAndLicenseVisible.spec-0.0.2.md)
- [HAM-SPEC-INT-020](specifications/HAM-SPEC-INT-020-BoundedExtractionDecompression/BoundedExtractionDecompression.spec-0.0.2.md)

Explicit execution prerequisites (in addition to approved wave and own scope):
- None additional.

Inherited cross-references (impact/trace, not primary ownership or execution order):
- None.

## Regression and evidence

Run this node own suite and enrolled child/dependency suites; unique expected case/vector/revision/build/target/fixture leaf per qualification run counted once; shared references deduplicate, repeated/unexpected executions block and retries remain separate work evidence (SPEC-029). Required missing/failed/blocked/NOT RUN evidence prevents acceptance. Record actual output, UTC, source/build/profile/policy/tool/fixture/target hashes, run/attempt, reviewer and raw evidence; verification and intended-use validation separate. Conditional/deferred scope is not required for alpha unless separately approved and enrolled. No test was executed; implementation remains BLOCKED pending tool and isolation qualification.
