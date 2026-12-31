# HAM-SPEC-INT-049 - Bounded host-derived WASM cache

Copyright 2026 Frederick Bloom. AGPL-3.0-only.

Class: spec
Version: 0.0.2
Status: active 0.0.2 design contract; qualification NOT RUN.
Scope: Alpha.

## Contract

Derived WASM cache is host-owned, size/expiry bounded, keyed exact source/compiler/ABI/profile/policy/approval; never cartridge member or admission authority. Numeric thresholds measurement/owner gate.

Design trace seeds: D-07 REC-T12 REC-T14. Exact limits, fixture values and feature enrollment not yet approved remain explicit prerequisites, not invented results.

New scoped ownership node from Draft003 acceptance/design gaps; no additional game/release scope.


## Derived cache identity and lifecycle

Cache is a private performance optimization: key binds canonical source/inventory digest, manifest/identity, HGL/compiler and flags build identity, target/profile/ABI, applicable approval and policy identities, and module/map digest. Entry records creation/last-use or expiry and bounded byte accounting under the approved deterministic eviction policy. Cache hit repeats independent current-policy and module validation; no cache member is an authoritative source, approval or cartridge artifact. Changed source/profile/compiler/policy, revocation, bad digest or expiry invalidates hit; miss/rebuild if permitted or deny. Test same exact key, semantically different input, tampered bytes, expiry boundary and byte cap+1, crash/partial write and absent cache. Numeric cap/expiration, clock semantics and eviction ordering are G6 measurable decisions; privileged host JIT internal artifacts remain non-cartridge and outside guest trust.

## Embedded acceptance suite

| Case | Input and action | Expected output | Verification | Validation | Status |
|---|---|---|---|---|---|
| HAM-SPEC-INT-049-POS | Compile source, then access exact valid cache under reviewed policy and compare independently. | Matching module, verified identity and current policy, bounded bytes. | Independent reviewer observes exact fixture/input, target/build, raw output/state/diagnostic and compares with expected; record run identity and evidence. | Independent player or maintainer exercises the stated positive use case and confirms actual outcome, not only a log. | NOT RUN |
| HAM-SPEC-INT-049-NEG | Change source/compiler/policy or corrupt/revoke cache. | Discard/recompile and independently validate or deny; no bypass. | Independent reviewer observes exact fixture/input, target/build, raw output/state/diagnostic and compares with expected; record run identity and evidence. | Independent intended user observes safe denial or failure, preserved state/artifact as applicable and actionable recovery. | NOT RUN |
| HAM-SPEC-INT-049-EDGE | Expiry/size threshold reached. | Deterministic documented eviction or miss; no authoritative data lost. | Independent reviewer observes exact fixture/input, target/build, raw output/state/diagnostic and compares with expected; record run identity and evidence. | Independent intended user exercises the named boundary and observes documented result and limitation. | NOT RUN |

## Trace links

Primary parent: [HAM-FEAT-06](../../CartridgesAndHgl.feat-0.0.2.md).

Owned children:
- None; atomic specification owns the suite above.

Explicit execution prerequisites (in addition to approved wave and own scope):
- None additional.

Inherited cross-references (impact/trace, not primary ownership or execution order):
- None.

## Regression and evidence

Run this node own suite and enrolled child/dependency suites; unique expected case/vector/revision/build/target/fixture leaf per qualification run counted once; shared references deduplicate, repeated/unexpected executions block and retries remain separate work evidence (SPEC-029). Required missing/failed/blocked/NOT RUN evidence prevents acceptance. Record actual output, UTC, source/build/profile/policy/tool/fixture/target hashes, run/attempt, reviewer and raw evidence; verification and intended-use validation separate. Conditional/deferred scope is not required for alpha unless separately approved and enrolled. No test was executed; implementation remains BLOCKED pending tool and isolation qualification.
