# HAM-SPEC-INT-018 - Independent compile and load approval gates

Copyright 2026 Frederick Bloom. AGPL-3.0-only.

Class: spec
Version: 0.0.2
Status: active 0.0.2 design contract; qualification NOT RUN.
Scope: Alpha.

## Contract

Compiler and loader independently enforce exact reviewed identity, rights/rating/trust/profile and source asset set; IDE/debug/demo/cache cannot bypass.

Design trace seeds: REC-T13 REC-T14. Exact limits, fixture values and feature enrollment not yet approved remain explicit prerequisites, not invented results.

Reconciles existing 0.0.1 ID and its two existing case IDs. Prior title: HAM-SPEC-INT-018 - Compile and load independently gate reviewed exact assets. Historical path retained in Git history; 0.0.2 supersedes active revision.


## Two authorization boundaries

Compiler admission checks exact reviewed source/asset inventory, manifest/rights/rating/provenance, trust and profile policy, binds current decision and input digests to the compile receipt, and produces host-derived output only in private staging/cache. Independently at load, verify approved source and actual derived module identity, current policy/revocation and target profile/limits, and require module validation/activation receipt. Neither successful compilation nor cache/IDE/demo mode confers execution authorization. Test revoke or replace one approved source/asset after compile but before load; load must deny despite cache hit. Test changed policy/profile incompatible target and mismatched compiler/map identity. A load success identifies both distinct checks and same reviewed source; denial leaves prior active generation intact only if it remains authorized; otherwise stop affected execution. No preview execution when review status unknown.

## Embedded acceptance suite

| Case | Input and action | Expected output | Verification | Validation | Status |
|---|---|---|---|---|---|
| HAM-SPEC-INT-018-POS | Review exact HGL source/asset manifest then compile/load both runtimes. | Independent distinct receipts tied to same digests and policy. | Independent reviewer observes exact fixture/input, target/build, raw output/state/diagnostic and compares with expected; record run identity and evidence. | Independent player or maintainer exercises the stated positive use case and confirms actual outcome, not only a log. | NOT RUN |
| HAM-SPEC-INT-018-NEG | Alter asset or revoke trust after successful compile. | Loader denies regardless of cached executable; prior state intact. | Independent reviewer observes exact fixture/input, target/build, raw output/state/diagnostic and compares with expected; record run identity and evidence. | Independent intended user observes safe denial or failure, preserved state/artifact as applicable and actionable recovery. | NOT RUN |
| HAM-SPEC-INT-018-EDGE | Unknown review status. | Unapproved, no preview execution. | Independent reviewer observes exact fixture/input, target/build, raw output/state/diagnostic and compares with expected; record run identity and evidence. | Independent intended user exercises the named boundary and observes documented result and limitation. | NOT RUN |

## Trace links

Primary parent: [HAM-FEAT-07](../../ContentAndTechnicalSecurity.feat-0.0.2.md).

Owned children:
- None; atomic specification owns the suite above.

Explicit execution prerequisites (in addition to approved wave and own scope):
- [HAM-SPEC-INT-015](../../../HAM-FEAT-06-CartridgesAndHgl/specifications/HAM-SPEC-INT-015-StandardWasmModuleValidationAndSandbox/StandardWasmModuleValidationAndSandbox.spec-0.0.2.md)
- [HAM-SPEC-INT-016](../../../HAM-FEAT-06-CartridgesAndHgl/specifications/HAM-SPEC-INT-016-CanonicalArchiveAndManifestRoundTrip/CanonicalArchiveAndManifestRoundTrip.spec-0.0.2.md)
- [HAM-SPEC-INT-020](../HAM-SPEC-INT-020-BoundedExtractionDecompression/BoundedExtractionDecompression.spec-0.0.2.md)

Inherited cross-references (impact/trace, not primary ownership or execution order):
- None.

## Regression and evidence

Run this node own suite and enrolled child/dependency suites; unique expected case/vector/revision/build/target/fixture leaf per qualification run counted once; shared references deduplicate, repeated/unexpected executions block and retries remain separate work evidence (SPEC-029). Required missing/failed/blocked/NOT RUN evidence prevents acceptance. Record actual output, UTC, source/build/profile/policy/tool/fixture/target hashes, run/attempt, reviewer and raw evidence; verification and intended-use validation separate. Conditional/deferred scope is not required for alpha unless separately approved and enrolled. No test was executed; implementation remains BLOCKED pending tool and isolation qualification.
