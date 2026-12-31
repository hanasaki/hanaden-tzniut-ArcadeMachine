# HAM-STRAT-01 - Portable engine and safe cartridge ecosystem

Copyright 2026 Frederick Bloom. AGPL-3.0-only.

Class: strat
Version: 0.0.2
Status: active 0.0.2 design contract; qualification NOT RUN.
Scope: Alpha.

## Contract

Provide one deterministic, offline native and browser host with trusted library profiles and source-only HGL cartridges; derive ABI after complete direct-host proof.

Design trace seeds: D-02 D-03 D-04 D-11 REC-T03 REC-T05 REC-T11 REC-T15a. Exact limits, fixture values and feature enrollment not yet approved remain explicit prerequisites, not invented results.

Reconciles existing 0.0.1 ID and its two existing case IDs. Prior title: HAM-STRAT-01 - Portable universal game engine and safe cartridge ecosystem.. Historical path retained in Git history; 0.0.2 supersedes active revision.

## Embedded acceptance suite

| Case | Input and action | Expected output | Verification | Validation | Status |
|---|---|---|---|---|---|
| HAM-STRAT-01-POS | Run qualified native and browser original reference, then admitted HGL version with same seed and logical input. | Canonical state/effects agree across targets; independent admission and offline play accepted. | Independent reviewer checks composed evidence and exact expected result, plus own case distinct from enrolled child/dependency runs. | Independent player or maintainer exercises the stated positive use case and confirms actual outcome, not only a log. | NOT RUN |
| HAM-STRAT-01-NEG | Present altered cartridge or divergence in same replay. | Reject altered source or hold parity qualification; previous state intact. | Independent reviewer checks composed evidence and exact expected result, plus own case distinct from enrolled child/dependency runs. | Independent intended user observes safe denial or failure, preserved state/artifact as applicable and actionable recovery. | NOT RUN |
| HAM-STRAT-01-EDGE | Select target without approved adapter. | Capability unavailable, no support claim. | Independent reviewer checks composed evidence and exact expected result, plus own case distinct from enrolled child/dependency runs. | Independent intended user exercises the named boundary and observes documented result and limitation. | NOT RUN |

## Trace links

Primary parent: product Constitution/charter (owner ratification pending).

Owned children:
- [HAM-MOTI-01](motivators/HAM-MOTI-01-CommonPortableEngine/CommonPortableEngine.moti-0.0.2.md)
- [HAM-MOTI-05](motivators/HAM-MOTI-05-SafeCartridgeEcosystem/SafeCartridgeEcosystem.moti-0.0.2.md)

Explicit execution prerequisites (in addition to approved wave and own scope):
- None additional.

Inherited cross-references (impact/trace, not primary ownership or execution order):
- None.

## Regression and evidence

Run this node own suite and enrolled child/dependency suites; unique expected case/vector/revision/build/target/fixture leaf per qualification run counted once; shared references deduplicate, repeated/unexpected executions block and retries remain separate work evidence (SPEC-029). Required missing/failed/blocked/NOT RUN evidence prevents acceptance. Record actual output, UTC, source/build/profile/policy/tool/fixture/target hashes, run/attempt, reviewer and raw evidence; verification and intended-use validation separate. Conditional/deferred scope is not required for alpha unless separately approved and enrolled. No test was executed; implementation remains BLOCKED pending tool and isolation qualification.
