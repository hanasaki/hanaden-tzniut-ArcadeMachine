# HAM-SPEC-INT-028 - Scoped reconstruction from exact base

Copyright 2026 Frederick Bloom. AGPL-3.0-only.

Class: spec
Version: 0.0.2
Status: active 0.0.2 design contract; qualification NOT RUN.
Scope: Alpha.

## Contract

Trusted parent MUST reconstruct an accepted candidate from exact immutable base/instructions; producer cannot Git-promote or self-qualify.

Design trace seeds: REC-T02. Exact limits, fixture values and feature enrollment not yet approved remain explicit prerequisites, not invented results.

Reconciles existing 0.0.1 ID and its two existing case IDs. Prior title: HAM-SPEC-INT-028 - Scoped child can reconstruct candidate from exact base. Historical path retained in Git history; 0.0.2 supersedes active revision.

## Embedded acceptance suite

| Case | Input and action | Expected output | Verification | Validation | Status |
|---|---|---|---|---|---|
| HAM-SPEC-INT-028-POS | Receive sealed scoped candidate and independently reconstruct on clean exact base. | Expected artifact bytes and independent reviewer receipt. | Independent reviewer observes exact fixture/input, target/build, raw output/state/diagnostic and compares with expected; record run identity and evidence. | Independent maintainer exercises the governed workflow and observes expected outcome, limitations and audit; no product qualification inferred. | NOT RUN |
| HAM-SPEC-INT-028-NEG | Changed base, out-of-scope file or missing reconstruct step. | Hold/reseal/replan; no promotion. | Independent reviewer observes exact fixture/input, target/build, raw output/state/diagnostic and compares with expected; record run identity and evidence. | Independent maintainer exercises the governed workflow and observes expected outcome, limitations and audit; no product qualification inferred. | NOT RUN |
| HAM-SPEC-INT-028-EDGE | Cancellation after partial candidate. | Preserve partial report; no accepted status. | Independent reviewer observes exact fixture/input, target/build, raw output/state/diagnostic and compares with expected; record run identity and evidence. | Independent maintainer exercises the governed workflow and observes expected outcome, limitations and audit; no product qualification inferred. | NOT RUN |

## Trace links

Primary parent: [HAM-FEAT-10](../../EngineeringProcess.feat-0.0.2.md).

Owned children:
- None; atomic specification owns the suite above.

Explicit execution prerequisites (in addition to approved wave and own scope):
- [HAM-SPEC-INT-042](../../../../../../../HAM-MOTI-08-GovernedWorkforce/drivers/HAM-DRIV-08-UnmanagedDelegation/features/HAM-FEAT-13-GovernedWorkforceAndContinuity/specifications/HAM-SPEC-INT-042-QualifiedRecursiveWorkerIsolation/QualifiedRecursiveWorkerIsolation.spec-0.0.2.md)
- [HAM-SPEC-INT-043](../../../../../../../HAM-MOTI-08-GovernedWorkforce/drivers/HAM-DRIV-08-UnmanagedDelegation/features/HAM-FEAT-13-GovernedWorkforceAndContinuity/specifications/HAM-SPEC-INT-043-RecursiveImpactAndHitlDecisions/RecursiveImpactAndHitlDecisions.spec-0.0.2.md)

Inherited cross-references (impact/trace, not primary ownership or execution order):
- None.

## Regression and evidence

Run this node own suite and enrolled child/dependency suites; unique expected case/vector/revision/build/target/fixture leaf per qualification run counted once; shared references deduplicate, repeated/unexpected executions block and retries remain separate work evidence (SPEC-029). Required missing/failed/blocked/NOT RUN evidence prevents acceptance. Record actual output, UTC, source/build/profile/policy/tool/fixture/target hashes, run/attempt, reviewer and raw evidence; verification and intended-use validation separate. Conditional/deferred scope is not required for alpha unless separately approved and enrolled. No test was executed; implementation remains BLOCKED pending tool and isolation qualification.
