# HAM-SPEC-INT-015 - Standard WASM module validation and sandbox

Copyright 2026 Frederick Bloom. AGPL-3.0-only.

Class: spec
Version: 0.0.2
Status: active 0.0.2 design contract; qualification NOT RUN.
Scope: Alpha.

## Contract

Independently decode/validate standard WASM derived by trusted compiler at load; enforce declared imports, memory/table/time/instruction and effects limits in native and browser host; never admit precompiled cartridge code.

Design trace seeds: REC-T12 REC-T14. Exact limits, fixture values and feature enrollment not yet approved remain explicit prerequisites, not invented results.

Reconciles existing 0.0.1 ID and its two existing case IDs. Prior title: HAM-SPEC-INT-015 - VM validates portable bytecode. Historical path retained in Git history; 0.0.2 supersedes active revision.


## Independent execution policy

Independently decode the exact compiled standard WASM bytes; validate format, types, indexes, import/export signatures, memory/table bounds, feature set and approved profile before instantiation. Only enumerated capability-scoped host imports are permitted; deny unknown modules/imports and ambient WASI, filesystem, network, clock or raw device access. Approve native engine and browser policy separately; portable browser WebAssembly does not imply a shared native fuel counter. Qualify bounded instrumentation/cooperative accounting, hard memory/host-effect bounds and watchdog cancellation with actual target evidence. If a browser cannot enforce an approved bound, deny that capability or target; no fail-open equivalence claim.

Stage effects in a transaction until the host commits an eligible tick. Structural/typing/capability denial, malformed address/length, OOB, resource exhaustion, timeout or cancellation cannot expose neighboring state or leave partial committed tick/effects. Retain exact trap/denial category, module/profile/host and last committed state identity. Test known allowed import and bounded effects, undeclared import, malformed typed module, invalid index/offset, memory limit and limit+1, nonterminating/timeout fixture, host effect quota and no partial state/audio/save publication. Browser and native admission receipts are independent; engine selection and numeric enforcement bounds require measured qualified evidence.

## Embedded acceptance suite

| Case | Input and action | Expected output | Verification | Validation | Status |
|---|---|---|---|---|---|
| HAM-SPEC-INT-015-POS | Trusted compiled module with allowed imports executes declared effect in both hosts. | Expected state/effect and bounded resources with separate validation evidence. | Independent reviewer observes exact fixture/input, target/build, raw output/state/diagnostic and compares with expected; record run identity and evidence. | Independent player or maintainer exercises the stated positive use case and confirms actual outcome, not only a log. | NOT RUN |
| HAM-SPEC-INT-015-NEG | Malformed module, unknown ambient import, OOB access or exhausted fuel/time. | Reject/trap/cancel with exact diagnostic; no partial commit or escape. | Independent reviewer observes exact fixture/input, target/build, raw output/state/diagnostic and compares with expected; record run identity and evidence. | Independent intended user observes safe denial or failure, preserved state/artifact as applicable and actionable recovery. | NOT RUN |
| HAM-SPEC-INT-015-EDGE | Limit just reached, next operation exceeds. | Boundary handling bounded; previously committed state retained. | Independent reviewer observes exact fixture/input, target/build, raw output/state/diagnostic and compares with expected; record run identity and evidence. | Independent intended user exercises the named boundary and observes documented result and limitation. | NOT RUN |

## Trace links

Primary parent: [HAM-FEAT-06](../../CartridgesAndHgl.feat-0.0.2.md).

Owned children:
- None; atomic specification owns the suite above.

Explicit execution prerequisites (in addition to approved wave and own scope):
- [HAM-SPEC-INT-014](../HAM-SPEC-INT-014-HglSourceCompilesReproducibly/HglSourceCompilesReproducibly.spec-0.0.2.md)

Inherited cross-references (impact/trace, not primary ownership or execution order):
- None.

## Regression and evidence

Run this node own suite and enrolled child/dependency suites; unique expected case/vector/revision/build/target/fixture leaf per qualification run counted once; shared references deduplicate, repeated/unexpected executions block and retries remain separate work evidence (SPEC-029). Required missing/failed/blocked/NOT RUN evidence prevents acceptance. Record actual output, UTC, source/build/profile/policy/tool/fixture/target hashes, run/attempt, reviewer and raw evidence; verification and intended-use validation separate. Conditional/deferred scope is not required for alpha unless separately approved and enrolled. No test was executed; implementation remains BLOCKED pending tool and isolation qualification.
