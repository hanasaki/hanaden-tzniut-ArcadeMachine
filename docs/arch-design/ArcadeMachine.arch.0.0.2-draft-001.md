# Hanaden Arcade Machine 0.0.2 — Recovery Plan and Architecture Review

**Status:** PROPOSED — HUMAN REVIEW ONLY; not an approved product specification, baseline, implementation, branch, deployment or release.  
**Owner:** Frederick Bloom  
**Date:** 2026-12-30 (US/Eastern)  
**Work-item namespace:** `REC-` (planning identities, not replacements for existing `HAM-*` requirements).  
**Decision rule:** explicit authorization before branch creation, cleanup, implementation, scope expansion, merge, tag, push or publication. This document describes future work; it does not assert that those actions or any product tests have happened.

## 1. Objective, scope and recovered evidence

Recover the user's original arcade-playing system as **Hanaden Arcade Machine**, whose product is the cabinet/host and whose independently collectible games are cartridges. The recovery release is **0.0.2**; the earlier production artifact is **0.0.1** only where its version, URL and identity can be substantiated. Preserve 0.0.1 as a read-only baseline. Build no replica of a named commercial game: reuse only verified user-owned source and authorized assets, or independently author original titles under explicit approval. The first reference game is an original asteroid-themed game, not a reproduction of third-party game assets or levels.

The immediate engineering objective is to recover evidence, establish the charter, then prove a complete, directly linked Rust host runtime on native and browser targets before formalizing a cartridge interface or game language. Architecture discovery may use small provisional interfaces and measurement; they do not constitute an approved ABI. After discovery, implement an HGL compiler whose output is **standard WebAssembly**; cartridge distribution is **source-only** with its declared nonexecutable assets and metadata. No custom virtual machine, cartridge-native binary, or distributed precompiled WASM is part of the proposed 0.0.2 standard. Standard WASM engines in the trusted host execute derived code under a constrained capability boundary.

### 1.1 Evidence register (not a proof of product execution)

| Input | Observed or reported finding | Confidence and consequence |
|---|---|---|
| `ArcadeMachine-Recovery.tar.gz`, `ArcadeMachine-Directory-Tree.txt` | Archive contains a recovery working-tree snapshot and directory scaffolding for bare Git and develop. The supplied bare refs/objects are not populated with a restorable commit graph; its HEAD points to master. | Directly inspected archive; does not establish remote develop history. Verify canonical remote independently. |
| Archived `docs/ai-hitl/chronicles/...ArcadeMachineRecovery.ai-hitl.collab-0.0.1/` | 23 selected dialogue records, 23 exact local objects; recorded SHA-256 chain and payload bytes checked. Header `346d90164738dca1ebd9663233d3bf4fb2684de6d5271e0597df99bf1c9c8043`; tail `526b3f8fc5ba45c2f127b319f773266fc3e131ad5e68d134ad4497f6e90dc07f`. Status OPEN, incomplete capture. | Previously inspected; evidence of recorded statements and local integrity, not completeness, full session chronology, or authenticity outside anchored checkpoints. |
| `engineering.md`, `ArcadeMachine.arch.0.0.1-draft-001.md` | Six strategies, ten motivators, ten drivers, twelve features, 34 registered atomic specs; two driver leaves lack owned features. Integrated acceptance rows explicitly NOT RUN; browser-only recovery scope defers native/CLI/VS Code. | Recovered design, not executable qualification. Reconcile new scope without renumbering valid canonical IDs. Generic test oracles need precision. |
| Archived `engineering/recovery-gaps.md`, `engineering/kanban/board.md`, `engineering/lessons-learned/2026-12-29-design-review-bootstrap.md` | Recovery reports unavailable executable, full transcript, production URL, full browser test evidence and signoff. Earlier Git bundle restore/whitespace failures were corrected in a document transfer exercise; no game product tests claimed. | Findings distinguish document transfer and product recovery. Do not treat old commit references or test claims as current production evidence. |
| `AI-HITL-Instructions.md`, `Generic-Event-Record-0.0.1-DRAFT-1.md` | Instructions discuss GEE v2, portable Chronicle, local schema registry, exact bytes, explicit closure; DRAFT-1 is a proposed new wire envelope and prior Chronicle uses a self-contained header. | Freeze original schemas; do not silently merge wire formats. Confirm current Chronicle schema policy via ADR. |
| `tzniut-ham-0.0.1-cli-help-draft.8.txt` | Proposed unified command-line tool and help contracts, not observed installed CLI. | Trace requirements to actual executable when qualified. |
| Original production site, remote Git canonical refs and complete original source | Not established by the selected recovery archive alone. | First evidence wave must locate independently. Missing source/rights or unidentified production version is a gate, not permission to fabricate provenance. |

The forensics report will label user reports of context deterioration, missing file availability and subsequent recovery as testimony or observed facts according to available evidence. Record timestamps, event order, file hashes, mount/storage/environment IDs where available, discrepancies and missing observations separately. Avoid diagnosing "AI Alzheimer's" as physical causation or asserting a storage deletion/remount without telemetry. Record unknown causes as unknown. Preserve original evidence bytes and create distinct redacted, scoped views if unrelated/private material is present. No history rewrite by default.

### 1.2 Decisions requiring review

| Decision | Proposed direction / review question |
|---|---|
| D-01 Repository | Verify actual repository/remote develop tip; propose `recovery/0.0.2` based on that exact commit. Confirm branch name and authority. Do not create from an empty archive or modify main/develop. |
| D-02 Product scope | Native Rust application + existing browser runtime + unified Rust CLI and VS Code extension; no bundled browser or native WebView dependency. Browser web build is independently usable, offline after local install. |
| D-03 Cartridge | Self-contained HGL source, manifest, original/authorized nonexecutable assets, docs, rights and fixtures; compile on admission/load to standard WASM. No publisher binaries. Host-owned versioned capability profiles, no independently distributable library cartridges or runtime package manager in 0.0.2. Internal source modules within one cartridge are allowed, bounded and local. |
| D-04 Runtime discovery | Complete direct-host reference game in 2D, 2.5D and genuine 3D, live transitions, controls, audio, resize and settings in both runtimes before ABI or HGL specification freeze. |
| D-05 Licensing | Preserve historic AGPL-3.0-only host policy pending explicit owner decision. Strict noncopyleft third-party dependencies is a separate constraint; it does not silently relicense owned code. Confirm whether host and official games stay AGPL or move to a different policy and which SPDX expressions qualify. Gate all target-resolved direct/transitive, build-time and runtime dependencies and their artifacts; separate asset rights/provenance. Qualified licensing reviewer resolves ambiguous cases; no legal conclusions inferred from a README. |
| D-06 Data and settings | Bounded, game-declared dynamic skill, audio/volume, player and lives controls; valid tick-boundary transaction and event, invalid rollback. Clarify player count changes versus seat count/lives versus local/optional network multiplayer; no invented mandatory online service. |
| D-07 Cache | Authoritative cartridge is source-only. Compile at admission/load. Optional host-local deterministic derived cache keyed by exact source+profile+compiler+policy/approval identities is proposed, not a mandatory package member. Confirm whether every launch must recompile regardless of cache; no cache bypass of admission. |
| D-08 Targets | Confirm required native OS/CPU/GPU/driver and browser/device/OS matrix, hardware/audio witness availability, performance and resource thresholds; no untested target marketed as supported. |
| D-09 Documentation | Use Markdown for human decisions/charter/ownership trees and embedded Mermaid; SPECTRA only after the exact parser, validator, execution tooling and human-view semantic equivalence qualify independently on positive/negative/round-trip fixtures; otherwise retain normative Markdown, structured trace indexes and non-normative SPECTRA drafts. Exactly one normative owner for each fact; no duplicate hand-maintained Markdown vs SPECTRA contracts. Preserve Hanaden extended UUID conventions and fixed root file names. |
| D-10 Release authority | Approve phase gates separately or delegate bounded work after review; release remains human-authorized. No approval for publication is inferred from approval to plan. |

## 2. Provisional architecture for discovery (not final ABI)

### 2.1 Runtime domains and portability

Native and browser share original Rust library code for deterministic core, event model, mechanical rules, input semantics, game-declared settings, admission contracts and test vectors. They are **different target builds**, never expected to have identical binaries across targets; same exact logical inputs must produce equivalent canonical gameplay state and effects. Native is a standalone Rust executable using native window/input/audio and hardware-accelerated graphics, not an embedded browser. Browser uses the installed browser's standards-compliant WASM/graphics/audio facilities; no browser package shipped or required cloud service. Hardware capabilities and fallback paths are discovered and reported, not assumed.

Standard host profiles are versioned capability bundles (e.g., core math, deterministic random, geometry/collision, graphics intents, audio intents, settings, input). They are compiled into/owned by the trusted host, not independently installable cartridges. Future composable profile candidates: board/turn/legal-action/search and strategy/grid/graph/resources. Asteroid discovery neither freezes nor implements these; require actual consumer need, approved impact, measurable tests and security/resource evidence before addition. Candidate boundary calls are derived from the qualified direct-host game: typed data, bounded resource use, explicit lifecycle and effect intents. No gameplay state may depend implicitly on rendering frame rate, device orientation, host wall clock, audio callback order or native/browser scheduling. The kernel processes authorized normalized events in a deterministic order at logical ticks; stable seed and state representation support replay. Rendering/audio consume committed intents after a successful transaction. Private infobus is in-process/host-local typed asynchronous messaging with bounded queues, no requirement for external message brokers or network access. Native threads and browser workers/event-loop execution may differ physically; message order, admission, error behavior and game outcomes must comply with the same logical contract. One deterministic simulation owner commits each tick. Use isolated bounded host compile and I/O worker pools with typed request/response identities, asynchronous rendezvous, cancellation and stale-response rejection; no worker directly mutates game state. Reserve native audio real-time callback for bounded PCM work: no locks, blocking calls, heap allocations or logging in that callback; report diagnostics through a non-real-time path.

```mermaid
flowchart TB
  H[Human input and cabinet UI] --> N[Native Rust runner]
  H --> B[Existing browser runner]
  N --> NH[Native window input GPU and audio adapters]
  B --> BH[Browser Web APIs and standard graphics audio]
  N --> C[Shared Rust host libraries]
  B --> C
  C --> E[Typed private async infobus]
  E --> K[Deterministic tick kernel and state]
  K --> P[Host owned capability profiles]
  K --> O[Committed render audio and score intents]
  O --> NH
  O --> BH
  C --> L[Structured logging and evidence adapters]
  D[Direct-host original reference game - discovery] --> C
  S[Source-only HGL cartridge - later phase] --> A[Admission compiler independent verifier]
  A --> W[Standard WASM execution boundary]
  W --> P
  W --> K
```

Direct-host reference and cartridge paths are distinct. The former intentionally calls shared host libraries to discover the necessary mechanisms prior to formalizing the language/ABI; it is not a cartridge. The latter cannot call arbitrary Rust or host symbols; its compiler-derived WASM uses only independently validated, versioned, capability-limited imports. Do not create a game-specific switch in the host for each later title.

### 2.2 Provisional technology choices and qualification sources

The architecture/security specialist supplied the following candidate components and primary references; versions, platform compatibility, actual behavior and target-resolved licenses still require qualification and owner approval. Alternatives compete only when a measured deficiency justifies them; not all alternatives ship.

| Boundary | Candidate | Rationale / primary source |
|---|---|---|
| HGL compiler implementation | Rust typed AST → IR → standard WASM emission via `wasm-encoder`; independent `wasmparser` + policy verifier | Reuse standard binary encoding and engine semantics, no invented ISA/VM; [wasm-encoder](https://docs.rs/wasm-encoder/latest/wasm_encoder/), [WebAssembly core specification](https://webassembly.github.io/spec/core/), [wasmparser](https://docs.rs/wasmparser/latest/wasmparser/). |
| Alternate compiler backend | LLVM/LLD only as benchmarked alternative if demand warrants; no embedded LLVM by default | LLVM/LLD are compilation tooling, not a game runtime or sandbox. [LLD WebAssembly](https://lld.llvm.org/WebAssembly.html). |
| Native standard WASM execution | Wasmi reference interpreter candidate; Wasmtime comparator only if approved/needed, trusted host JIT and not cartridge-distributed native code | Select based on actual semantics, fuel/time/memory bounds, startup, size, performance and license graph. [Wasmi](https://github.com/wasmi-labs/wasmi), [Wasmtime](https://github.com/bytecodealliance/wasmtime). |
| Browser WASM execution | Standard browser engine candidate; evaluate same Wasmi compiled to WASM only if necessary for enforceable parity | The browser implementation must enforce equivalent resource/capability behavior. Browser engine bounds alone do not guarantee DoS prevention. No bundled browser. |
| Graphics | Rust `wgpu` candidate (reported MIT/Apache-2.0; native Vulkan/Metal/D3D12/OpenGL and browser WebGPU/WebGL2 possibilities) | Qualify actual target support, adapter/backend selection, rendering and degradation explicitly. [wgpu](https://github.com/gfx-rs/wgpu/blob/trunk/README.md). |
| Native window/input | `winit` candidate (reported Apache-2.0) | Native window and input events; controller/touch/trackball coverage requires adapter qualification. [winit](https://github.com/rust-windowing/winit). |
| Native PCM audio | `CPAL` candidate (reported Apache-2.0) | Device enumeration/stream and error handling; browser audio adapter separately qualified. [CPAL](https://github.com/RustAudio/cpal). |
| Logging | Native Rust `tracing`/subscriber or approved equivalent, browser WASM bridge to structured local NDJSON and optional console | Same normalized logging envelope, severity, correlation/session/tick/operation/attempt IDs, UTC Z event time/source-time distinction; browser min available precision explicitly indicated, monotonic durations where possible. No secrets; logs cannot drive gameplay. Native/Browser logging adapters test round-trip and backpressure. |
| Editor integration | Rust command-line language tooling; Language Server Protocol (LSP) and Debug Adapter Protocol (DAP) standards | One language semantic implementation and real-runtime debugger; thin VS Code client packaged offline; source maps from exact source digest to exact derived module hash, statement span, byte offset and program counter; [LSP 3.17](https://microsoft.github.io/language-server-protocol/specifications/lsp/3.17/specification/), [DAP](https://microsoft.github.io/debug-adapter-protocol/), [VS Code debugger extension](https://code.visualstudio.com/api/extension-guides/debugger-extension). |
| Toolchain | `mise` pinned toolchain, Cargo workspaces, Rust stable; exact versions/`Cargo.lock` only after qualification | No made-up versions; deterministic builds on authorized target, Rust nightly only if justified. Build commands, dependency sources/checksums, profile/flags and target logged. |

All library choices are candidates: demonstrate no forbidden direct/transitive dependency at **each** target and feature set; record resolved SPDX expressions and license files/evidence; separate development/build proc-macro or tool binaries, linked runtime artifacts, JS glue, assets, data and distribution obligations. Reject unresolved/incompatible/forbidden dependencies or obtain explicit approved exceptions before release; do not infer legal compatibility from a package name. No mandatory cloud API, network dependency or unreviewed executable download at play time.

### 2.3 Live presentation and game settings

2D rendering is planar; 2.5D uses perspective/depth presentation over planar logical behavior and visual-only transitions preserve canonical simulation state. True 3D requires genuine movement and collision along declared third-axis geometry; transition may require an explicitly defined state migration. It is invalid to pass perspective alone as 3D. All six directed transitions (2D→2.5D, 2.5D→2D, 2D→3D, 3D→2D, 2.5D→3D, 3D→2.5D) must be live-switchable on the reference game through game-declared valid transitions. Each declares accepted combinations, ranges, exact permitted state mapping, tick boundary and validation; no silent reset or loss of score/progress. For each transition, prepare candidate state, validate, then atomically commit at a specified tick boundary. Invalid or unsupported transitions must retain the unchanged current mode/state with a user-facing diagnostic. Controls, difficulty/skill, lives, player/seat constraints, volume/audio and presentation options remain dynamically adjustable only within game-declared bounded policy and authorized player scope. Record effective change and valid tick, classify assisted scoring where appropriate; malformed/unauthorized values never mutate state. Audio/volume and visual palette controls do not alter deterministic game logic. Preserve current progress and settings across valid resize/orientation/window transitions; prioritize maximum usable gameplay area, mobile safe area, clear audio recovery and no clipped controls. Confirm exact player-count/network semantics before freezing contracts or adding online functionality.

### 2.4 Cartridge lifecycle, standard WASM and security (future phases)

A cartridge is a bounded canonical `tar.gz` archive containing HGL source/module files, typed manifest, game assets, game help/specifications and conformance fixtures, exact inventory/rights/license/approval evidence. Format and exact manifest/schema/entry layout are provisional until W11–W12. Only approved nonexecutable asset types are admitted. Reject undeclared files, absolute/traversal paths, symbolic/hard links, duplicates, device entries, decompression bombs, external URL resources or publisher-native/WASM/script executable payloads. Inspect actual content/format and declared type, not extension alone; reject `.wasm`, native executables/shared objects, JS code, `build.rs`, proc macros, disguised executables, missing authoritative HGL source and executable assets. Inert authorized media assets remain allowed. No executable cache member in source-only distribution. Read-only inspection and decompilation of derived WASM for debugging never execute untrusted code. Original source preserves syntax/comments that decompilation cannot reconstruct; exact source is authoritative.

```mermaid
flowchart TD
  I[Select local source-only cartridge] --> S[Bounded staging archive and schema checks]
  S --> R[Exact source assets rights rating approval check]
  R --> C[Trusted HGL compiler emits standard WASM]
  C --> V[Independent standard WASM and policy verifier]
  V --> A[Load-time exact identity and capability admission]
  A --> T[Atomic install or game start transaction]
  T --> X[Run in standard engine with allowed host imports]
  X --> O[Commit permitted state effects per tick]
  X --> F[Fault or budget exhaustion]
  F --> Z[Rollback and diagnostic]
  S -->|Rejected| Z
  R -->|Rejected| Z
  V -->|Rejected| Z
  A -->|Rejected| Z
  V --> K[Optional host-local derived cache keyed by all identities]
  K --> A
```

The verifier must independently validate standard WASM structure/types/control flow and application policy (approved imports/exports, proposal/feature subset, resource limits, required instrumentation or bounded control flow, profile and exact identity). No WASI, arbitrary file/network/clock/system access, dynamic linking, arbitrary host symbols or external browser ambient APIs for cartridge code. WASM alone is not a full security policy. Enforce per-tick instruction/fuel or equivalently qualified bounded execution, memory/table/stack/queue limits, bounded host primitives/asset decoding, timeout/cancellation and worker isolation appropriate for each runtime; browser must prove enforceability of these budgets, not inherit native assumptions. Where engine-level fuel is unavailable, jointly derive compiler/verifier-checked bounded control/instrumentation plus browser worker watchdog/termination and transactional no-partial-effect behavior (native Wasmi fuel is a secondary guard; browser JS WASM engines have no portable instruction-level fuel counter); fail closed if the browser runtime cannot enforce policy. Do not execute unreviewed content in preview, demo, debugger, cache or load path. Security and content/rights admission are separate from semantic moderation; exact bytes and approval identities match at compile and load.

Cache only derived local host content as optimization after policy decision and measurement; on source/profile/compiler/policy/approval mismatch, discard/recompile; never bypass load-time admission. Artifact keys must include compiler identity/flags and all exact source/asset/profile/policy evidence. Offline install and updates are atomic; preserve old cartridge and saves for rollback, never silently migrate incompatible state, support local import/export without central marketplace or downloaded dependencies. Library cartridge kind, dependency graph, resolver, auto-download, runtime dynamic linking and shared mutable library state are excluded and rejected with explicit diagnostic. Host-owned profiles and internal source modules support reuse without distributed dependencies.

## 3. Requirements decomposition, ownership and impact protocol

Recover the existing `HAM-*` identifiers without renumbering. The hierarchy has strict primary ownership (one parent per node) and explicit cross-reference edges as needed; crosslinks do not create duplicate ownership. Navigation groups drivers beneath motivating outcomes while semantic direction remains driver deficit → motivator response. Constitution defines product scope, host/cartridge rights and safety invariants, ownership and release rules. Example ownership from recovered contracts (the following grouping is proposed and must be reconciled before any spec becomes normative):

| Recovered strategic concern | Existing primary feature/spec examples | 0.0.2 treatment |
|---|---|---|
| STRAT-01 portability and safe ecosystem | FEAT-01, FEAT-06, FEAT-07; SPEC-INT-001,002,014–020 | Direct-host proof, source-only standard WASM replaces prior custom HBC/bytecode candidate only by approved ADR; independent admission. |
| STRAT-02 flexibility/offline/accessibility | FEAT-02,03,04,05,12; SPEC-INT-003–013,033,034 | Complete reference modes, live settings, controls, sound, original games; exact multiplayer scope pending. |
| STRAT-03 rebuild/recovery | FEAT-08,09; SPEC-INT-021–027 | Unified tool, LSP/DAP, offline artifacts, Chronicle/version history. |
| STRAT-04 engineering | FEAT-10; SPEC-INT-028–030 | Recursive owned suites, clean-room reconstruction, independent audit; missing driver 08 child ownership corrected by new explicitly traced node(s). |
| STRAT-05 integrity/distribution | FEAT-11; SPEC-INT-031–032 | License/content and platform admission evidence; actual hardware/browser target qualification. |
| STRAT-06 stewardship | MOTI-09, DRIV-09 | Repair missing ownership subtree; preserve attribution, corresponding source and release policy without inventing approval. |

```mermaid
flowchart TD
  A[Constitution and charter] --> S[Strategy owner board]
  S --> M[Motivator owner board]
  M --> D[Driver owner board]
  D --> F[Feature owner board]
  F --> Q[Specification owner board]
  Q --> U[Owned singleton or multi-test suite]
  U --> E[Exact execution evidence]
  E --> R[Independent verification and product validation]
  R --> I[Parent composition and regression suite]
  I -. risk feedback .-> S
  F -. typed cross dependency .-> X[Other owned feature]
```

Architecture allocates responsibility/contract boundaries and its own integration suites, not necessarily one crate per requirement. Every graph node (including architecture, process, product, or a suite with one test) owns its own acceptance suite and a reconciliation manifest of child and cross-dependency evidence. Separate verification (does implementation meet the specified contract?) from validation (does the product fulfill its intended player/maintainer goal?). Trace reverse edges for change propagation. Use full Hanaden extended UUID prefix for independently dated Chronicle and historical decisions; suffix-only descriptive artifacts where prescribed. Fixed conventional repo filenames (e.g. `README.md`, `AGENTS.md`, `LICENSE`, `NOTICE.md`, Constitution, tool manifests) retain their exact standard names. Existing evidence filenames stay immutable. Use `specs/` owned source nodes and **generated** integrated `engineering.md` as a navigable human view, decision record and trace export; do not duplicate editable normative statements. Confirm final paths and SPECTRA grammar/version.

### 3.1 Mandatory ripple / impact calculation

For every proposed change at every level:

1. Record exact baseline and proposed contract diff, identity/hash, reason, owner, authorization and classification (documentation-only, behavior, data/schema/ABI, dependency/license, security, infrastructure, test oracle). If a document-only change alters a requirement or acceptance oracle it is not merely editorial.
2. Traverse **downward** through affected owned descendants, architecture allocations, implementation and verifying tests. Traverse explicit `requires`, `implements`, `verifies`, `impacts` edges for affected contracts; informational references do not invalidate automatically. Document unaffected nodes with rationale.
3. Traverse **upward** through reverse dependencies, parents, integration/release claims and affected version-history status. Mark stale evidence unqualified; reopen parent Kanban nodes, including cross-subtree owners impacted. Iterate down/up until impact closure reaches a fixed point. Detect and break execution prerequisite cycles; ownership stays acyclic; cross-graph references may be cyclic only if nonblocking and documented.
4. Reconcile changes at owner rendezvous; obtain human approval for scope, policy, security/API/ABI or incompatible semantic changes. Specify exact child work, dependencies and minimal safe scope before Ready. Invalidate acceptance if build/source/profile/compiler/ABI/policy/fixture/target identity or oracle changes; reuse evidence only if independent reviewer confirms identity and applicable scope.
5. Each child micro-loop implements only its authorized candidate, runs positive/negative/edge and regression tests, returns exact reconstruction instruction and evidence. Independent reviewer verifies; designated parent reconstructs on exact base, then parent executes its own composition/acceptance suite. Roll-up ancestors and cross-dependencies after actual admitted integration.
6. Repeat closure if new impacts are discovered; no silent specification drift. A parent remains unqualified with failed/missing/blocked/NOT RUN required evidence. Cancellation or aborted attempts are retained as such. Deduplicate repeated references by **full execution identity**, not test ID alone; different attempts, platforms or fixtures are distinct.

```mermaid
flowchart LR
  C[Change proposal plus exact baseline] --> D[Downward affected contract and test closure]
  C --> U[Upward reverse dependency and parent closure]
  D --> F[Fixed point and affected set]
  U --> F
  F --> P[Replan affected Kanban nodes]
  P --> T[Microtests plus independent review]
  T --> I[Clean reconstruction and parent composition]
  I --> R[Bottom up roll-up and requalification]
  I -->|New impact| F
```

## 4. Recursive Kanban, agent isolation and evidence

### 4.1 Pull contract and operational invariants

One board per owned node, expandable recursively to any justified depth within authorized budgets and resource limits. Same template at root, team, subgroup, and leaf: no batching unrelated change requests. Every work item has one goal and owner, parent ID, canonical requirement IDs, exact input ref/commit/content hashes, prerequisite IDs, authorized file/path scope, explicit non-goals, API/acceptance oracle, success and negative/edge cases, required exact evidence, budget/time/resource/circuit breaker, expected output/reconstruction instructions, independent reviewer/validator, rendezvous/roll-up destination. Use stable IDs and append-only operation events; retry keeps operation ID, new attempt ID; unknown usage/terminal remains unknown. Actual inputs/output, test identity, source/build/target/compiler/fixture/policy digests and limitations retained. A result cannot be admitted merely because an agent states it passed.

```mermaid
stateDiagram-v2
  [*] --> Backlog
  Backlog --> Ready: Dependencies accepted and scope authorized
  Ready --> Claimed: Pull under WIP limit
  Claimed --> InProgress
  InProgress --> ChildComplete: Candidate and evidence returned
  ChildComplete --> IndependentReview
  IndependentReview --> Reconstruction: Verified within scope
  IndependentReview --> Rework: Finding or missing evidence
  Reconstruction --> ParentRegression: Exact candidate reconstructed
  Reconstruction --> Rework: Reproduction mismatch
  ParentRegression --> Accepted: Own and dependency suites qualified
  ParentRegression --> Rework: Failure
  Rework --> Ready: Authorized revision
  InProgress --> Blocked: Unmet prerequisite or circuit breaker
  Blocked --> Ready: Explicitly resolved
  InProgress --> Cancelled: Observed cancellation
  Accepted --> Backlog: Approved impact invalidation
```

Practical orchestration capacity: **one coordinating parent + up to three simultaneous specialist slots**. Roles queue dynamically; not all roles are active at once. Typical fan-out two builders/researchers plus one independent reviewer, or three mutually independent specialists then review in the next available slot. The parent coordinates scope, dependency readiness, handoff/decision gates, not technical implementation or its own independent verification. Where fan-out finds dependencies, it queues downstream nodes instead of running prematurely. Independent auditor is not the producing worker and reports directly to the coordinator/HITL. Parent-level integration role alone owns authorized staging/commits. Subteams can act as parents following the same contract, without exceeding fixed environment capacity; future external harness may permit more slots only when authorized.

### 4.2 Asynchronous fork, rendezvous and bwrap

```mermaid
sequenceDiagram
  participant H as Human gate
  participant P as Parent orchestrator
  participant A as Child scope A
  participant B as Child scope B
  participant V as Independent auditor
  participant I as Parent integration role
  H->>P: Authorize bounded plan and exact base
  par Independent ready work
    P->>A: Fork immutable input plus scoped writable sandbox
    A-->>P: Result reconstruction instructions and evidence
  and Independent ready work
    P->>B: Fork immutable input plus scoped writable sandbox
    B-->>P: Result reconstruction instructions and evidence
  end
  P->>V: Rendezvous exact expected receipts and audit scope
  V-->>P: Findings with independent evidence or block
  P->>I: Admit verified candidate reconstruction only
  I-->>P: Parent composition suite and exact integration receipt
  P-->>H: Roll-up with failures unknowns and decision need
```

Use a read-only exact-base worktree/input tree and separate child writable directory. Real Bubblewrap command isolation must enforce read-only base, explicit allowed writable output/temp mounts, unshared relevant namespaces, no parent repository or `.git` control, no credentials or inherited secrets, no network by default, bounded timeout/CPU/memory/file and process limits; allow dependency retrieval only via approved isolated preparation workflow. Parent/child roles and tool capability boundaries are distinct from OS containment: agent spawn alone is **not** proof of a jail. Qualify positive access and negative escape/forbidden-network/write/credential/process tests on harmless fixtures before any write-capable specialist work; fail closed when containment is not demonstrable. Per-subswarm repeat scoped isolation with no broadened permission. Inputs from prior production/archives untrusted; static inspection and hashing only until approved safe execution environment; no untrusted hooks/scripts.

Children return reconstruction instructions (and artifact/patch for comparison) from one exact base. Designated integration role reconstructs on clean independent base; an auditor checks independent SHA-256 plus approved second strong digest (e.g., SHA-512 or BLAKE3-256 subject to qualification) and direct byte comparison. Checksums of a target artifact cannot substitute independent build reproduction; digest identities and methods recorded. Native vs browser build outputs are compared per target; cross-target equivalence is canonical logical state and effect replay, never binary equality. Parent performs own integration suite, publishes nothing and stops on contradiction, missing audit, scope violation or unexplained mismatch.

## 5. Dependency DAG and sequenced W00–W17 waves

All work-item IDs below are proposed planning nodes. `|` means independent fan-out **only** when all predecessors are Accepted. A same-wave dependency forms ordered subwaves; a rendezvous waits for all listed required receipts and independent qualification, not merely an agent returning text. Every leaf has its own micro-suite; every wave audit verifies scope, contracts, evidence and roll-up. A gate with insufficient evidence remains Blocked. Review gates take precedence over available agent slots.

```mermaid
flowchart TD
  W00[W00 G0 plan approval] --> W01[W01 evidence fan-out and audit G1]
  W01 --> W02[W02 branch scope Chronicle cleanup G2]
  W02 --> W03[W03 charter trace and provisional discovery G3]
  W03 --> W04[W04 core infobus logging and source characterization]
  W04 --> W05[W05 native browser runners and direct game]
  W05 --> W06[W06 direct runtime parity G4]
  W06 --> W07[W07 2D controls and audio]
  W07 --> W08[W08 resize settings and negative suites]
  W08 --> W09[W09 2.5D true 3D and live transition probes]
  W09 --> W10[W10 full direct host cross target proof G5]
  W10 --> W11[W11 derive and freeze ABI G6]
  W11 --> W12[W12 HGL package and security formal contracts G7]
  W12 --> W13[W13 compiler verifier cartridge admission]
  W13 --> W14[W14 first original HGL cartridge G8]
  W14 --> W15[W15 Rust CLI and LSP DAP VS Code tooling]
  W14 --> W16[W16 original game portfolio per cartridge]
  W15 --> W17[W17 complete evidence docs site candidate G9]
  W16 --> W17
```

### W00–W03 — review, evidence, scoped foundation

| Node / predecessor | Pull owner / deliverable | Required acceptance (independent reviewer checks actual evidence) |
|---|---|---|
| `REC-000` / none | HITL: review this plan, verify scope, authority and explicit hold. | Decision record with allowed operations, branch target unresolved until verified, no mutations before applicable authorization. G0. |
| `101`, `102`, `103` / 000 | Fan-out: Git custodian resolves repository/branch/ref and read-only backup; production forensic specialist reads/downloads identified 0.0.1 artifact only and hashes/source inventory; Chronicle specialist verifies captured evidence, source provenance, scope/privacy and gaps. | Verified ref not guessed; original source/rights located or blocked; production URL/version supported or unknown; artifact manifests and SHA-256; original transcript limitations and security controls documented. |
| `104` / 101,102,103 | Independent evidence auditor (fresh read-only sources), rendezvous. | Exact cross-source evidence and scope report, isolated restore tests, no assertions unsupported. G1 human resolves missing source/rights and approves base. |
| `201` / 104 and G1 | Repository control role only: create approved branch from independently verified develop tip; establish immutable base. | Actual branch base exactly equals approved commit; main/develop, production and source archive untouched; no unsolicited remote push. |
| `202` / 104 and G1 | Scope specialist: classify every suspicious artifact Keep / Rehome-private / Quarantine / Proposed removal; note unrelated job documents without duplicating private content. | Reviewed path/digest/why/impact inventory and redaction plan; preservation of immutable originals; no deletion yet. |
| `203` / 201,104 | Chronicle/version history specialist: new session-local full Hanaden UUID `...-ArcadeMachineRecovery.ai-hitl.collab-0.0.1/`, matching JSONL/schema names, exact available content, source and observation times, event/attempt/authorization records, `STATE.md` OPEN; version and forensics draft. | Portable replay validates complete local schema dependencies, bytes and chain; absent prior messages/times stay unknown, explicit session close only. Verified 0.0.1 link/status separate from candidate 0.0.2. |
| `204` / 201,202,203 | Independent repository/provenance/privacy auditor. | Exact base, no history rewrite, owner understands cleanup manifest and approval needed. HITL approves removal list. |
| `205`, then `206` / 204 + cleanup approval; 206 after 205 | Repository controller executes only authorized forward cleanup; different independent reviewer validates. | Scope diff exactly approved, preserve original privately, no unrelated changes/history rewrite, test links intact. G2 scoped baseline. |
| `301`, `302` / 206 | Product owner charter/constitution and scope requirements ownership; test/trace specialist restores prior IDs, gap map, suite schema/oracles including architecture compositions. | Actual structured one-owner hierarchy, missing 08/09 drivers addressed with proposed traceable work; requirements-to-test trace and NOT RUN preserved. |
| `303` / 301,302 | Architecture discovery specialist: provisional API-first library boundaries, target/measurement/admission candidates and risks; no ABI or HGL freeze. | Internal contracts usable for experiments, versioned ADRs list limitations, acceptance of provisional scope only. |
| `304` / 301,302,303 | Independent scope/architecture/test audit. | Ownership, interface risks, licensing candidates and test design reviewed; human G3 discovery plan approved. |

### W04–W10 — direct-host runtime discovery and complete game qualification

| Node / predecessor | Pull owner / deliverable | Required acceptance |
|---|---|---|
| `401`, `402`, `403` / 304 + G3 | Kernel/infobus specialist: Rust shared primitives and deterministic tick/state; logging specialist: common native/browser event/log adapters; source specialist: recovered original behavior fixtures and direct-host port map, benchmarks/measurement plan. | Pure deterministic state, bounded queues and typed authorized messages; structured native/browser logs same semantics/target annotation; exact source identity and objective fixture oracles. Bubblewrap positive/negative isolation tests qualify before writable execution. |
| `404` / 401,402,403 | Independent contract, security and tests reviewer. | Separate simulation from display/clock/audio, no sensitive logs, no unqualified tests, scope admission. |
| `411`, `412`, `413` / 404 | Fan-out native runner (standalone Rust and provisional native graphics/audio adapter), browser runner (same core built WASM, existing browser only), original asteroid-themed mechanics direct host API. | Actual native process and browser running review-only, no included browser, no game-specific host branching; static source evidence and tests of recovered own functionality. |
| `414` / 411,412,413 | Independent runtime boundary and code reviewer. | Native/browser target interfaces meet same provisional behavior; measured logs build/run evidence; no unauthorized source/registry changes. |
| `421` / 414 | Parent integration specialist: runnable direct-host game and both runners. | Clean reconstruction and actual launch/restart/action/error observations at least minimal reference flow. |
| `422`, `423` / 421 | Parity specialist replays normalized events; QA specialist checks launch, offline, faults/diagnostics and save/rollback smoke. | Same canonical state by target/tick for identical inputs; not binary equality across targets. Offline and invalid-path observed. |
| `424` / 421,422,423 | Independent runtime/measurement audit. | G4 direct-host initial proof, discovery only; actual target qualification limitations recorded. |
| `501`, `502`, `503` / 424 | Fan-out 2D gameplay and presentation; device control; original/authorized sound and playback. | Complete 2D reference mechanics and score/end/restart; all applicable normalized controls including keyboard IJKM/arrows, touch, joystick/gamepad/trackball and disconnect/focus; real audio output, mute/volume and autoplay recovery. |
| `504` / 501,502,503 | Independent gameplay and I/O audit. | Adequate evidence of real user interaction, actual sound witness requirement; no substitute log-only audibility claim. |
| `511`, `512`, `513` / 504 | Responsive layout specialist; live game-declared settings/state/save specialist; negative/resource specialist. | Max safe usable play area in required modes, resize preserve progress; dynamic bounded skill/audio/player/lives/settings transactions at tick, assisted score and offline save; denied invalid/unapproved values and bounded queue/fault rollback. |
| `514` / 511,512,513 | Independent UX/state and negative-path auditor. | Native/browser resize/settings behavior and invalid/cancel failures meet oracle; original data preserved. |
| `521`, `522`, `523` / 514 | Fan-out 2.5D view specialist; true 3D state/physics specialist; device/mode transition regression specialist. | 2D↔2.5D visual transition same game state; actual 3D movement/collision Z axis and explicit transition migration, valid live transitions preserve progress; invalid transitions reject/rollback. |
| `524` / 521,522,523 | Independent graphics/physics and state auditor. | Actual geometry and collision evidence; no cosmetic 3D mislabeled; check real native GPU adapter/backend and browser graphics capability/fallback. |
| `531` / 524 | Parent integration: full direct-host game on native and browser with all modes, controls, audio, resize, settings, progress and score. | Complete play sequence; successful live 2D↔2.5D↔3D transitions in supported state; all applicable bounded settings and no per-title conditionals in shared host library. |
| `532`, `533` / 531 | Parity/benchmark specialist: mode-by-mode replay, workload, adapter/renderer/worker/log evidence; independent mock-player validation specialist: real hardware/browser/viewport/sound/settings usability. | Logical equivalence, target performance measurements and faults, hardware acceleration actually selected; device findings and limitations; game validation distinct from internal verification. |
| `534` / 531,532,533 | Independent end-to-end direct runtime audit plus parent regression. | **G5:** completed direct-host reference in native and browser; all three graphics modes, controls, audio, resize and settings accepted. This is prerequisite to deriving formal ABI/HGL contracts. If any requirement unsupported, mark unqualified and hold unless human changes scope. |

### W11–W14 — runtime-derived ABI, HGL and self-contained cartridge

| Node / predecessor | Pull owner / deliverable | Required acceptance |
|---|---|---|
| `601` / 534 + G5 | Runtime discovery owner extracts real observed host call, event, state/effect, limits, resource and fault use; benchmark/profiling dossier. | Trace each proposed capability to actual runtime need/fixture or explicitly defer. No speculative instruction set; standard WASM. |
| `602` / 601 | Architecture/capability specialist proposes typed versioned cartridge ABI and host-only profiles with standard import boundary. | Explicit type/units/range/order/failure/fuel/effects/capability whitelist, canonical values and versions; target parity strategy, no ambient access. |
| `603` / 601,602 | Security/conformance specialist produces ABI threat model, fixtures and observable positive/negative acceptance. | Deny unsupported imports/features, ensure resource bounds native/browser and rollback; tests directly mapped to interface contracts. |
| `604` / 601,602,603 | Independent architecture/ABI and security reviewer. | G6 explicit owner approves **first** ABI freeze; supersede historic HBC/no-WASM candidate via ADR, not a retroactive claim. |
| `611`, `612` / 604 + G6 | Fan-out HGL grammar/type/AST/IR/semantics and source map contract; source-only tar.gz manifest, asset exactness, rights/install/cache/rollback/host-profile contract. | Bounded language with explicit version and diagnostic oracles, internal source module rules; no custom VM/ISA; source-only package, no arbitrary compiled/native payload. |
| `613` / 611,612 | Independent security test designer: standard WASM verifier policy, allowed features/imports/exports/resources, compile/load and cache exact identity negative oracles. | Browser and native safety enforcement demonstrable; independent validator not compiler-self-certification; no unapproved runtime library. |
| `614` / 611,612,613 | Independent formal spec/trace/security audit. | G7 explicit HGL and package specification approval; every formal requirement has tests and owner. |
| `621`, `622`, `623` / 614 + G7 | Fan-out compiler Rust HGL→standard WASM via approved encoder; independent WASM validator and standard runtime wrappers/capability budget; source-only cartridge archive admission/installer/offline rollback. | Deterministic target emissions, precise HGL negative diagnostics and exact source maps; independently reject invalid/malicious import/type/budget/feature; source archive safe and no exposure before admission, versioned approval. |
| `624` / 621,622,623 | Independent implementation/security audit and parent integration tests. | Actual cross-target sandbox/compile/load conformance; unsupported library/native/WASM publisher payload rejected; measured resource enforcement and no forbidden dependencies. |
| `631` / 624 | Original asteroid-themed game owner ports complete qualified direct-host reference into self-contained HGL source cartridge. | New game implementation through approved host ABI only; all modes and dynamic settings retained; no game-specific host modifications or hidden direct Rust callback. |
| `632`, `633` / 631 | Parity specialist compares cartridge vs direct-host reference on each target; reproducibility/security specialist independently compiles/installs, exact source/package hashes, negative inputs, rollback. | Canonical same declared gameplay or explicitly approved versioned semantic difference, controls/audio/mode/resize/settings outputs; target-specific deterministic rebuild/digest/byte compare, no binary parity assumption across targets; load-time policy checks every path. |
| `634` / 631,632,633 | Independent end-to-end cartridge auditor plus parent composition. | G8 HGL cartridge accepted as genuinely independent, source-only and playable on both qualified host targets. |

### W15–W17 — tooling, original portfolio and release review

| Node / predecessor | Pull owner / deliverable | Required acceptance |
|---|---|---|
| `701`, `702`, `703` / 634 + G8 | Tooling fan-out: unified native Rust CLI/run/extract package and complete manpage-style help; VS Code extension with same compiler LSP and actual-runtime DAP debugger; offline packaging/self-export and restore. | CLI no-options/help/invalid paths accurate; install local vsix and run/edit/diagnose/debug without bundled browser, source maps exact source; actual game runtime attach/step/inspect and sandbox restrictions; export+fresh offline restore independently verified. |
| `704` / 701,702,703 | Independent tooling/release engineer. | No alternate executable path bypassing approval, no unqualified tooling claimed; package manifests/target license graph verified. |
| `711..71n` / 634 + G8 | Separately owned original game cartridge teams (original maze chase/navigation, fixed-screen formations, radial-tube shooter, other approved unique titles; chess/multiplayer only under exact scope). | Per-title independent HGL source package, original/authorized assets and audio, replay, actual play, install/update/rollback; no copied game art/music/text/levels, no game-specific host code. Each new host capability has independent approved impact and at least two plausible consumers when practicable. |
| `719` / all approved portfolio items | Independent per-cartridge/gameplay audit and full parent portfolio regression. | Each claimed playable cartridge qualified, unknown/incomplete explicitly labeled. Stub future cartridges not listed as released. |
| `801`, `802` / 704,719 (or explicitly human-scoped deferred portfolio) | Site/docs and version-history specialist builds review-only site from canonical requirement/evidence register; release engineer reconstructs distribution independently, full architecture/strategy/test roll-ups. | Verified previous production 0.0.1 link and digest status, candidate 0.0.2 clearly distinct; generated diagrams and trace links; deterministic release artifacts per target, tests and dependency/license evidence, no deployment. |
| `803` / 801,802 | Independent final security, product, provenance, engineering and integration audit (separate mock user validation). | G9 complete release review: no unqualified critical requirement, documented limitations, no self-audit, no merge/tag/push/publish until HITL separately authorizes. |

Critical dependency chain: `000 → (101|102|103) → 104 → (201→203)|202 → 204 → 205 → 206 → (301|302) → 303 → 304 → (401|402|403) → 404 → (411|412|413) → 414 → 421 → (422|423) → 424 → (501|502|503) → 504 → (511|512|513) → 514 → (521|522|523) → 524 → 531 → (532|533) → 534/G5 → 601 → 602 → 603 → 604/G6 → (611|612) → 613 → 614/G7 → (621|622|623) → 624 → 631 → (632|633) → 634/G8 → [(701|702|703)→704] | [711..71n→719] → (801|802) → 803/G9`. All explicit human review gates apply. **No formal DSL spec or cartridge ABI freeze before G5; provisional discovery instrumentation and bench probes before it are allowed.**

## 6. Minimum test and evidence matrix (all proposed / NOT RUN)

Detailed leaf IDs may be minted in the requirements workflow. The cases below are plan acceptance seeds, not executed evidence or replacement canonical IDs. For each case specify exact fixture/input, action, expected output/state invariants, actual output/evidence, verification and product validation separately, target and version identity. Regress upward and across declared dependencies; every test group including singleton is a suite. Any required evidence missing blocks acceptance. Target >90% line and branch coverage, seek 100%; genuine branch/behavior coverage, static analysis and trend history; justify unreachable/unsupported lines explicitly and never invent execution or counts.

| Case / trace seed / wave | Positive oracle | Negative/edge oracle; evidence |
|---|---|---|
| `REC-T01` identity/recovery / STRAT-03,04 / W01–02 | Exact approved input commit and source/provenance manifest; independent replay of original Chronicle objects; immutable previous artifacts and scoped new branch. | Missing object/ref or wrong digest reported, not reconstructed by guess; attempted unauthorized branch or evidence edit rejected. Exact manifests, byte/digest comparison and isolated clone/restore evidence. |
| `REC-T02` architecture ownership/process / STRAT-04, FEAT-10 / W03+ | One owned primary node, every feature spec/test trace and architecture responsibility explicit; complete independent receipt and impact fixed point; parent regressions with leaf execution dedup. | Missing child, unresolved prerequisite, self-review or incorrect scope blocks; divergent independent reconstruction or failed parent composition invalidates acceptance. Machine-readable graph, test/evidence index and attempt records. |
| `REC-T03` deterministic kernel/infobus / FEAT-01 / W04–06 | Same exact seed/ticks/inputs and logical state under varied frame rates and scheduled message delivery; normalize semantic event streams across targets, not physical log timestamps; sorted stable event ordering; commit effects once. | Reordered invalid/late message, bounded queue overflow, failed command and worker cancellation produce precise allowed result without partial state. Run native/browser and record canonical hash per tick. |
| `REC-T04` target runner and GPU / FEAT-01,02,11 / W05+ | Actual native executable no browser dependency; native GPU reports tested hardware adapter/backend; existing-browser WASM launches local offline host, correct renderer capability. | Unsupported adapter, software fallback, insecure/unsupported browser graphics context are explicit, not marked hardware-qualified; no crash or silent substitution. Adapter IDs, driver/OS/browser versions and performance sample. |
| `REC-T05` source-based direct reference / FEAT-01,12 / W06–07 | From verified own original source: launch/move/action/collision/score/end/restart and save progression on both targets. | Missing or unverified source blocks provenance; fault preserves state; no arbitrary new game functionality presented as recovered. Actual gameplay observations and replay. |
| `REC-T06` graphics transitions / SPEC-INT-003,004,005 / W07–10 | At named logical tick, live 2D↔2.5D visual-only switch preserves canonical state; true 3D demonstrates independently varied third-axis movement/collision; valid transitions use declared state migration and retain progress. Palette independent. | Unsupported state migration/invalid view rolls back; screenshot alone not proof of true 3D. Geometry/state trace, actual renderer captures, exact transition/replay tests native/browser. |
| `REC-T07` controls / SPEC-INT-006,007 / W07–10 | Applicable keyboard IJKM/cursor, joystick/gamepad, trackball and touch actions map to identical normalized logical inputs, including authorized players. | Focus loss/disconnect clears stale input; invalid/unauthorized player mapping rejected. Device fixture + actual control observation; required matrix approved. |
| `REC-T08` audio and screen / SPEC-INT-006,008 / W07–10 | Original/authorized soundtrack and cues, volume/mute changes and playback on real hardware witnessed; max available safe area, landscape-priority responsive layout, resize/rotate during play no state drift. | Browser autoplay failure yields recovery action, unplug/unsupported audio explicit, tiny/unsafe viewport clear fallback, no hidden controls or clipped game. Actual audio witness + resize/device matrix, structured event corroboration; independent real-time callback test demonstrates no lock/block/alloc/log in the audio callback. |
| `REC-T09` live settings/save / SPEC-INT-009,010 / W08–10 | Each game-declared skill/audio/player/lives setting changes valid tick with recorded receipt under authorized policy; scores assisted when applicable, offline save/replay. | Invalid out-of-range/unauthorized request no state or score change; incompatible save/setting migrates explicitly or denies and preserves original. Canonical state before/after, actual UI and log. Confirm player scope. |
| `REC-T09a` catalog / SPEC-INT-011 | Known fixture IDs, dates, types, ratings and versions: filters and intersections return exact expected IDs; 0.10.0 sorts after 0.9.0 by SemVer. | Empty result and invalid filter handled; unknown ratings do not imply admission. Capture actual IDs and order. |
| `REC-T09b` idle demo/help / SPEC-INT-012 | At approved idle threshold T demo begins, input exits, score/save unchanged; offline contextual help matches game/controls/mode. | Below T no demo; unreviewed game cannot demo, missing help explicit, repeated interruptions preserve progress. |
| `REC-T10` native/browser structured logs / W04–10 | Identical logical operation/tick IDs and event families, target metadata; timestamps/correlation and error evidence retained; browser log export offline; precise actual available clock granularity. | Invalid schema, log sink blocked/overflow, unavailable precise clock recorded; no secrets, no game state coupling or duplicate evidence count. Parsed structured native/browser logs. |
| `REC-T11` ABI / FEAT-06 / W11+ | Approved actual runtime-derived typed imports, cost/effect/failure and profile/versions; same observable behavior across standard runtime targets. | Unknown import, ambient file/network/clock, wrong ABI, unsupported standard feature or invalid encoding rejected before game start; budget cannot exceed host/admin limits. Independent verifier vectors. |
| `REC-T12` HGL compile/repro / SPEC-INT-014,015 / W12–14 | Exact source/modules/compiler/profile/flags produce deterministic standard WASM module bytes/hash (identical across compiler targets given identical declared inputs); exact source statement/offset map keyed to that module hash; independent standard validator accepts valid code; per-target distribution binaries independently reproducible. | Malformed grammar/type/import, unsupported execution budget or corrupt source map diagnostic, no executable admission. Two independent builds, dual digest and byte-by-byte comparison; no custom VM or native cartridge. |
| `REC-T13` package/admission / SPEC-INT-016–020 / W12–14 | Source-only archive roundtrip exact inventory and rights, compile and independent load policy both accept matching identities; offline local install. | Publisher wasm/native/script, traversal/symlink/duplicate/archive bomb/missing or altered asset, unknown rating/license/approval/library type/unsupported ABI rejected. Exact original bytes and saves unchanged; no preview bypass. |
| `REC-T14` runtime isolation/faults / FEAT-06,07 / W13–14 | Standard native/browser WASM engine with only allowed typed host profiles, bounded instruction/time/memory/effects, deterministic state commit. | Infinite/excessive resource attempt, memory/table limits, unapproved capability and stale cache do not execute beyond policy; no partial state effects, watchdog/cancel diagnosis. Qualify both runtimes independently. |
| `REC-T15a` first cartridge vs direct host / SPEC-INT-001 / W14 G8 | Identical declared behavior across modes on same target and canonical native/browser replay state under same fixtures; admit first original source-only cartridge, with no requirement for a second cartridge at G8. | Attempt to bypass cartridge through direct-host per-title branch, altered package or disallowed dependency rejected; divergence blocks unless explicit approved spec change. |
| `REC-T15b` second distinct cartridge independence / SPEC-INT-033 / W16 after G8 | A second distinct original source-only cartridge loads alongside the first without changing cabinet/host code. Each passes own replay and install/update/rollback. | Per-title host branches or unauthorized host modifications fail; G8 does not depend on W16. |
| `REC-T16` tooling / SPEC-INT-021–027 / W15 | Unified Rust CLI full help and commands, offline extension install; LSP syntax/type/profile diagnostics, completion, hover, definition; DAP authorized attach, break/pause/resume, step and live variable inspect of actual same runtime via exact source statement/offset/PC mapping; separate assisted debug profile so no effects leak into normal score/save; accurate export/decompile docs. | Invalid flags/status errors, wrong protocol/ABI, invalid source span/offset or source map, stopped runtime or unauthorized attach/debug action diagnosed, no silent fallback. Native/browser runner actual debug evidence; no bundled browser. |
| `REC-T18` local same-device multiplayer / SPEC-INT-013 / W16, only if approved | Two authorized seats independently mapped, simultaneous input ordered deterministically, expected per-player state. | Invalid/disconnected seat denied or neutralized, no cross-seat leakage. If deferred, NOT IN RELEASE and no qualification claim. |
| `REC-T19` original local chess / SPEC-INT-034 / W16, only if approved | Known board/turn fixtures produce exact legal-action sets; non-LLM local opponent selects legal action within bounded search, checkmate/stalemate accurate. | Illegal/self-check/out-of-turn move rejected, budget exhaustion safe. If deferred, NOT IN RELEASE, no profile freeze from asteroid. |
| `REC-T17` portfolio/release / STRAT-02,03,05,06 / W16–17 | Each independent original game's all required interfaces verified, offline install/update/rollback independent, product site and version history generated from canonical source, final target dependency graph and artifact hashes. | Unknown ownership/license, missing production link or unknown version explicitly unresolved, wrong/partial update leaves original intact, missing audit/coverage blocks release claim. Human release decision mandatory. |

## 7. Artifact and version governance

Proposed conventional files: Constitution/charter, `README.md`, `AGENTS.md`, `LICENSE`, `NOTICE.md`, contribution/security/change/release policy as approved, version history (`CHANGELOG.md` and/or project version-history source chosen once), exact scope and trace/evidence register. Keep one SSOT for engineering requirements with physical ownership tree; generated index/site views cannot introduce new normative facts. Every change links requirement and decision IDs, exact worktree base, tests, audit and reconstruction. Follow current Hanaden UUID standard from verified source; suffix-only `ArcadeMachine.arch.0.0.2-draft-001.md` is the requested stable review document name, not frozen version or release tag.

Version history must separate immutable accepted releases, design drafts, recovery candidate snapshots, commit IDs, verified publication URLs, status and provenance. The historical 0.0.1 production version remains accessible as read-only if verified; if link/build/version cannot be substantiated, say so, do not substitute a speculative URL. 0.0.2 site output is review-only and contains actual qualified feature/test status; no fictional dashboards or marketing claims. Archive decisions and evidence in the current session's Chronicle with open/closed state, explicit closure and limitations. Retain independent restoration test and dual digest/byte comparison for deliverables as distinct from developer assertions.

**Release stop:** W17 produces a candidate plan implementation result and evidence for final HITL review. A successful test or independent audit is not permission to merge, tag, publish, upload a site, rewrite history, or modify previous production. Those actions require separate explicit authorization.

## 8. Approval interview (questions unresolved before their gates)

1. Confirm canonical remote repository, exact verified develop base and proposed branch `recovery/0.0.2`. If original game source cannot be recovered/verified, authorize a new original reference prototype or stop for further recovery?
2. Confirm actual 0.0.1 production URL/artifact/version if available and which private original Chronicle/forensic evidence may be included in public product documentation (default: scoped redacted view only).
3. Confirm AGPL-3.0-only owned host/official cartridge licensing versus strict noncopyleft third-party dependency constraint; specify approved SPDX set and treatment of build/runtime tools versus redistributed libraries. No silent historical license change.
4. Confirm platform/device/browser/GPU/audio matrix and objective performance ceilings, real hardware witness and priority. Native standalone/accelerated and browser standards/no bundled browser are currently proposed invariants.
5. Confirm exact player setting semantics (live player count/seat assignment/lives, local multiplayer now, LAN/online future), permitted game-declared setting ranges/score assistance, and valid 2D/2.5D/true3D transitions.
6. Confirm source-only cartridge compile-on-admission/load policy and optional derived local cache semantics. Approve no custom VM, no cartridge executable artifacts, host-owned profiles and deferring separately distributable library cartridges.
7. Confirm SPECTRA canonical structured contract representation versus Markdown owner documents and generated integrated view, schema/version and filename policy; use no duplicate normative source.
8. Confirm roadmap of initial original games after first HGL cartridge, VS Code/CLI debug requirements and exact release-review gates. Any broadening of accepted feature scope enters change-impact review.
9. Approve native trusted-engine interpretation only, or allow measured, qualified internal ephemeral CPU JIT? Neither permits native cartridge execution/distribution.

**End of proposed review document. All implementation, test and release statuses in this plan are NOT RUN / NOT AUTHORIZED unless independently established after the applicable human gate.**
