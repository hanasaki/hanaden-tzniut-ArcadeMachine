# HAM-SPEC-INT-035 - Verified embedded host library graph

Copyright 2026 Frederick Bloom. AGPL-3.0-only.

Class: spec
Version: 0.0.2
Status: active 0.0.2 design contract; qualification NOT RUN.
Scope: Alpha.

## Contract

Native Rust libraries preferred, justified embedded standard WASM cells with pinned source/build provenance, versioned interface and validated dependency DAG. Stage then atomically select; native replacement via whole executable update/restart.

Design trace seeds: D-11 REC-T20. Exact limits, fixture values and feature enrollment not yet approved remain explicit prerequisites, not invented results.

New scoped ownership node from Draft003 acceptance/design gaps; no additional game/release scope.


## Embedded registry and lifecycle

One native executable per supported target contains its approved Rust host libraries and any explicitly justified standard WASM cells; the same logical cell/profile registry describes browser export. No 0.0.2 external library pack, arbitrary shared-object loader, runtime native extension or guest-cartridge dependency loader. Trusted native Rust is part of the host trust boundary and has OS API access through approved adapters; it is not falsely called a guest sandbox. WASM library cells, including first-party cells, independently pass standard validation and profile checks before initialization.

Registry manifest semantic fields: logical cell ID and version, target/profile/interface ranges, source/build/toolchain provenance, exact embedded-byte digest (or qualified native build identity), declared imports/exports, required capabilities, edges to specific compatible dependencies, init/stop and fault behavior, and trust/approval references. Freeze representation, digest/signature policy and compatibility policy at G6 after actual G5 host use. Derive deterministic topological initialization order; reject missing, duplicate, cyclic or ambiguous dependency nodes and mismatched profile/digest/ABI/capability. Verify recursively before making a candidate eligible; initialization effects stay private until commit.

State: active generation -> candidate staged/verified -> initialized -> atomic activation at a safe boundary -> prior generation retired. A candidate failure (bad bytes, policy denial, init exception, cap exhaustion) must leave the still-authorized prior generation and live state unchanged; if active authorization is revoked with no eligible replacement, stop affected execution and fail closed. Native binary replacement requires qualified whole-executable upgrade/restart, never in-process arbitrary native code replacement. Browser verification must apply to the exact exported bytes and explicitly authorized offline manifest, not merely same-origin delivery. Record candidate/active identity, ordered dependency resolution, policy, target and activation/rollback receipt. Test A depends on B -> B initializes before A; A/B cycle, missing B, mismatched version, import denial, failed B/A init, stale permission and replacement scenario; no partial publication or unqualified healthy-state claim.

## Embedded acceptance suite

| Case | Input and action | Expected output | Verification | Validation | Status |
|---|---|---|---|---|---|
| HAM-SPEC-INT-035-POS | Load valid declared registry and comparable logical cells. | Verified graph and generation; no external library pack. | Independent reviewer observes exact fixture/input, target/build, raw output/state/diagnostic and compares with expected; record run identity and evidence. | Independent player or maintainer exercises the stated positive use case and confirms actual outcome, not only a log. | NOT RUN |
| HAM-SPEC-INT-035-NEG | Cycle, duplicate, bad digest/signature/import/ABI or revoked cell. | Reject; previous still-authorized graph or fail closed. | Independent reviewer observes exact fixture/input, target/build, raw output/state/diagnostic and compares with expected; record run identity and evidence. | Independent intended user observes safe denial or failure, preserved state/artifact as applicable and actionable recovery. | NOT RUN |
| HAM-SPEC-INT-035-EDGE | Init/resource failure after staging. | No partial activation. | Independent reviewer observes exact fixture/input, target/build, raw output/state/diagnostic and compares with expected; record run identity and evidence. | Independent intended user exercises the named boundary and observes documented result and limitation. | NOT RUN |

## Trace links

Primary parent: [HAM-FEAT-01](../../UniversalCabinet.feat-0.0.2.md).

Owned children:
- None; atomic specification owns the suite above.

Explicit execution prerequisites (in addition to approved wave and own scope):
- None additional.

Inherited cross-references (impact/trace, not primary ownership or execution order):
- None.

## Regression and evidence

Run this node own suite and enrolled child/dependency suites; unique expected case/vector/revision/build/target/fixture leaf per qualification run counted once; shared references deduplicate, repeated/unexpected executions block and retries remain separate work evidence (SPEC-029). Required missing/failed/blocked/NOT RUN evidence prevents acceptance. Record actual output, UTC, source/build/profile/policy/tool/fixture/target hashes, run/attempt, reviewer and raw evidence; verification and intended-use validation separate. Conditional/deferred scope is not required for alpha unless separately approved and enrolled. No test was executed; implementation remains BLOCKED pending tool and isolation qualification.
