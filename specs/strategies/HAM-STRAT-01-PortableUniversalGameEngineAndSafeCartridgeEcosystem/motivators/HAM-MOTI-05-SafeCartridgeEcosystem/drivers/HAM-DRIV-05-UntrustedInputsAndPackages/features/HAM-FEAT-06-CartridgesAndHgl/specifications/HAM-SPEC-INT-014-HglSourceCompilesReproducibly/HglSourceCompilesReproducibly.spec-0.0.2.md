# HAM-SPEC-INT-014 - HGL compiles reproducibly to standard WASM

Copyright 2026 Frederick Bloom. AGPL-3.0-only.

Class: spec
Version: 0.0.2
Status: active 0.0.2 design contract; qualification NOT RUN.
Scope: Alpha.

## Contract

After G5/G6 approved HGL grammar/ABI, exact source/modules/compiler/profile/flags generate deterministic standard WASM and exact source-map identity; source remains authoritative.

Design trace seeds: REC-T12 D-03. Exact limits, fixture values and feature enrollment not yet approved remain explicit prerequisites, not invented results.

Reconciles existing 0.0.1 ID and its two existing case IDs. Prior title: HAM-SPEC-INT-014 - HGL source compiles reproducibly. Historical path retained in Git history; 0.0.2 supersedes active revision.


## Authoritative source and mapping

HGL source is authoritative; only a host-derived standard WASM module can execute after approval. G6 freezes grammar, module/import resolution, type/effect rules, diagnostics and supported language version using actual G5 observations; no guessed syntax or custom VM. Compile exact selected source inventory, HGL/host compiler build, feature flags and interface/profile versions. Replay on qualified target, compare canonical module bytes/digest under the frozen deterministic compiler settings, and use an independent standard module validator. Source-map identity binds source path and exact digest, source span and emitted module/function/instruction location, compiler/flags and module digest. IDE/debugger must not accept a stale or mismatched source map. Define encoding and diagnostics schema with grammar approval; preserve source span/reason even on failure and never emit an admitted executable for malformed or incompatible input. Load-time compiling is separate from trusted native engine's possible ephemeral CPU JIT; no compiler-JIT CPU output enters the cartridge.

## Embedded acceptance suite

| Case | Input and action | Expected output | Verification | Validation | Status |
|---|---|---|---|---|---|
| HAM-SPEC-INT-014-POS | Compile pinned valid source twice independently on qualified compiler targets. | Same module bytes/hash and source-map binding; standard independent validator accepts. | Independent reviewer observes exact fixture/input, target/build, raw output/state/diagnostic and compares with expected; record run identity and evidence. | Independent player or maintainer exercises the stated positive use case and confirms actual outcome, not only a log. | NOT RUN |
| HAM-SPEC-INT-014-NEG | Malformed HGL, import or incompatible profile. | Source-scoped typed diagnostic; no executable admission. | Independent reviewer observes exact fixture/input, target/build, raw output/state/diagnostic and compares with expected; record run identity and evidence. | Independent intended user observes safe denial or failure, preserved state/artifact as applicable and actionable recovery. | NOT RUN |
| HAM-SPEC-INT-014-EDGE | Valid source at approved resource bound. | Compile within bound, exact output or documented bounded failure. | Independent reviewer observes exact fixture/input, target/build, raw output/state/diagnostic and compares with expected; record run identity and evidence. | Independent intended user exercises the named boundary and observes documented result and limitation. | NOT RUN |

## Trace links

Primary parent: [HAM-FEAT-06](../../CartridgesAndHgl.feat-0.0.2.md).

Owned children:
- None; atomic specification owns the suite above.

Explicit execution prerequisites (in addition to approved wave and own scope):
- [HAM-SPEC-INT-036](../HAM-SPEC-INT-036-RuntimeDerivedAbiAndCapabilityProfile/RuntimeDerivedAbiAndCapabilityProfile.spec-0.0.2.md)

Inherited cross-references (impact/trace, not primary ownership or execution order):
- None.

## Regression and evidence

Run this node own suite and enrolled child/dependency suites; unique expected case/vector/revision/build/target/fixture leaf per qualification run counted once; shared references deduplicate, repeated/unexpected executions block and retries remain separate work evidence (SPEC-029). Required missing/failed/blocked/NOT RUN evidence prevents acceptance. Record actual output, UTC, source/build/profile/policy/tool/fixture/target hashes, run/attempt, reviewer and raw evidence; verification and intended-use validation separate. Conditional/deferred scope is not required for alpha unless separately approved and enrolled. No test was executed; implementation remains BLOCKED pending tool and isolation qualification.
