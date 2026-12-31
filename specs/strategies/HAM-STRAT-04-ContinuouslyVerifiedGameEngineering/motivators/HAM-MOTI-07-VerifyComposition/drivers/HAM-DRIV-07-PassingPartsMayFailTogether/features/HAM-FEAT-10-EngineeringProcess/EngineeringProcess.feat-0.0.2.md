# HAM-FEAT-10 - Engineering composition

Copyright 2026 Frederick Bloom. AGPL-3.0-only.

Class: feat
Version: 0.0.2
Status: active 0.0.2 design contract; qualification NOT RUN.
Scope: Alpha.

## Contract

Contract-first micro-TDD after approval, nested suites, independent reconstruction and parent own regression; workforce FEAT-13 crosslink. Historical Python doc generator/validator are legacy unapproved for current work; no execution. Future approved Bash or Rust/ZScript tooling generates and verifies canonical views and mirrored suites.

Design trace seeds: REC-T02. Exact limits, fixture values and feature enrollment not yet approved remain explicit prerequisites, not invented results.

Reconciles existing 0.0.1 ID and its two existing case IDs. Prior title: HAM-FEAT-10 - engineering process. Historical path retained in Git history; 0.0.2 supersedes active revision.

## Embedded acceptance suite

| Case | Input and action | Expected output | Verification | Validation | Status |
|---|---|---|---|---|---|
| HAM-FEAT-10-POS | Rebuild exact tested child and compose parent. | Artifact bytes/evidence match and own suite passes. | Independent reviewer checks composed evidence and exact expected result, plus own case distinct from enrolled child/dependency runs. | Independent maintainer exercises the governed workflow and observes expected outcome, limitations and audit; no product qualification inferred. | NOT RUN |
| HAM-FEAT-10-NEG | Missing receipt or divergent bytes. | Hold/rework affected scope. | Independent reviewer checks composed evidence and exact expected result, plus own case distinct from enrolled child/dependency runs. | Independent maintainer exercises the governed workflow and observes expected outcome, limitations and audit; no product qualification inferred. | NOT RUN |
| HAM-FEAT-10-EDGE | Same case on two targets. | Two distinct executions. | Independent reviewer checks composed evidence and exact expected result, plus own case distinct from enrolled child/dependency runs. | Independent maintainer exercises the governed workflow and observes expected outcome, limitations and audit; no product qualification inferred. | NOT RUN |

## Trace links

Primary parent: [HAM-DRIV-07](../../PassingPartsMayFailTogether.driv-0.0.2.md).

Owned children:
- [HAM-SPEC-INT-028](specifications/HAM-SPEC-INT-028-ScopedChildCanReconstructCandidateFromExactBase/ScopedChildCanReconstructCandidateFromExactBase.spec-0.0.2.md)
- [HAM-SPEC-INT-029](specifications/HAM-SPEC-INT-029-NestedSuitesDeduplicateLeafIdsAndEvidence/NestedSuitesDeduplicateLeafIdsAndEvidence.spec-0.0.2.md)
- [HAM-SPEC-INT-030](specifications/HAM-SPEC-INT-030-BothIndependentDigestsAndByteComparisonMatch/BothIndependentDigestsAndByteComparisonMatch.spec-0.0.2.md)

Explicit execution prerequisites (in addition to approved wave and own scope):
- None additional.

Inherited cross-references (impact/trace, not primary ownership or execution order):
- None.

## Regression and evidence

Run this node own suite and enrolled child/dependency suites; unique expected case/vector/revision/build/target/fixture leaf per qualification run counted once; shared references deduplicate, repeated/unexpected executions block and retries remain separate work evidence (SPEC-029). Required missing/failed/blocked/NOT RUN evidence prevents acceptance. Record actual output, UTC, source/build/profile/policy/tool/fixture/target hashes, run/attempt, reviewer and raw evidence; verification and intended-use validation separate. Conditional/deferred scope is not required for alpha unless separately approved and enrolled. No test was executed; implementation remains BLOCKED pending tool and isolation qualification.
