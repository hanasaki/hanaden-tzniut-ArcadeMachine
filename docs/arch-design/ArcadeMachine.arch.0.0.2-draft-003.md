# Hanaden Arcade Machine 0.0.2 — Recovery Plan and Architecture Review (Draft 003)

**Status:** ALPHA INITIATION — owner-approved AGENTS.md; first increment documentation checkpoint only. Integrated design subject to independent checkpoint audit; not qualified or released software.  
**Copyright:** Frederick Bloom © 2026. Third-party content retains applicable rights.
**Owner:** Frederick Bloom  
**Revision:** 003; based on immutable Draft 002 (SHA-256 78f9f21a859c63e4179099662e007127915fcd1509f367b5d459780cfee37ea7); preserves immutable Draft 001 (SHA-256 `d05aeb5e7a8f71e3c2b0df49a8dd859c7664b83a83a7f2c14b150273ae28df59`).
**Date:** 2026-12-30 (America/New_York client date; exact observation UTCs in Chronicle)  
**Work-item namespace:** `REC-` (planning identities, not replacements for existing `HAM-*` requirements).  
**Decision rule:** Frederick Bloom approved staged AGENTS.md (SHA-256 3e29d007d247082f8f29ad4f6e7cab53791e87178f706221d2cc5d28a6e30b42) and initiated alpha with documentation-only first increment. The trusted controller alone may perform authorized Git checkpoint actions after independent inventory/audit. This supersedes the earlier review HOLD only within expressly authorized scope. No feature/source code, test code/execution, tool installations, actual schedules, sites, production or release actions in this increment. Later execution needs bounded scopes and actual environment qualification. Product tests remain NOT RUN.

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

### 1.2 Decisions and unresolved review gates

| Decision | Proposed direction / review question |
|---|---|
| D-01 Repository | Controller verified develop and established authorized `recovery/0.0.2-alpha` from exact base; first two documentation commits recorded in section 10. Recheck exact tip before further checkpoint; no main/develop change. |
| D-02 Product scope | One self-contained native executable per qualified OS/CPU target, containing trusted compiled libraries, any justified verified standard WASM host cells, the self-extractable VSIX, exportable browser application and embedded source-only reference cartridges and documentation. Native execution requires no bundled browser or WebView; browser export runs in the existing browser offline after installation. |
| D-03 Cartridge | Self-contained HGL source, manifest, original/authorized nonexecutable assets, docs, rights and fixtures; compile on admission/load to standard WASM. No publisher binaries. Host-owned versioned capability profiles, no independently distributable library cartridges or runtime package manager in 0.0.2. Internal source modules within one cartridge are allowed, bounded and local. |
| D-04 Runtime discovery | Complete direct-host reference game in 2D, 2.5D and genuine 3D, live transitions, controls, audio, resize and settings in both runtimes before ABI or HGL specification freeze. |
| D-05 Licensing | Owner confirmed Q3: AGPL-3.0 arcade machine and official first-party assets; strict permissive/noncopyleft open-source third-party dependencies, separately inventory required installed OS APIs/drivers and resolved target licenses. No automatic relicensing; exact acceptable SPDX predicates and exceptions subject to independent license review. Gate all target-resolved direct/transitive, build-time and runtime dependencies and their artifacts; separate asset rights/provenance. Qualified licensing reviewer resolves ambiguous cases; no legal conclusions inferred from a README. |
| D-06 Data and settings | Bounded, game-declared dynamic skill, audio/volume, player and lives controls; valid tick-boundary transaction and event, invalid rollback. Support live game-declared player count and lives independently of seat/control assignments, valid combinations and authorized bounds. Local same-device capability is game-declared; network multiplayer explicitly deferred. Default host controls allow widest game-authorized range. |
| D-07 Cache | Authoritative cartridge is source-only. Compile at admission/load. Owner-approved bounded host-local deterministic cache keyed by exact source+profile+compiler+policy/approval identities, maximum bytes and expiry; never a cartridge member. Miss, stale, corrupt or invalidated result requires recompilation; no cache bypass of admission. Numeric cap/TTL are measurement and approval gates. |
| D-08 Targets | Actual hardware acceleration on qualified native Linux OS APIs/adapters mandatory; other native OS/browser/device matrix, audio witnesses and performance/resource ceilings remain to qualify. No bundled browser/WebView or unsupported target marketed as supported. |
| D-09 Documentation | Use Markdown for human decisions/charter/ownership trees and embedded Mermaid; SPECTRA only after the exact parser, validator, execution tooling and human-view semantic equivalence qualify independently on positive/negative/round-trip fixtures; otherwise retain normative Markdown, structured trace indexes and non-normative SPECTRA drafts. Exactly one normative owner for each fact; no duplicate hand-maintained Markdown vs SPECTRA contracts. Preserve Hanaden extended UUID conventions and fixed root file names. |
| D-11 Engine and library cells | Owner approved compiled first-party host-library artifacts WITH source/build provenance inside the single per-target executable, not separately distributed packs or game cartridges. Prefer trusted statically-linked optimized Rust; embed standard WASM cells only where portability, isolation or measured product need justifies a second output. All implementations have the same versioned logical contract. Approved internal ephemeral trusted-engine JIT, never native cartridge; no arbitrary dynamically loaded native SO in 0.0.2. Owner permits a future separately verified native library extension under a separately approved specification/ADR, signature and provenance, platform ABI, least-privilege process isolation/supervisor and independent admission; no unrestricted dlopen, no native executable game cartridges. Future origins/trust roots TBD. |
| D-12 Tool registry | Exact validated root mise.toml pins plus platform mise.lock/digests and pinned bootstrap. Proposed shared daily 01:30 America/New_York read-only discovery; central report, impacted project queue and notify owner for actionable changes only (Q4 approved). No unconditional/immediate upgrade, actual schedule or publication. Future automatic promotion approved only after FULL impact qualification plus documented audit, notification and rollback (Q6); incompatible/unknown exceptions require explicit approval. |
| D-10 Release authority | Approve phase gates separately or delegate bounded work after review; release remains human-authorized. No approval for publication is inferred from approval to plan. |

## 2. Provisional architecture for discovery (not final ABI)

### 2.1 Runtime domains and portability

Native and browser share original Rust library code for deterministic core, event model, mechanical rules, input semantics, game-declared settings, admission contracts and test vectors. They are **different target builds**, never expected to have identical binaries across targets; same exact logical inputs must produce equivalent canonical gameplay state and effects. Native is a standalone Rust executable using native window/input/audio and mandatory actual hardware acceleration on qualified Linux OS APIs/adapters, not an embedded browser. Software fallback does not qualify hardware. Browser uses the installed browser's standards-compliant WASM/graphics/audio facilities; no browser package shipped or required cloud service. Hardware capabilities and fallback paths are discovered and reported, not assumed.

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
| Native standard WASM execution | Wasmi interpreter reference candidate; trusted-host internal ephemeral Wasmtime JIT now permitted subject to measured need, qualification and license; no cartridge-distributed native code | Select based on actual semantics, fuel/time/memory bounds, startup, size, performance and license graph. [Wasmi](https://github.com/wasmi-labs/wasmi), [Wasmtime](https://github.com/bytecodealliance/wasmtime). |
| Browser WASM execution | Standard browser engine candidate; evaluate same Wasmi compiled to WASM only if necessary for enforceable parity | The browser implementation must enforce equivalent resource/capability behavior. Browser engine bounds alone do not guarantee DoS prevention. No bundled browser. |
| Graphics | Rust `wgpu` candidate (reported MIT/Apache-2.0; native Vulkan/Metal/D3D12/OpenGL and browser WebGPU/WebGL2 possibilities) | Qualify actual target support, adapter/backend selection, rendering and degradation explicitly. [wgpu](https://github.com/gfx-rs/wgpu/blob/trunk/README.md). |
| Native window/input | `winit` candidate (reported Apache-2.0) | Native window and input events; controller/touch/trackball coverage requires adapter qualification. [winit](https://github.com/rust-windowing/winit). |
| Native PCM audio | `CPAL` candidate (reported Apache-2.0) | Device enumeration/stream and error handling; browser audio adapter separately qualified. [CPAL](https://github.com/RustAudio/cpal). |
| Logging | Native Rust `tracing`/subscriber or approved equivalent, browser WASM bridge to structured local NDJSON and optional console | Same normalized logging envelope, severity, correlation/session/tick/operation/attempt IDs, UTC Z event time/source-time distinction; browser min available precision explicitly indicated, monotonic durations where possible. No secrets; logs cannot drive gameplay. Native/Browser logging adapters test round-trip and backpressure. |
| Editor integration | Rust command-line language tooling; Language Server Protocol (LSP) and Debug Adapter Protocol (DAP) standards | One language semantic implementation and real-runtime debugger; thin VS Code client packaged offline; source maps from exact source digest to exact derived module hash, statement span, byte offset and program counter; [LSP 3.17](https://microsoft.github.io/language-server-protocol/specifications/lsp/3.17/specification/), [DAP](https://microsoft.github.io/debug-adapter-protocol/), [VS Code debugger extension](https://code.visualstudio.com/api/extension-guides/debugger-extension). |
| Toolchain | `mise` pinned toolchain, Cargo workspaces, Rust stable; exact versions/`Cargo.lock` only after qualification | No made-up versions; deterministic builds on authorized target, Rust nightly only if justified. Build commands, dependency sources/checksums, profile/flags and target logged. |

All library choices are candidates: demonstrate no forbidden direct/transitive dependency at **each** target and feature set; record resolved SPDX expressions and license files/evidence; separate development/build proc-macro or tool binaries, linked runtime artifacts, JS glue, assets, data and distribution obligations. Reject unresolved/incompatible/forbidden dependencies or obtain explicit approved exceptions before release; do not infer legal compatibility from a package name. No mandatory cloud API, network dependency or unreviewed executable download at play time.

### 2.3 Live presentation and game settings

2D rendering is planar; 2.5D uses perspective/depth presentation over planar logical behavior and visual-only transitions preserve canonical simulation state. True 3D requires genuine movement and collision along declared third-axis geometry; transition may require an explicitly defined state migration. It is invalid to pass perspective alone as 3D. All six directed transitions (2D→2.5D, 2.5D→2D, 2D→3D, 3D→2D, 2.5D→3D, 3D→2.5D) must be live-switchable on the reference game through game-declared valid transitions. Each declares accepted combinations, ranges, exact permitted state mapping, tick boundary and validation; no silent reset or loss of score/progress. For each transition, prepare candidate state, validate, then atomically commit at a specified tick boundary. Invalid or unsupported transitions must retain the unchanged current mode/state with a user-facing diagnostic. Controls, difficulty/skill, lives, player/seat constraints, volume/audio and presentation options remain dynamically adjustable only within game-declared bounded policy and authorized player scope. Record effective change and valid tick, classify assisted scoring where appropriate; malformed/unauthorized values never mutate state. Audio/volume and visual palette controls do not alter deterministic game logic. Preserve current progress and settings across valid resize/orientation/window transitions; prioritize maximum usable gameplay area, mobile safe area, clear audio recovery and no clipped controls. Live player count changes are separate from lives, bounded by game-declared combinations and available local authorized seats; verify valid changes and negative capacity/conflict, rollback, replay and score classification. Network multiplayer deferred.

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

Cache only derived local host content as owner-approved bounded optimization; numeric maximum bytes, expiry and eviction defaults require measurement/review; on source/profile/compiler/policy/approval mismatch, discard/recompile; never bypass load-time admission. Artifact keys must include compiler identity/flags and all exact source/asset/profile/policy evidence. Offline install and updates are atomic; preserve old cartridge and saves for rollback, never silently migrate incompatible state, support local import/export without central marketplace or downloaded dependencies. Library cartridge kind, dependency graph, resolver, auto-download, runtime dynamic linking and shared mutable library state are excluded and rejected with explicit diagnostic. Host-owned profiles and internal source modules support reuse without distributed dependencies.

### 2.5 Host-owned reusable library cells — separate from source-only game cartridges

**Approved Q1, clarified release boundary:** first-party compiled host-library artifacts are bundled hierarchically inside the single per-target executable, with exact source/build provenance. Prefer the optimized trusted statically linked native Rust direct path. Where justified, embed independently verified standard-WASM cell outputs behind the same interface; mandatory dual output for every crate is not required. Native install/bootstrap verifies signed release and exact executable identity through trusted boundary; compiled-in cell descriptors and capability handshake identify actual version/build. Native direct path is trusted code and does not receive WASM instruction preemption: qualify deterministic behavior, bounded input and fault handling; never claim same sandbox. Browser uses installed standard browser engine and approved broker, verifies exact module bytes and import/export/policy before instantiate even for bundled first-party code. No bundled browser. Native WASM for games is distinct.

The embedded host-library registry and embedded source-only game catalog are separate trust domains within the same executable. There are no separately distributed first-party packs in 0.0.2. Host profiles compose exact verified cell capabilities; no library cartridge resolver or external auto-download. Every cell manifest declares cell ID, source/build/compiler/target/ABI, exact byte hash/signature/provenance, dependency edges and capability/import/export constraints. Registry/discovery is limited to the embedded immutable resource manifest and verified built-in artifacts; for the separately exported browser application it is limited to its exact authorized same-origin offline asset manifest. Use exact lock/DAG dependencies and trust roots. No external discovery roots or downloaded packs are active in 0.0.2. Independently verify corruption, path traversal, unknown roots, duplicate/version conflict/cycle, missing/incompatible ABI, revoke, capability escalation, resource or initialization failure. Stage entire validated candidate generation in dependency order; safe-tick atomic activation; reject or retain previous still-authorized generation, never bypass revocation. No partial activation; native static code changes need trusted host install/restart, not arbitrary dynamic SO. Future separately verified native library extensions **approved direction only** (Q2): separate format/loader ADR, code signature/source/build provenance, platform ABI and bounded isolated least-privilege process/supervisor; not the WASM sandbox, no unrestricted dlopen, no implementation in 0.0.2. External extension origins and trust/update policy TBD. Game cartridges never contain native or compiled WASM executable bytes.

```mermaid
flowchart TD
 C[Owned Rust crate and logical contract] --> N[Preferred native trusted static implementation]
 C --> W[Optional justified embedded standard WASM cell]
 N --> B[Trusted startup and descriptor handshake]
 W --> V[Independent digest and policy verifier]
 B --> R[Embedded signed registry and version pins]
 V --> R
 R --> D[Dependency DAG and capability resolution]
 D --> S[Stage entire candidate generation]
 S --> A[Atomic safe tick activation]
 S -->|Failure| K[Retain still authorized prior generation or fail closed]
 A --> P[Host owned profiles]
 P --> G[Logical game functions]
 H[Separate source only HGL game] --> I[Load time compiler and independent verifier]
 I --> G
```

Acceptance seeds: identical pure function and deterministic tick fixtures yield same canonical results/events for native direct and any qualified standard-WASM peers; no cross-target native-binary or physical timestamp equality assumption. Corrupt first-party embedded artifact/executable, forged signer, mismatched registry/hash, traversal, duplicate, missing/cyclic dependency, unsupported profile/ABI, extra imports/capability, resource/init failure, interrupted stage/commit, stale generation and revocation all fail closed with exact previous still-authorized graph or safe diagnostic. Compare before/after graph and state hashes. Qualify provisional loader before direct-host game uses library cells (not formal game ABI freeze).

### 2.6 Controls, game settings and durable native/browser data

One logical input bus normalizes keyboard press/release and mapping (arrows/WASD/IJKM), mouse absolute/relative, trackball relative, joystick/gamepad axes/buttons, multi-pointer touch/touchpad and resize/orientation transforms. Per device/player sensitivity, calibration, dead zones, curves, speed, invert, remap, left/right handed profiles; logical IDs, no raw identifiers/fingerprinting. Hotplug/unplug and focus loss release stale held keys/buttons and reset incomplete gestures. Qualify actual physical input/audio/GPU separate from simulated fixtures. Native Linux hardware acceleration mandatory with evidence of adapter/backend/driver, fallback explicitly nonqualified.

Effective settings: shipped default → machine/user → game → player/profile → device controls → staged session. Full native persistent configuration per machine and per game with authorized CLI/UI, widest game-authorized valid options (not forced extreme initial values) within hard safety/resource limits. Live skill/volume/mute/player count/lives and all six directed 2D/2.5D/true3D transitions follow game-declared permitted combinations at safe tick, exact migration preserving score/state, event/replay, assisted class where applicable; no silent reset. Distinguish player count from lives and local seat assignment. Invalid ranges/conflict/capacity/unsupported combinations reject without mutation or explicitly stage restart only where permitted. Volume/mute/resize/palette do not change sim state. Network multiplayer deferred; local same-device only if game declares/approved scope.

Native Linux XDG directories (candidate slug `hanaden-tzniut-arcade-machine`):
- XDG_CONFIG_HOME: machine/user and per-game/player/device configuration, profiles and policy.
- XDG_DATA_HOME: durable approved source cartridges, saves, scores and export/import data.
- XDG_STATE_HOME: durable logs/history/evidence indexes.
- XDG_CACHE_HOME: **regenerable** derived WASM, bounded maximum bytes and expiry; no authoritative saves.
- XDG_RUNTIME_DIR: transient process-local locks/sockets, never durable. Standard XDG fallback, platform-native Windows/macOS equivalents only for approved targets.

Browser origin-scoped IndexedDB transactions for settings/saves and durable game data; **no cookies or authoritative localStorage**. OPFS/Cache only optional derived blobs. Quota/eviction/private-mode/persistence denial observable, explicit user export/import and recovery; no durability promise unavailable from browser.

```mermaid
sequenceDiagram
 participant U as Authorized user
 participant M as Settings transaction owner
 participant G as Simulation tick owner
 participant P as Persistence adapter
 U->>M: Change plus expected revision
 M->>M: Resolve layers authorization bounds capacity
 M->>G: Stage at safe tick boundary
 G-->>M: Validated candidate or reject
 M->>P: Durable compare and swap revision
 P-->>M: Commit acknowledgement or failure
 M->>G: Effective commit or rollback
 M-->>U: Result revision and diagnostic
```

Candidate crash-safe transaction protocol: stage without externally visible partial state, validate safe tick and durable revision CAS (native lock, temp write + fsync/atomic rename; browser IndexedDB transaction), acknowledge durable revision before effective commit, recover/rollback last safe consistent state on fault; exact state machine and fault-injection qualification prior to use. Test stale/concurrent revisions, invalid mapping, corrupted persistence/migration/restore, crash at each phase, unwritable native storage, browser quota/persist denial, focus/unplug, left/right remap, sensitivity calibration and resize transform, live skill/player/lives/mute/volume and invalid capacity/combination with replay/assisted score. [XDG standard](https://specifications.freedesktop.org/basedir/0.6/), [Browser persist](https://developer.mozilla.org/en-US/docs/Web/API/StorageManager/persist), [Storage quotas and eviction](https://developer.mozilla.org/en-US/docs/Web/API/Storage_API/Storage_quotas_and_eviction_criteria). Source references supplied by platform specialist; target qualification pending.

### 2.7 Cabinet visual concept: gameplay first (not implemented)

Game view dominates screen; compact score, lives, player ID and explicitly invoked settings affordance only, safe viewport anchors, no persistent settings sidebar. Settings opens by deliberate input (keyboard, gamepad, touch, menu); accessible focus, close/cancel and valid apply acknowledgement; no implicit pause or reset outside game-declared policy. Options are maximally permissive within game and host bounds. Support safe live 2D flat XY, projected XY 2.5D and genuine movement in declared three axes, not merely extruded artwork. Keep gameplay unobscured, controls discoverable, optional HUD reduction where safe, screen-reader/keyboard operation and orientation/resize safe. Asset concepts are original and illustrative, not screenshots or runtime evidence.

![Original arcade gameplay concepts in three render modes](assets/ArcadeMachine.mockup.gameplay.0.0.2-draft-003.png)

**Figure UI-01:** 1774 x 887 RGB PNG; SHA-256 1c0a45f3c7467f2a8f071dc11acd68a6faaec387410a91a5fc524de2740f69f9. Three distinct asteroid-reference views with compact HUD and no settings panel. Artist-generated concept, not original production footage.

![On-demand settings modal over original arcade gameplay](assets/ArcadeMachine.mockup.settings.0.0.2-draft-003.png)

**Figure UI-02:** 1672 x 941 RGB PNG; SHA-256 4363328376b64f6723b57501e65bd9301069743ddbe408e3875f7d3f4392943f. On-demand settings overlay, close/cancel, controls/graphics/audio/game; shown values illustrative, not normative. Both original conceptual assets copyright Frederick Bloom (2026); exact unaltered images and captions in PDF. Draft002 visual preserved in original immutable document; replaced here by approved gameplay-first visual direction. REC-T23 qualifies actual behavior.

### 2.8 Definitive distribution boundary and developer adoption — scope correction

**Latest owner clarification and independent specialist appraisal supersede any former suggestion of separately distributed first-party library packs or dual-build requirements for every library.** One independently qualified native executable per supported OS/CPU target contains a recursive tree of compiled host libraries, a verifiable embedded resource manifest and registry, the self-extractable VS Code VSIX, exportable browser application, original source-only game cartridge packages and developer/reference documentation. Trusted statically linked Rust is the preferred native fast path. Standard WASM host cells may also be embedded when measured need justifies them. The user-approved future separately verified native extensions remain a deferred ADR, not an alpha feature. No arbitrary native module loading, external host pack manager, external library marketplace, bundled browser, or native machine code in game cartridges. An internal trusted WASM JIT may generate ephemeral CPU instructions during execution within the qualified boundary.

```mermaid
flowchart TD
 E[Single native executable per qualified target] --> R[Trusted runtime and CLI]
 E --> L[Hierarchical bundled libraries]
 E --> V[Embedded verified resource manifest]
 E --> I[Self extractable VSIX]
 E --> W[Exportable browser application]
 E --> C[Official source only reference cartridges]
 L --> N[Preferred linked native Rust]
 L --> B[Optional justified standard WASM cells]
 C --> D[Developer reference source docs and fixtures]
 I --> X[Extract install and debug with same runtime]
 W --> J[Existing browser no bundled engine]
```

The independent review identified scope creep in separately distributed first-party packs and universal dual-target builds. Native embedded Rust is preferred for OS/hardware access and footprint; qualified embedded WASM is an alternative for portability/isolation with additional verification and crossing costs. External packs/native plugins enlarge supply-chain, discovery, dependency, rollback, platform ABI and isolation requirements; defer all external extension implementation. The cross-project daily tool registry is a separate shared Hanaden engineering service, not arcade runtime functionality and not a prerequisite to implement/publish that external service for this alpha. The arcade project has pinned-tool and registry-consumer contracts only. User asked for actionable change/project/owner notifications, full change log, impact and rollback; retain in shared service proposal.

**Adoption and growth requirement delta (provisional identities; preserve existing HAM IDs):** Strategy: empower a durable developer ecosystem and lower onboarding friction (extend STRAT-01/03/06); motivator: developers learn and modify valid reference games quickly; driver: fragmented SDK installation, opaque game format and absent examples impede adoption; feature: single executable embeds deployable editable reference games, IDE tooling and browser export; specs: exact inventory/verification, safe self-extraction, bundled VSIX installation, cartridge README/source/license/specs/tests/replays, offline modify/compile/play/debug through unchanged host. Trace to FEAT-06/08/09/12 and SPEC-INT-021–027/033, W14–17, G8/G9. Acceptance: independent developer receives a fresh target binary, lists embedded identities, extracts the reference into clean writable location without altering original bytes, installs embedded VSIX, opens and edits an authorized copy, runs diagnostics/debug, independently compiles and plays it offline on the unmodified host, and verifies expected replay. Record time-to-first-run/first-change and blockers; exact target count/threshold remains unresolved, not fabricated. Negative: tampered payload, missing/incorrect license, wrong target/editor, escape/overwrite, partial extraction, unapproved dependency, debugger or toolchain mismatch; fail safely with diagnostic and no unauthorized write. These are proposed tests, NOT RUN.

Scope/impact appraisal: D-02/D-03/D-11, host loader and manifest, REC-401a/b, REC-T20/T13/T16/T17, release/SBOM, G4–9, STRAT-01/03/06, lateral docs/site, CLI, version history and sample portfolio all affected. Every modified node produces impact closure, requalification and parent composition regression. No product implementation or testing authorized.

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

### 4.3 Owner-approved AGENTS.md (committed in initial governance checkpoint)

Owner approved the exact standalone AGENTS.md; initial governance checkpoint committed by controller. This summary is not a duplicate editable source. Reference approved project Constitution, canonical strategy/motivator/driver/feature/specification tree, standard template and machine hook version; never duplicate editable requirements. Every scoped descendant receives the same invariant contract recursively. **New HITL question invariant:** whenever any agent asks Frederick Bloom for a choice, it MUST present alternatives, benefits/costs/risks, justified direct + transitive downward/upward/lateral blast through requirements/specs/code/tests/site/docs/release, confidence/unknowns, recommendation and reason; log decision and resultant affected scope, replan/audit. Applies at all tiers and every interview; never ask an unexplained question.

**Mission and authority.** Hanaden Arcade Machine is native Rust and existing-browser host of original source-only HGL game cartridges, host-owned verified cells and native/browser parity. Frederick Bloom © 2026. Approved Constitution and canonical IDs define goals; authorized source/ref, scope and release gate define permitted work. First increment documentation checkpoint only; controller alone handles authorized checkpoint after audit. No worker Git or feature/code/test/schedule/site/deployment action.

**Roles.** Root coordinator receives HITL direction, prioritizes/decomposes/farms work, schedules dependency-ready tasks and rendezvous, requests separate audit and rolls up evidence; does not perform delegated drafting, technical implementation, tests or its own independent verification. Specialist owns one boundary and acts as architect-coder/tester (not ivory tower); may recursively create bounded child scopes and remains accountable for interface, evidence and composition. Different independent audit/verification specialist evaluates candidate, negative evidence and reproduction; validation specialist tests product goal. Designated parent-level integration/repository controller alone reproduces exact verified input and stages/commits authorized changes after audit; child no parent Git control. HITL approves scope/architecture/security/license and release. Do not combine producer and independent reviewer for own artifact, or invent success, test counts, coverage or receipts.

**Procedure.** Small pull items, one goal/one parent, exact base and scoped writable environment. API-first, contract/mocks/tests and test oracles before code; actual micro TDD and early continuous microintegration/microdelivery candidates. Every strategy, motivator, driver, feature, specification, architecture boundary and suite owns own positive/negative/edge tests even singleton, with actual independent verification/validation, child and dependency evidence. Downward and upward/reverse impact fixed point mandatory, invalidate stale evidence. Fan out only independent Ready nodes; await required exact receipts/independent audit at asynchronous rendezvous, stop at unmet prerequisite, security or budget circuit breaker. Qualified bwrap isolation, RO scoped base and separate writable workspace, no parent .git, credentials, arbitrary network or unauthorized paths; each subswarm repeats least authority. Return reconstruction instructions and compare independently rebuilt exact artifact bytes and two strong digests; parent own composition/regression, only controller commits. Never change main/develop/production, rewrite history or publish without approval. Emit typed events/attempts and append individual Chronicle JSONL/CAS only when authorized. Use pinned `mise` hook conventions below. Stop and report unknowns/contradictions.

### 4.4 Standard tier template and reusable farm-out directive

**One template applies at every tier**, including root, nested team, strategy, motivator, driver, feature, specification, architecture boundary, suite/test and leaf task. One owned artifact per node; generated integrated views are not alternate writable sources.

| MUST field | Purpose |
|---|---|
| Identity and parent | Canonical ID/version/class/tier/owner, one primary parent, authorization and operation/attempt ID. Exact output identity. |
| Scope and inputs | One observable goal, exact source/ref/hash and SSOT links, allowed paths/API/schema/policy and fixtures. |
| Prerequisites and exclusions | Accepted prerequisite receipt IDs, non-goals, protected artifacts, RO/RW scopes, unknowns/blocking conditions. |
| Output | One scoped artifact/candidate, reconstruction steps, source/trace changes, actual outcomes and exact artifact/evidence digests; no fabricated results. |
| Own suite | Positive, negative and edge oracle with input/action/expected output/state; actual result separate; named independent verification and validation roles. |
| Impact | Downward ownership/implementation/tests and reverse/upward dependency/parent fixed point; affected+unaffected rationale, evidence invalidation and replanning. |
| HITL question appraisal (mandatory at every tier) | Alternatives, advantages/cost/risks, exact affected requirement/implementation/test/evidence/docs/release IDs direct and transitive down/up/lateral, confidence/unknowns, recommended option and rationale; decision record + new impact/replan. |
| Resource and circuit breaker | Time/compute/token/tool/network/path limits and explicit stop conditions (unmet prerequisite, security, mismatch, resource budget). |
| Rendezvous and roll-up | Required child attempt/artifact/audit receipts, independent reviewer, clean reconstruction and own parent composition/regression, status and next authorization. |

**Reusable delegated prompt (instantiate; not an actual dispatch):**
> You own [tier/ID] for [parent ID/authorization]. Consume only [exact approved source/ref/hash and SSOT nodes], approved [tools/paths]. One goal: [observable outcome]. Wait for accepted prerequisites [receipt IDs]. MUST honor scope and exclusions [list], positive/negative/edge oracles [fixtures and expected results], resource/circuit-breaker [limits/events]. Recursively farm out only needed independent scopes through this template and appropriately bounded roles; do not solve unrelated work. Every HITL question MUST present options with justified benefits/cost/risks, direct and transitive down/up/lateral blast to requirements/specs/implementation/tests/docs/release, confidence/unknowns and a recommended choice with rationale; capture decision and rerun impact. Return [one artifact/patch/review, reconstruction steps, exact digest/trace/test/evidence IDs, actual outcomes and unknowns]. Rendezvous at [required attempts and artifacts]; a different independent specialist verifies, a separate validator judges intended outcome. Stop for blocked/unqualified evidence. No commit/release outside authority.

Tier focus (same fields in every case): strategy defines and tests composed observable product outcome; motivator defines and tests measurable response/threshold; driver identifies deficit/risk and falsifies mitigation; feature owns capability/interfaces and behavioral tests; specification owns atomic contract with precise I/O; architecture owns component/composition/ABI tests; suite owns exact leaf executions and own regression oracle; leaf delivers one result. Parent reruns own composition, never substitutes child green counts.

### 4.5 Worked miniature example — original hypothetical cabinet setting microproject

Illustrative **NOT RUN**, not new HAM product requirements or actual tasks. A tiny original asteroid-reference fixture permits live mute without changing score; synthetic process fixture, not another title. This deliberately tiny example uses one owner/child artifact per step; each has own suite. Fixture: initial score=7, volume=50%, mute=false, revision r1, tick=max valid fixture boundary. Authorized player requests mute=true; outsider, stale revision or invalid value is negative. Every node inherits 4.4 template: exact fixture/base hash would be pinned at authorization, only setting artifact scope, excludes changes to mechanics/network, budget one microtask with fail-closed scope/oracle mismatch, result artifact + reconstruction/actual evidence, rendezvous on next child and independent audit. No real hashes/results asserted.

| ID/tier, parent | Single owned artifact and output | Own positive oracle | Own negative oracle |
|---|---|---|---|
| EX-S01 strategy, root | `LanternPlayContinuity.strat-0.0.1.md`: uninterrupted original local play | Player changes audio preference while continuing play, score still 7. | Preference change resets play or score: strategy unqualified even if children claim pass. |
| EX-M01 motivator, S01 | `SilentPreference.moti-0.0.1.md`: mute without gameplay impact | One mute transition, audio silent, normalized game state unchanged. | Score/state change or audible gameplay cue while mute: response rejected. |
| EX-D01 driver, M01 | `AudioStateCoupling.driv-0.0.1.md`: mitigate UI/state coupling | Invalid request and denied user cannot perturb state. | Driver fails if unauthorized or stale request changes state/revision. |
| EX-F01 feature, D01 | `LiveMute.feat-0.0.1.md`: typed setting interface | Authorized revision r1→r2, explicit ack, effective mute true, score=7. | Missing ack/durable failure or invalid bool yields prior r1/mute=false/score=7. |
| EX-Q01 specification, F01 | `AtomicMute.spec-0.0.1.md`: safe-tick atomic compare-and-swap | Fixture r1, accepted mute request at tick, persist ack, exact r2 and one committed receipt. | Stale r0, outsider or storage fail: no committed effect; exact prior revision and score. |
| EX-T01 suite/leaf, Q01 | `AtomicMute.tstsu-0.0.1.md`: fixture, pos/neg tests and evidence placeholders | Replay one valid event, observe exact result independently. | Replay stale request, denied actor, injected persist failure; distinguish rejected/failed, no false terminal. |

Peer review matrix (future review, NOT RUN):
- A Strategy/motivator owner → reviewer B (feature/validation specialist): evidence of actual player goal and independent score/audio observation, not only a log.
- B Driver/feature owner → reviewer C (contract/security specialist): request authorization, permitted ranges, revision and rollback oracles incl failure injection.
- C Spec/test owner → reviewer D (independent reproduction/test specialist): exact I/O and fixture identity, reconstruct clean, compare evidence and state.
- D Validation/reviewer outputs → reviewer E (independent integration auditor): no producer self-acceptance; root/parent own end-to-end test and roll-up after all accepted children. Distinct reviewer role allocated after producer, not the same producing agent. Example review finding: the original positive "mute command returned success" is insufficient: add observable no audio output, score=7, r2 and one commit; negative stale request old r1/score unchanged.

Changed EX-Q01 revision policy: calculate blast down EX-T01 and affected persistence/contract fixtures, reverse through EX-F01, D01, M01, S01 plus other dependent setting suites; mark prior acceptance stale, regenerate affected items, retain reason for unrelated visuals. EX-Q01 cannot accept if T01 absent, S01 cannot accept if its own actual play oracle fails. Explicit accepted child receipts, independent peer and parent composition at every level. This example demonstrates recursive Kanban and trace; no tests executed.

### 4.6 Future machine hooks — exact entrypoint conventions

All names below are **proposed**, not commands implemented or executed. Root project `mise.toml` exposes each task as `mise run arcade:<hook>`; nested projects inherit pinned contract/registry, scoped inputs and limits. Standard typed envelope: item ID, exact ref/hash, scope, authorization, attempt, input/output/receipt paths, structured outcome and actual evidence (including failures). Statuses accepted/failed/blocked/invalid/cancelled, exact schema/codes independently qualified; precondition failure cannot mutate state. No manual bypass.

| Hook entrypoint | Input → output/fail-closed gate |
|---|---|
| `mise run arcade:preflight` | Approved base/registry/lock/pins/trust/authorization → validated context or Blocked. |
| `mise run arcade:trace` | Canonical owned hierarchy, dependency/test index → validated trace graph or duplicate/dangling/cycle diagnostic. |
| `mise run arcade:impact` | Exact diff and trace → downward/upward/reverse fixed point, affected reasons and stale evidence. |
| `mise run arcade:claim` | READY item, prerequisite/audit receipts and role/budget → one scoped attempt; reject unready/unauthorized. |
| `mise run arcade:isolate` | RO base+writable allowlist+bwrap policy → containment proof; deny escapes/credentials/network/parent Git. |
| `mise run arcade:test` | Suite IDs, exact fixtures/target/candidate → actual pos/neg/edge results, coverage/evidence; missing/fail unqualified. |
| `mise run arcade:verify` | Different independent reviewer, exact artifacts/oracles → findings/accepted/rework/blocked, reject self-audit. |
| `mise run arcade:reconstruct` | Approved parent base and child instructions → independent rebuilt bytes, two strong digests and byte comparison; reject mismatch. |
| `mise run arcade:rollup` | Own parent suite + child/cross-dep receipts → distinct execution counts, failed/missing statuses, qualification. |
| `mise run arcade:release-review` | Approved candidate provenance/trace/tests/license/rights/version → human review only; no auto publish. |
| `mise run arcade:chronicle` | Actual observation/local schema/CAS → append individual JSONL/CAS, capture limits/attempt/terminal; no rewrite. |

Each hook has its own positive valid-context and negative wrong-ref/malformed/missing/scope/stale/forbidden-role suite appropriate to boundary. Machine IDs/digests and actual evidence, not just exit code. Qualify SPECTRA parser/validator/executor and semantic equivalence first; fallback normative Markdown plus structured trace.

### 4.7 Shared tool registry — proposed, not scheduled

Single approved root `mise.toml` exact pins, platform `mise.lock` URLs/digests and pinned mise bootstrap; no latest/rolling/nested overrides. Verify publisher, downloaded digest and installed executable hash/target independently. Choose newest stable **actually validated** version for exact target and resolved features/MSRV/transitive build/runtime/license closure (exact versions TBD, never invent). Include installed OS API/driver inventory; all Rust/WASM/compiler, host, test, LSP/DAP/editor/package tooling pinned. LLVM/LLD comparative alternate via evidence ADR only, not embedded compiler or runtime by default.

Future SHARED Hanaden engineering registry service, consumed by an Arcade adapter (not a required embedded arcade runtime subsystem or gate requiring service deployment); proposed read-only discovery daily **01:30 America/New_York**, one logical local day, dedupe DST repeated hour, record UTC/local actual observation and missed/unavailable. Report exact pin/installed and verified candidate stable versions, official release/advisory URLs, features/bugs/CVE affected ranges, MSRV/OS/target/license/checksum, impact closure and unknowns/diff; central internal report, affected project queues and notify Frederick Bloom **for actionable changes only** (Q4). No actual automation/site/notification.

**Q6 approved future automatic promotion after FULL qualification**, never unconditional latest. Discovery read-only; isolate candidate, stage exact pin diff, complete requirement/dependency/security/license impact closure and recursive regression plus independent clean-room repeat, two independent digests and bytes comparison. Promote exact vetted pins atomically only after all required gates qualify under approved compatible policy, with full change log, old/new exact pins/hashes, project change docs, evidence, project queue and owner notification of blast radius, rollback to prior still-authorized independently verified exact pins on request. Breaking/incompatible/unknown-license/unsupported/security-risk outside approved policy requires explicit human exception. Failed/missing/unknown evidence cannot promote. Revoked/unsafe pin cannot silently restore; fail closed and escalate. Positive test: qualified candidate, duplicate DST scans dedup, full change log/audit and atomic promote/rollback exact. Negative: missing/unreliable source, digest/signature mismatch, failing test, forbidden dependency, stale concurrent revision, revocation, bad rollback preserve safe prior state and actionable diagnostic. No real scan, upgrade, automation or test executed.

Primary references reported by specialist: [mise lock](https://mise.jdx.dev/cli/lock.html), [mise lock reference](https://mise.jdx.dev/dev-tools/mise-lock-reference.html), [verify tools](https://mise.jdx.dev/dev-tools/verify-tools.html), [outdated](https://mise.jdx.dev/cli/outdated.html), [RustSec](https://rustsec.org/). Actual versions and graph license qualification pending.

### 4.8 Standard HITL decision / ADR and change-audit contract

Mandatory for **every question** from all tiers, incl root review, specialist interview, missing scope/inputs, license/severity and promotion choices. Decision artifact fields: decision ID/version/time, actor and authority, exact question/context/SSOT IDs+base, status (pending/answered/rejected/withdrawn), option list with benefits, cost, risk and evidence, direct and transitive downward/upward/lateral blast (requirements/specifications, architecture/contracts, code/fixtures/tests/evidence, documents/site/version/release, affected project owners), confidence and unknowns, recommendation with objective reasons/tradeoffs; owner answer exact observation, approved scope/exclusions, effective time and causation; generated impact/replan and independent audit receipt. Option "do nothing/defer" when valid. Compare each option, not just recommended one. If scope/authorization still absent, block; don't silently infer answer. Capture decisions in existing Chronicle and link canonical source/ADR; retain earlier bytes and append new decision/correction. Audit all changes after independent qualification: before/after artifact identity, requirement and implementation diff, impacted suites, actual evidence, role separation, exact authorized reconstruction and release status. Missing or conflicting evidence blocks parent acceptance.

## 5. Dependency DAG and sequenced W00–W17 waves

All work-item IDs below are proposed planning nodes. `|` means independent fan-out **only** when all predecessors are Accepted. A same-wave dependency forms ordered subwaves; a rendezvous waits for all listed required receipts and independent qualification, not merely an agent returning text. Every leaf has its own micro-suite; every wave audit verifies scope, contracts, evidence and roll-up. A gate with insufficient evidence remains Blocked. Review gates take precedence over available agent slots.

```mermaid
flowchart TD
  W00[W00 G0 plan approval] --> W01[W01 evidence fan-out and audit G1]
  W01 --> W02[W02 branch scope Chronicle cleanup G2]
  W02 --> W03[W03 charter trace and provisional discovery G3]
  W03 --> W04[W04 core infobus logging source characterization and verified cells]
  W04 --> W05[W05 native browser runners and direct game]
  W05 --> W06[W06 direct runtime parity G4]
  W06 --> W07[W07 2D controls and audio]
  W07 --> W08[W08 resize persistent settings and negative suites]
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
| `REC-000` / none | HITL: verify approved AGENTS.md, documentation-only scope, open design decisions and checkpoint authority. | Decision record with allowed operations, authorized recovery branch/base verified by controller (see section 10); only exact authorized documentation action. G0. |
| `101`, `102`, `103` / 000 | Fan-out: Git custodian resolves repository/branch/ref and read-only backup; production forensic specialist reads/downloads identified 0.0.1 artifact only and hashes/source inventory; Chronicle specialist verifies captured evidence, source provenance, scope/privacy and gaps. | Verified ref not guessed; original source/rights located or blocked; production URL/version supported or unknown; artifact manifests and SHA-256; original transcript limitations and security controls documented. |
| `104` / 101,102,103 | Independent evidence auditor (fresh read-only sources), rendezvous. | Exact cross-source evidence and scope report, isolated restore tests, no assertions unsupported. G1 human resolves missing source/rights and approves base. |
| `201` / 104 and G1 | Repository control role only: create approved branch from independently verified develop tip; establish immutable base. | Actual branch base exactly equals approved commit; main/develop, production and source archive untouched; no unsolicited remote push. |
| `202` / 104 and G1 | Scope specialist: classify every suspicious artifact Keep / Rehome-private / Quarantine / Proposed removal; note unrelated job documents without duplicating private content. | Reviewed path/digest/why/impact inventory and redaction plan; preservation of immutable originals; no deletion yet. |
| `203` / 201,104 | Chronicle/version history specialist: continue existing recovery-planning Chronicle identity `20261231-022006-493279-7de3-a86a-28154d81733b-ArcadeMachineRecoveryPlanning.ai-hitl.collab-0.0.1/` with matching individual JSONL/schema/CAS files under approved branch docs/ai-hitl/chronicles; exact available content, no new archive, source and observation times, event/attempt/authorization records, `STATE.md` OPEN; version and forensics draft. | Portable replay validates complete local schema dependencies, bytes and chain; absent prior messages/times stay unknown, explicit session close only. Verified 0.0.1 link/status separate from candidate 0.0.2. |
| `204` / 201,202,203 | Independent repository/provenance/privacy auditor. | Exact base, no history rewrite, owner understands cleanup manifest and approval needed. HITL approves removal list. |
| `205`, then `206` / 204 + cleanup approval; 206 after 205 | Repository controller executes only authorized forward cleanup; different independent reviewer validates. | Scope diff exactly approved, preserve original privately, no unrelated changes/history rewrite, test links intact. G2 scoped baseline. |
| `301`, `302` / 206 | Product owner charter/constitution and scope requirements ownership; test/trace specialist restores prior IDs, gap map, suite schema/oracles including architecture compositions. | Actual structured one-owner hierarchy, missing 08/09 drivers addressed with proposed traceable work; requirements-to-test trace and NOT RUN preserved. |
| `302a` / 302 | Tooling/registry specialist qualifies exact initial pinned versions, bootstrap, target licenses, lock/digests and hook contract before executable discovery. Future daily report/promotion is separate approved operation; none now. | Pinned target evidence and independent preflight positive/negative gates; incompatible/unknown blocks. |
| `303` / 301,302 | Architecture discovery specialist: provisional API-first library boundaries, target/measurement/admission candidates and risks; no ABI or HGL freeze. | Internal contracts usable for experiments, versioned ADRs list limitations, acceptance of provisional scope only. |
| `304` / 301,302,302a,303 | Independent scope/architecture/test audit. | Ownership, interface risks, licensing candidates and test design reviewed; human G3 discovery plan approved. |

### W04–W10 — direct-host runtime discovery and complete game qualification

| Node / predecessor | Pull owner / deliverable | Required acceptance |
|---|---|---|
| `401`, `402`, `403` / 304 + G3 | Kernel/infobus specialist: Rust shared primitives and deterministic tick/state; logging specialist: common native/browser event/log adapters; source specialist: recovered original behavior fixtures and direct-host port map, benchmarks/measurement plan. | Pure deterministic state, bounded queues and typed authorized messages; structured native/browser logs same semantics/target annotation; exact source identity and objective fixture oracles. Bubblewrap positive/negative isolation tests qualify before writable execution. |
| `401a` / 401 | Cell-build/registry specialist: native Rust preferred, optional measured WASM cell variants, hierarchical embedded first-party resource manifest, trusted native bootstrap, independent WASM verifier, exact embedded registry and pins/DAG, profile discovery; provisional contracts only. | Independent source/build identity, exact lock and logical parity of qualified variants, embedded registry verification; no external arbitrary SO/game cells. |
| `401b` / 401a | Cell security/admission specialist: verify every candidate, atomic staged graph activation, version conflict/revocation/rollback and native restart policy. | Corrupt/unsigned/root/traversal/cycle/ABI/import/resource/init and stale generation faults preserve prior still-authorized graph or fail closed. |
| `404` / 401,401a,401b,402,403 | Independent contract, security and tests reviewer. | Separate simulation from display/clock/audio, no sensitive logs, no unqualified tests, scope admission. |
| `411`, `412`, `413` / 404 | Fan-out native runner (standalone Rust, trusted built-in cells, actual hardware acceleration and native window/input/audio), browser runner (same core and verified standard-WASM cells, existing browser only), original asteroid-themed mechanics direct host API. | Actual native process and browser running review-only, no included browser, no game-specific host branching; static source evidence and tests of recovered own functionality. |
| `414` / 411,412,413 | Independent runtime boundary and code reviewer. | Native/browser target interfaces meet same provisional behavior; measured logs build/run evidence; no unauthorized source/registry changes. |
| `421` / 414 | Parent integration specialist: runnable direct-host game and both runners. | Clean reconstruction and actual launch/restart/action/error observations at least minimal reference flow. |
| `422`, `423` / 421 | Parity specialist replays normalized events; QA specialist checks launch, offline, faults/diagnostics and save/rollback smoke. | Same canonical state by target/tick for identical inputs; not binary equality across targets. Offline and invalid-path observed. |
| `424` / 421,422,423 | Independent runtime/measurement audit. | G4 direct-host initial proof, discovery only; actual target qualification limitations recorded. |
| `501`, `502`, `503` / 424 | Fan-out 2D gameplay and presentation; device control; original/authorized sound and playback. | Complete 2D reference mechanics and score/end/restart; all applicable normalized controls including keyboard IJKM/WASD/arrows, mouse relative/absolute, touch multi-pointer/touchpad, joystick/gamepad/trackball, per-player/device calibration/dead zone/sensitivity/invert/remap/handedness and disconnect/focus; real audio output, mute/volume and autoplay recovery. |
| `504` / 501,502,503 | Independent gameplay and I/O audit. | Adequate evidence of real user interaction, actual sound witness requirement; no substitute log-only audibility claim. |
| `511`, `512`, `513` / 504 | Responsive layout specialist; live game-declared settings/state/save specialist; negative/resource specialist. | Max safe usable play area in required modes, resize preserve progress; dynamic bounded skill/audio/player count/lives/settings transactions at tick with layered persistent machine/game configs, XDG native and browser IndexedDB CAS, assisted score and offline save; denied invalid/unapproved values and bounded queue/fault rollback. |
| `514` / 511,512,513 | Independent UX/state and negative-path auditor. | Native/browser resize/settings behavior, stale/invalid/concurrent revision, quota/eviction, crash/fault recovery and invalid/cancel failures meet oracle; original data preserved. |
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
| `701`, `702`, `703` / 634 + G8 | Tooling fan-out: unified native Rust CLI/run/extract package and complete manpage-style help; VS Code extension with same compiler LSP and actual-runtime DAP debugger; single-target self-contained executable packaging, embedded verified VSIX/browser export/reference source cartridges and self-extraction/restore. | CLI no-options/help/invalid paths accurate; install local vsix and run/edit/diagnose/debug without bundled browser, source maps exact source; actual game runtime attach/step/inspect and sandbox restrictions; export+fresh offline restore independently verified; inspect exact embedded inventory/digests; extract the VSIX, website and each starter source-only cartridge into safe writable directories without overwriting originals; independently install, edit, compile, debug, test and play an extracted reference. |
| `704` / 701,702,703 | Independent tooling/release engineer. | No alternate executable path bypassing approval, no unqualified tooling claimed; package manifests/target license graph verified. |
| `711..71n` / 634 + G8 | Separately owned original game cartridge teams (original maze chase/navigation, fixed-screen formations, radial-tube shooter, other approved unique titles; chess/multiplayer only under exact scope). | Per-title independent HGL source package, original/authorized assets and audio, replay, actual play, install/update/rollback; no copied game art/music/text/levels, no game-specific host code. Each new host capability has independent approved impact and at least two plausible consumers when practicable. |
| `719` / all approved portfolio items | Independent per-cartridge/gameplay audit and full parent portfolio regression. | Each claimed playable cartridge qualified, unknown/incomplete explicitly labeled. Stub future cartridges not listed as released. |
| `801`, `802` / 704,719 (or explicitly human-scoped deferred portfolio) | Site/docs and version-history specialist builds review-only site from canonical requirement/evidence register; release engineer reconstructs distribution independently, full architecture/strategy/test roll-ups. | Verified previous production 0.0.1 link and digest status, candidate 0.0.2 clearly distinct; generated diagrams and trace links; deterministic release artifacts per target, tests and dependency/license evidence, no deployment. |
| `803` / 801,802 | Independent final security, product, provenance, engineering and integration audit (separate mock user validation). | G9 complete release review: no unqualified critical requirement, documented limitations, no self-audit, no merge/tag/push/publish until HITL separately authorizes. |

Critical dependency chain: `000 → (101|102|103) → 104 → (201→203)|202 → 204 → 205 → 206 → (301|302) → (302a|303) → 304 → [(401→401a→401b)|402|403] → 404 → (411|412|413) → 414 → 421 → (422|423) → 424 → (501|502|503) → 504 → (511|512|513) → 514 → (521|522|523) → 524 → 531 → (532|533) → 534/G5 → 601 → 602 → 603 → 604/G6 → (611|612) → 613 → 614/G7 → (621|622|623) → 624 → 631 → (632|633) → 634/G8 → [(701|702|703)→704] | [711..71n→719] → (801|802) → 803/G9`. All explicit human review gates apply. **No formal DSL spec or cartridge ABI freeze before G5; provisional discovery instrumentation and bench probes before it are allowed.**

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
| `REC-T20` first-party host cells / W04–05 | Pinned signed source/build provenance, native-static preferred and any justified embedded standard WASM peers with equal logical results; staged embedded dependency DAG and atomic validated generation. Native code replacements require whole executable update/restart. | Wrong signature/digest/root/import, duplicate/version/cycle/ABI conflict, revoke/resource/init failure rejects without partial mutation; previous still-authorized graph or fail closed. |
| `REC-T21` persistence and settings / W07–10 | Exact precedence machine/game/player/device/session, game-authorized options, XDG native/IndexedDB browser, durable revision and valid safe-tick ack; use actual devices, transforms, calibrated controls. | Stale concurrent write, invalid mapping/capacity, quota/unwritable, crash/recovery and unplug/focus release: no partial state or falsely claimed durable save; prior revision/replay/score intact. |
| `REC-T10` native/browser structured logs / W04–10 | Identical logical operation/tick IDs and event families, target metadata; timestamps/correlation and error evidence retained; browser log export offline; precise actual available clock granularity. | Invalid schema, log sink blocked/overflow, unavailable precise clock recorded; no secrets, no game state coupling or duplicate evidence count. Parsed structured native/browser logs. |
| `REC-T11` ABI / FEAT-06 / W11+ | Approved actual runtime-derived typed imports, cost/effect/failure and profile/versions; same observable behavior across standard runtime targets. | Unknown import, ambient file/network/clock, wrong ABI, unsupported standard feature or invalid encoding rejected before game start; budget cannot exceed host/admin limits. Independent verifier vectors. |
| `REC-T12` HGL compile/repro / SPEC-INT-014,015 / W12–14 | Exact source/modules/compiler/profile/flags produce deterministic standard WASM module bytes/hash (identical across compiler targets given identical declared inputs); exact source statement/offset map keyed to that module hash; independent standard validator accepts valid code; per-target distribution binaries independently reproducible. | Malformed grammar/type/import, unsupported execution budget or corrupt source map diagnostic, no executable admission. Two independent builds, dual digest and byte-by-byte comparison; no custom VM or native cartridge. |
| `REC-T13` package/admission / SPEC-INT-016–020 / W12–14 | Source-only archive roundtrip exact inventory and rights, compile and independent load policy both accept matching identities; offline local install. | Publisher wasm/native/script, traversal/symlink/duplicate/archive bomb/missing or altered asset, unknown rating/license/approval/library type/unsupported ABI rejected. Exact original bytes and saves unchanged; no preview bypass. |
| `REC-T14` runtime isolation/faults / FEAT-06,07 / W13–14 | Standard native/browser WASM engine with only allowed typed host profiles, bounded instruction/time/memory/effects, deterministic state commit. | Infinite/excessive resource attempt, memory/table limits, unapproved capability and stale cache do not execute beyond policy; no partial state effects, watchdog/cancel diagnosis. Qualify both runtimes independently. |
| `REC-T15a` first cartridge vs direct host / SPEC-INT-001 / W14 G8 | Identical declared behavior across modes on same target and canonical native/browser replay state under same fixtures; admit first original source-only cartridge, with no requirement for a second cartridge at G8. | Attempt to bypass cartridge through direct-host per-title branch, altered package or disallowed dependency rejected; divergence blocks unless explicit approved spec change. |
| `REC-T15b` second distinct cartridge independence / SPEC-INT-033 / W16 after G8 | A second distinct original source-only cartridge loads alongside the first without changing cabinet/host code. Each passes own replay and install/update/rollback. | Per-title host branches or unauthorized host modifications fail; G8 does not depend on W16. |
| `REC-T16` tooling / SPEC-INT-021–027 / W15 | Unified Rust CLI full help and commands, offline extension install; LSP syntax/type/profile diagnostics, completion, hover, definition; DAP authorized attach, break/pause/resume, step and live variable inspect of actual same runtime via exact source statement/offset/PC mapping; separate assisted debug profile so no effects leak into normal score/save; accurate export/decompile docs; one native artifact includes all declared bundled libraries, exact embedded VSIX, browser assets, source-only starter cartridges and developer docs; safe extraction and fresh offline reference workflow. | Invalid flags/status errors, wrong protocol/ABI, invalid source span/offset or source map, stopped runtime or unauthorized attach/debug action diagnosed, no silent fallback; wrong/tampered payload, path escape, partial extraction, incompatible editor/target or unauthorized overwrite fails closed. Native/browser runner actual debug evidence; no bundled browser. |
| `REC-T18` local same-device multiplayer / SPEC-INT-013 / W16, only if approved | Two authorized seats independently mapped, simultaneous input ordered deterministically, expected per-player state. | Invalid/disconnected seat denied or neutralized, no cross-seat leakage. If deferred, NOT IN RELEASE and no qualification claim. |
| `REC-T19` original local chess / SPEC-INT-034 / W16, only if approved | Known board/turn fixtures produce exact legal-action sets; non-LLM local opponent selects legal action within bounded search, checkmate/stalemate accurate. | Illegal/self-check/out-of-turn move rejected, budget exhaustion safe. If deferred, NOT IN RELEASE, no profile freeze from asteroid. |
| `REC-T22` shared engineering tool registry / separate shared-service design and Arcade consumer interface; no mandatory arcade-runtime deployment | Verified exact pins/platform hashes, one daily logical-date report, actionable queue+owner notification, fully qualified automatic eligible promotion and documented rollback exact still-authorized pins. | Unknown source, bad digest, forbidden license, failed/absent regression, breaking change outside policy, concurrent revision or revoked prior pin blocks promotion/rollback; full audit and evidence. |
| `REC-T17` portfolio/release / STRAT-02,03,05,06 / W16–17 | Each independent original game's all required interfaces verified, offline install/update/rollback independent, product site and version history generated from canonical source, final target dependency graph and artifact hashes; executable inventory and offline developer onboarding smoke test, starter reference source manifests, tests, README, source mapping and expected replay outputs. | Unknown ownership/license, missing production link or unknown version explicitly unresolved, wrong/partial update leaves original intact, missing audit/coverage blocks release claim. Human release decision mandatory. |

## 7. Artifact and version governance

Proposed conventional files: Constitution/charter, `README.md`, `AGENTS.md`, `LICENSE`, `NOTICE.md`, contribution/security/change/release policy as approved, version history (`CHANGELOG.md` and/or project version-history source chosen once), exact scope and trace/evidence register. Keep one SSOT for engineering requirements with physical ownership tree; generated index/site views cannot introduce new normative facts. Every change links requirement and decision IDs, exact worktree base, tests, audit and reconstruction. Follow current Hanaden UUID standard from verified source; suffix-only `ArcadeMachine.arch.0.0.2-draft-003.md` is the stable review document name; Draft 001 remains immutable, not frozen version or release tag.

Version history must separate immutable accepted releases, design drafts, recovery candidate snapshots, commit IDs, verified publication URLs, status and provenance. The historical 0.0.1 production version remains accessible as read-only if verified; if link/build/version cannot be substantiated, say so, do not substitute a speculative URL. 0.0.2 site output is review-only and contains actual qualified feature/test status; no fictional dashboards or marketing claims. Archive decisions and evidence in the current session's Chronicle with open/closed state, explicit closure and limitations. Retain independent restoration test and dual digest/byte comparison for deliverables as distinct from developer assertions.

**Release stop:** W17 produces a candidate plan implementation result and evidence for final HITL review. A successful test or independent audit is not permission to merge, tag, publish, upload a site, rewrite history, or modify previous production. Those actions require separate explicit authorization.

### 7.1 Session Chronicle directory and archival decision (Q5 pending)

The canonical current-session working Chronicle is one **directory**, not a new tar. Preserve its established full Hanaden UUID and prefix; intended placement after explicit project/branch approval is:

```text
docs/ai-hitl/chronicles/
  20261231-022006-493279-7de3-a86a-28154d81733b-ArcadeMachineRecoveryPlanning.ai-hitl.collab-0.0.1/
    <same full stem>.jsonl
    <same full stem>.schema.json
    schemas/ (frozen exact event and payload definitions)
    objects/ (individual digest-addressed original content files)
    AI-HITL-Instructions.md (applicable contract)
    STATE.md (derived OPEN/closed status, last sequence and limitations)
```

The directory stem and prior prefix are immutable. The earlier saved archive was an interim continuity/checkpoint artifact, not canonical journal format or final backup policy. Subsequent working checkpoints preserve the prefix and append individual JSONL records and CAS objects; state rebuilt from complete admitted events, finalization only explicit, unknown timestamps/model/usage preserved unknown. The Chronicle specialist reports historical local baseline of 53 events; latest sealed checkpoint confirmed OPEN through sequence 64. Authenticate latest accepted sequence/hash/schema and objects at each transfer. Separate historical recovery Chronicle retains its source bytes and limitations. No new tar or silent archival deletion. Authorized controller branch and documentation checkpoint actions now recorded in section 10; no product implementation. Game cartridge tar.gz remains separate and unchanged. Authorized future append/commit only through controller + independent audit, maintain redaction/privacy and source/observed distinctions.

**Q5 backup/archival policy options, owner decision pending:**
- **A Canonical directory only** (recommended baseline): incremental append, precise diffs and replay, one SSOT and smallest duplication/privacy footprint. Risk: uncommitted scratch or an inaccessible repository can lose current capture; require frequent authorized durable checkpoints of individual files and verified independent restore after approval. Blast: Chronicle owner, STRAT-03/04, REC-203/204 and T01 plus evidence/logging and private visibility; no game ABI or executable change.
- **B Canonical directory + explicitly authorized immutable backup checkpoints:** improves recovery outside workspace/repo outage, exact restorable snapshot with digest manifest/schema/CAS and independent restore proof. Extra storage, sensitive dialogue duplication/retention, access control and consistency; never second writable SSOT. Blast: A plus backup retention/access/recovery procedures, restore/test evidence, ops/report and privacy; no game binary changes. Recommend B only as explicit contingency after owner approves when durability warrants; do not create another archive now.
- **C Routine new compressed archive after every dialogue:** simple portable file but proliferation, stale manifests, private duplication and ambiguous canonical version; not recommended. Blast increases storage/ops/privacy/verification maintenance under A/B, no game benefit. Keep canonical directory irrespective of archival decision.

Confidence high on append/directory benefits and staged checkpoint status; exact long-term retention, authorized destinations and independent backup cadence unknown. Ask owner whether to approve optional B and its retention/destination later, with explicit consequences above. No executable backup or scheduling work now.



### 7.2 Static swarm governance references and documentation checkpoint

The governance model is separate from the product mission, and its verified static snapshot must be carried into the approved documentation checkpoint as reference, not an independently edited second SSOT. Exact current Library source copies have been staged outside Git under `review-staging/docs/references/swarm/`:

| Reference | Verified source / SHA-256 |
|---|---|
| Adaptive-AI-Workforce-Operating-Model-0.0.2-draft-r1.pdf | Library revision 1; 149090 bytes; `d675ef289a28d449c371d012a51ba46c83cc5250a52bc5a5107fa904a3fc20f7` |
| Adaptive-AI-Workforce-0.0.2-Draft-R1-Architecture-Companion.md | Library revision 0; 53364 bytes; `cac715bef3e7150d0e8249ad4aa078a68a8ecdeca081bdd7b17debcd6e1b34a5` |

The one-page PDF is the static visual workforce architecture; the companion Markdown is the detailed engineering reference, with recursive ring topology, assignment template, peer collaboration vs reporting, asynchronous joins, evidence, containment, verifiable delivery and tests. Both are cited in the approved staged AGENTS.md; distribute the exact Markdown, template digest and inherited AGENTS.md to EVERY worker and require ACK before execution. The root coordinator refreshes the same approved references and follows the same role bounds. If any modified governance source is proposed, revalidate all affected assignment templates and recursively update affected child scopes. Do not silently alter the original snapshots.

### 7.3 Harvestable template documents

The first documentation checkpoint stages this structure; audit every file before promotion. The versioned immutable common assignment schema is the shared contract; tier-specific instructions are specializations, not different schemas. Promote the complete common template, directive/prompt, test oracle, worked original asteroid-settings example and peer-review matrix in §4.4–4.8 into standalone reusable Markdown documents, referencing the pinned governance snapshot and exactly one normative template version. All documents copyright Frederick Bloom © 2026; preserve third-party/source rights.

```text
docs/
  references/swarm/
    Adaptive-AI-Workforce-Operating-Model-0.0.2-draft-r1.pdf
    Adaptive-AI-Workforce-0.0.2-Draft-R1-Architecture-Companion.md
  templates/
    assignment-common.tmpl.0.0.2.md
    strategy.tmpl.0.0.2.md
    motivator.tmpl.0.0.2.md
    driver.tmpl.0.0.2.md
    feature.tmpl.0.0.2.md
    specification.tmpl.0.0.2.md
    test-suite.tmpl.0.0.2.md
    hitl-decision-blast.tmpl.0.0.2.md
    swarm-status-monitor.tmpl.0.0.2.md
    documentation-report.tmpl.0.0.2.md
    sample-asteroid-settings/WorkedExample-0.0.2.md
  ai-hitl/chronicles/<existing-session-id>/
AGENTS.md
```

Each template owner (strategy/motivator/driver/feature/specification/test/decision) will use the common schema and include positive/negative/boundary oracles at its own level, explicit parent/child and lateral dependency IDs, scope/exclusions, acceptance and independent evidence, version/hash, worktree isolation, budget, result/reconstruction receipt and test rollup; include the HITL option/benefit/cost/risk/justification/direct+transitive blast/recommendation invariant. Tier experts cooperatively author a small worked example and peer-review one another; an independent auditor verifies template equivalence and harvestability, invalid instances, oracle precision, ownership, dependency closure and scope creep. Mark separately staged templates NOT YET APPROVED; no agent uses incomplete templates or different schemas.

### 7.4 Checkpoint and future parent orchestration authorization gates

**Alpha initiation: documentation-first.** W00/REC-000 records owner approval of AGENTS.md and first documentation-only authorization. Before code, trusted controller verifies remote develop tip, authorized exact branch/base/operation; independently audit staged design/PDF, original evidence, governance snapshots, existing Chronicle, charter/README, approved AGENTS.md and templates. Audit inventory, dual digests, independent reproduction and MD/PDF text/visual parity. Controller alone commits approved checkpoint, pushes only within express recorded authority. No main/develop mutation, release tag or production change. Unavailable/stale sources, failed audit, ownership gaps, changed base or lost continuity hold checkpoint. Then parent orchestrator staffs dependency-ready specialists and independently qualifies actual tools, isolation and target facilities before approved initial implementation. Production-quality alpha is candidate for owner's test and feedback, not release. Product tests remain NOT RUN; no live schedule, site, code or release in initial checkpoint.


## 8. HITL decisions and approval interview — alternatives and impact appraisal

Already resolved direction (not implementation authority): Q1 compiled first-party embedded host-library artifacts (native preferred; justified WASM cells) + source/build provenance, games source-only; one native release executable per qualified target, no separate host-library packs; Q2 future separately verified native library extensions as isolated trust boundary, not 0.0.2 unrestricted dlopen; Q3 AGPL-3.0 host and official first-party assets, permissive/noncopyleft third-party open-source dependencies; Q4 central tool report/project queue plus owner notification on actionable changes; Q6 policy-gated automatic promotion only after FULL change qualification, audit/log/docs, project+owner blast notifications and exact verified rollback. Trusted-engine ephemeral internal JIT and bounded derived cache approved; no native executable game content. Network multiplayer deferred. Q5 optional backup undecided (§7.1). These decisions and pending choices remain independently checked; approved controller-only documentation checkpoint is distinct from unapproved product code/tests/schedule/site/deployment.

Each future interview entry follows §4.8: alternatives with benefits, costs and risks, exact downward/upward/lateral impact and reasoned recommendation. The following are current pending decision gates, not a request to answer already approved items again. Confidence is provisional pending independent source/target evidence.

| Pending choice | Options and appraisal (benefits/cost/risks and blast) | Recommendation / why / confidence |
|---|---|---|
| I-01 Exact source/base and missing-source contingency | A verified canonical develop and authorized original source on new recovery branch preserves provenance; costs evidence work. B if source missing explicitly approve fresh original prototype gives progress but loses exact historical equivalence. C stop for recovery preserves truth, delay. Down: REC-101–206, 403/413, direct-host fixtures; up: STRAT-03/04 and G1/G2; lateral: product history, source rights, docs, release evidence; no speculative branch. | Verify A first; if absent C until explicit B decision, because no invented recovery. Confidence high in requirement, actual remote/source unknown. |
| I-02 Production identity and privacy | A verified read-only 0.0.1 link + redacted public summary reduces private disclosure; private full exact Chronicle retained. B disclose full raw record publicly improves transparency but exposes unrelated dialogue and rights/private data, larger liability. C mark missing URL/version unknown rather than guess. Down REC-102/203/801, trace/evidence/site; up G1/G9 and STRAT-03/06; lateral privacy/release docs, not runtime. | A when verified, otherwise C; reject B by default. Exact prior live URL/version and disclosure permissions unknown. |
| I-03 Exact dependency license predicate | A approved allowlist of verified permissive SPDX alternatives plus target/build/runtime SBOM and installed OS APIs/driver inventory, stricter selection cost. B case-by-case exceptions could enable required hardware/tools but broaden review/risk. Down SPEC-INT-019, 031/032, REC-T22, Cargo/tool pins/assets; up STRAT-05/06 and G3/G9; lateral all cell/runtime/platform dependencies and release. | A; isolated B only separately authorized with complete evidence. Host/official AGPL policy already resolved; exact graph and exception legal classification not yet qualified. |
| I-04 Required target performance/device matrix | A qualify Linux native hardware acceleration and required browser matrix first, target budgets/device witnesses explicit; smaller initial breadth. B concurrently qualify all desired Windows/macOS/mobile OS and browsers, broader product evidence, larger QA/cost and driver variance. Down FEAT-01/02/03/11, SPEC-INT-001/006–008, REC-411/412/504/524/534 and runner/adapter/tests; up G4/G5/G9; lateral packaging, controls, audio, license, docs. | A initial mandatory Linux + agreed browser matrix, then explicit target expansions before claiming support; user decides exact devices and performance budgets. Hardware evidence unavailable until authorized; no unapproved removal of prior mandatory targets. |
| I-05 Live player count/seat/game policy and local game scope | A game-declared multi-count reference gives positive live change and negative capacity/conflict coverage, needs real original game rule support. B only game-declared single player where source lacks modes limits proof; cannot claim live multiple-player support. Network deferred in either case. Down FEAT-04/05, SPEC-INT-009/010/013, REC-512/531/T09/T18, controls and state/replay; up G5/G8, STRAT-02; lateral settings/storage/debug, score and docs. | A where original game scope can support it under owner approval; no forced unsupported feature, explicit B limitation and product decision if necessary. Confidence in required live transactions high; exact allowed game values/seat semantics TBD. |
| I-06 Numeric derived-cache maximum bytes/expiry and behavior | A measured conservative bounded defaults with configurable cap and TTL within hard resource limits, recompile expired/evicted; cost startup on cache miss. B wider cap/longer expiry saves compile time at greater disk/quota/staleness cost, still admission-checked. Down REC-612/623/T12–14 and XDG/IndexedDB storage, compiler/policy exact cache keys; up G7/G8; lateral runtime startup, resource/security tests and docs. | A initially, tune after measured representative workloads and owner limits. Cache itself approved; values and actual performance/quota unknown. |
| I-07 Requirements representation and naming | A normative Markdown + structured trace immediately, SPECTRA only after parser/validator/execution/equivalence proved; lower initial tool risk. B normative SPECTRA after verified toolchain reduces drift/automation cost but requires qualified parser/schemas/generated view. Down REC-301/302/302a, owned spec docs/tests, hooks, diagrams and ID validation; up G3 and STRAT-04; lateral tool registry and doc/PDF/site. | A until B qualifies; then one normative source, generated alternate view. No dual editable contracts. Exact qualified SPECTRA tool/version and naming reconciliation unknown. |
| I-08 Original portfolio and editor/CLI/release review | A first cartridge G8 then second distinct game proves no host change W16; add original families by evidence-gated capability need, LSP/DAP after G8. B broad simultaneous portfolio could expose shared interface needs earlier but speculative profile creep and QA delays. Down REC-631/634,701–719, FEAT-08/12, SPEC-INT-021–027/033/034 and future profile specs; up G8/G9, STRAT-02/03; lateral HGL ABI impact, tooling/debug, docs/release. | A; original titles only, independent vertical increments, explicit game scope incl chess/local players before implementation. Exact priority and editor platform matrix TBD. |
| I-09 Q5 optional recovery archive | A canonical directory only; B explicit independently verified optional archive checkpoint; C routine new writable/compressed archive. Benefits/cost/risks and direct/transitive impacts specified §7.1. | Canonical directory A now, B only explicit contingency with owner-selected retention/destination; avoid C. Await owner decision; game archive format unaffected. |
| I-10 Automatic promotion policy boundaries | A auto-promote only eligible compatible fully qualified change under approved policy, audit/log, project/owner notification/rollback; minimizes manual latency while preserving gates. B manually approve breaking/unknown-license/unsupported changes, slower but restricts risk. C unconditional newest/no qualification violates requirements. Down REC-302a/T22 and all affected contract/test/code/dependency pins; up STRAT-04/05/G3/G9; lateral impacted project queues/reports, docs/site/license and rollback. | A with B exception gate (Q6 approved direction), reject C; exact policy eligibility/exception criteria/capabilities need owner review. No actual promotion. |

**Scope review / additional pending choices:** The existing accepted Q1–Q4/Q6, trusted-engine JIT and bounded cache are not re-asked; Q5 remains open. Remaining major product scope decisions are exact mandatory initial hardware/browser/OS targets and thresholds (I-04), exact embedded starter portfolio and independent developer first-change acceptance metric (I-08 and §2.8), and exact checkpoint/push authority details (§7.4; documentation scope authorized, controller verifies exact grant/base/branch). Recommend native Debian/Linux + qualified browser first with explicit target matrix rather than claim untested platforms; broader mandatory targets expand adapters, CI, licenses, release and physical device tests. Recommend first original asteroid source cartridge and one distinct independently qualified reference by W16, expanding portfolio incrementally rather than baking all future games into the MVP; each new game expands profile/ABI, fixtures, packaging and regression blast. Recommend thin embedded VSIX using the same installed executable offline (rather than duplicating a second runtime inside the extension); blast affects CLI/LSP/DAP, install/version compatibility and tooling tests. These options require explicit owner approval when needed; no unapproved decisions treated as authorization.



## 9. Integrated CLI amendment, Draft003

Retain legacy tzniut-ham-0.0.1-cli-help-draft.8.txt as proposed historical manual, not installed help. One versioned typed command graph generates concise root/subcommand help, optional man-level text, Markdown and JSON. No args/help/version side effects; help [-a] [-f text|man|markdown|json] [COMMAND ...]. Explicit actions only, no implicit run/install/network. Exact arguments, options, schemas, exit status, mutation/authorization metadata; root options precede commands, leaf options precede operands, -- terminates options; no abbreviation/implicit streams. Global --data-dir, --format text|json|ndjson, --offline, --verbose; report effective locations.

| Family | Proposed reconciled command graph (all NOT RUN) |
|---|---|
| Root | arcade [--fullscreen or --windowed] [--view MODE] [--quality MODE] explicitly opens native cabinet; serve [--bind ADDRESS] [--port PORT] [--directory DIR] serves embedded app, loopback default; LAN needs explicit policy and is not multiplayer. about, version, paths, help informational. |
| Schema | schema show [-f json] NAME; schema validate NAME FILE. Shape alone not qualification. |
| Authoring | game new -o DIR GAME-ID; check SOURCE; format [--check or -o FILE] HGL-FILE; compile -o FILE SOURCE emits developer-only standard WASM and exact source-map identity; never cartridge member. |
| Runtime | game verify WASM; run [--target TARGET] [--headless] GAME; test [--target TARGET] [--suite SUITE-ID] GAME; replay [--target TARGET] GAME REPLAY-FILE; profile [--target TARGET] [--ticks COUNT] GAME. Explicit admitted runtime, headless not graphics evidence. |
| Inspection | game disassemble [-o FILE] WASM; decompile [-o FILE] WASM authorized standard WASM inspection; not exact source recovery. Legacy custom assemble removed; optional approved WAT helper never alternate cartridge admission. |
| Cartridge | cart pack -o FILE DIR; unpack -o DIR FILE; inspect FILE; scan FILE [FILE ...]; verify FILE; rate FILE; install [--dry-run] FILE; list [--source]; remove [--dry-run] GAME-ID@VERSION; fsck [FILE]; repair -o FILE DAMAGED-FILE. Read-only reports distinct from transactions; embedded records protected; repaired output unadmitted. |
| Trust/review | trust inspect [KEY-ID]; import FILE; revoke KEY-ID; review inspect FILE; approve --key KEY-ID --evidence FILE -o FILE CART-FILE; reject --key KEY-ID --reason TEXT -o FILE CART-FILE. Authorized exact trust decisions; no credential exposure/universal override. |
| Editor/debug | debug [--target TARGET] GAME; lsp --stdio; dap --stdio; ide list; ide IDE modules; ide IDE MODULE status/check/export/install/uninstall. Actual authorized source maps/runtime, explicit IDE/CLI paths/target/identity, offline embedded thin VSIX. Legacy standalone VSIX containing second runtime deferred; explicit local --file validation, dry-run mutation. |
| Export/docs/evidence | export website (--format tar.gz or zip -o FILE, or --directory DIR); export system -o FILE; docs export -o FILE; bench [--target TARGET] [--suite SUITE-ID]; evidence export -o FILE [RUN-ID]. Safe requested extraction/inventory, no private saves/credentials/logs. |

Full option-level metadata incorporates preserved draft.8 then specialist-approved reconciliation and tests; no executable claimed. STDOUT output/help/requested payload or protocol frames only; STDERR diagnostics/progress no secrets; versioned JSON/NDJSON never mixed with decorations or protocol. Exit 0 explicit success (discovery not qualification), 1 validation/verification/test failure, 2 invalid usage, 3 policy/trust denial, 4 I/O/packaging/install failure, 5 internal invariant/fault, 6 missing capability. Batch per-item statuses retained. Required missing execution is not success. Explicit dry-run no writes; syntax and policy errors before execution. No surprise default streams; LSP/DAP explicit stdio only.

### 9.1 Ordered cartridge discovery

Proposed repeatable --cartridge-dir DIR (invocation replaces configured list); authorized ordered persistent host config; documented XDG defaults, installed registry and immutable embedded catalog always visible. Explicit exact file or identity+version+digest/root selection takes precedence, then invocation roots, persisted order, defaults. No implicit working-directory roots or network URLs. Order determines deterministic discovery not trust. Identical digest dedup; equal ID/version with different bytes conflict and fail closed unless explicit qualified candidate selection; never shadow/overwrite built-ins. SemVer order, exact launch/replay pin and provenance. paths and cart list --source expose roots, effective order/revision, warnings, installed/embedded/candidate identity and trust, no secret paths outside grant. Explicit config edit transaction or CLI override; browser uses analogous logical sources, explicit user import and IndexedDB rather than ambient native disk.

Read-only bounded scans (root count/depth/size limits), canonical paths, reject special files, traversal and unauthorized symlinks/access; use same opened bytes/hash for admission, no TOCTOU substitution. No discovery execution/install or automatic download. Only explicit transactional install/remove; never delete external user root contents. Snapshot catalog revision for live sessions; atomic refresh, typed missing/unreadable diagnostics, no cache admission bypass. Proposed exact syntax/output/precedence subject to scoped specification review.

### 9.2 Trace/test delta (all NOT RUN)

Extend STRAT-01/03/05/06, FEAT-04/06-09/11, SPEC-INT-011/014-027/031-033; preserve IDs and allocate atomic new owned nodes after impact review. W11-14 admission/cache, W15 CLI/editor, W16 examples, W17 release; REC-T09a/T13/T14/T16/T17 targeted regressions. REC-T24: command graph exhaustive help parity, no-arg/help/version no writes/net/launch; valid flags/status/schema/stderr/protocol; invalid flags, unsupported capability/policy, output/extraction conflicts and malformed manifests fail closed. REC-T25: exact root arrays/dedup/conflict/pins, permission/path/symlink and bounds denial, offline persistence/reload, stale config/revision, explicit override, protected embedded identities, no implicit run/install, browser import analog, TOCTOU/digest mismatch rejection. REC-T23: gameplay main viewport, minimal HUD, settings hidden until explicit invocation, close/focus/accessibility, input remap and all six supported live render transitions preserve canonical state; reject invalid/stale settings, no unsolicited overlay or accidental effect. Real visual/input/audio witness and target replay, not screenshot alone. All new test IDs proposed, not measured.

## 10. Alpha readiness and continuity stop conditions

Source: independent staged docs/recovery/ContextContinuityReport-0.0.2.md, SHA-256 16b62ff27f6e150f1cfbd48ae047d8611c8c387b8a46d60885b99b122dc650ad. Independently reviewed report: it distinguishes directly compared local delivery and prepared Library readback copies, coordinator and owner testimony, and unknown causes. No recipient-session/platform telemetry, full original export, original timestamps/usage or production parity established. Confidential journal remains private, never public site/sample. Earlier progressively deteriorating context and disappearing/reappearing filesystem are owner observations; cognitive-deterioration analogy not scientific diagnosis, no claim of actual AI illness, deletion/remount or proven cause. Current link-access report distinct from prior symptoms; no recipient-side trace or reproduction.

Draft002 Markdown 121256 bytes on both copies; direct equality PASS, SHA-256 78f9f21a859c63e4179099662e007127915fcd1509f367b5d459780cfee37ea7. PDF delivery 5718704 bytes SHA 8294816f286b2afa75fd12fd4590fec057b1b5cbbab85622d64b591af84a6460; readback 5743718 bytes SHA f0e7c87c55d85b5a1ff486bf86d093cc682c8eaf824d34000002266881724d64, binary equality FAIL. Independently 45/45 extracted page text and 45/45 RGB page renders at 72 dpi byte identical, no content loss detected by these measures. Ordered text digest fd938d4451197626dd193e8a830de8f40b923413a1bab24030d6168c80b9c716, raster digest babef5aca1526a2872e412a8f7d1491ce6b8ab05a0f734bd72903d53cdd7e969. Structural difference cause unverified; annotations, metadata, links, accessibility and other render resolutions not established. Never treat visual equivalence as binary equality.

Controller-reported canonical develop 8b9229b90b40981f4623ce6e41ca65026e8c0ec01d75579aca1e940b14d3766f, tree 258abc5d98a8607e46851c76750451eeb658dbb988f45d0eaf7d1c8d2f4a1db4; branch recovery/0.0.2-alpha created and independently re-read at base, no commit at historical report time. Subsequent controller-confirmed documentation-only commits: first 4f5e25f2b950277b38ca75ef70286dbd167021d28b8f9568cc71bf7cbef44bb7 and second 66ce88967041e42cba6f88a46cb7bf093c8e2fd9a7ce6e998061c8d61f7f27e4; verify exact current tip before further checkpoint. No remote writes by architecture specialist. Implementation BLOCKED: parent preflight rustc/cargo/mise not on PATH; bwrap v0.12.0 unshare-all tested exit 1 NETLINK_ROUTE loopback Operation not permitted. Shared-net fallback is not qualified policy containment; no qualified bwrap isolation or product tests. Separate qualified Linux executor or explicitly approved alternate isolation with positive/negative evidence and pinned tool install grant required before write-capable work. Verify native GPU/audio/input devices, browser and editor adapters, license closure and target/benchmark matrix. Do not falsely claim installed capability or substitute spawning for containment.

At resume: monitor checks exact reference/authority, local durable artifacts, dependency receipts/schema/chain, continuity source availability, policy and tool containment. Compare readback hashes, track encoding divergence, retain immutable artifacts and record source/observation timestamp and unknowns. Missing/stale/hash mismatch/context loss/capability fault triggers freeze of affected work, preserve safe stage, notify owner with decision/blast/recovery options; requalify before resume. No actual automation enabled. Chronicle remains OPEN, append-only; exclude private unrelated material from publication; approved separately identified redacted view only, sealed original preserved. Historical source report local anchor baseline 53 events; latest independently confirmed Chronicle OPEN through sequence 64; no platform-wide certification. Initial safe governance and continuity checkpoints are committed; this full design/visual/templates package is the next independently reviewed documentation increment. No product code yet.

## 11. Approved contract continuity and next checkpoint inventory

Remote base AGENTS.md was subsequently retrieved and differs from both backup copies. Preserve exact owner-approved staged AGENTS.md bytes; addendum for explicit reconciliation rather than silently revise them: remote base documented ASCII newly authored engineering prose/schema metadata, preserving originals exactly; regeneration from actual root with python3 specs/assemble.py and python3 tests/verify_requirements.py after approved requirement changes and verified inputs; commands are historical confirmed text, not presently run/qualified. Remote base attribution rules require GitHub author identity resolved from authenticated repository owner via API and actual Git config recorded-by name/email, plus live .gitmessage metadata; approval is distinct from authorship. Controller alone performs authorized commit, no invented identities. Preserve these applicable requirements pending explicit AGENTS revision decision; existing approved staged AGENTS hash unchanged. Browser-only remote historical scope superseded by owner's explicit expanded scope, not retrospective claim of qualified native product.

| Checkpoint path | Status/role |
|---|---|
| AGENTS.md | user-approved exact staged bytes; initial governance checkpoint |
| docs/references/swarm/ | exact pinned PDF and companion MD, read-only governance |
| docs/recovery/ContextContinuityReport-0.0.2.md | independent OPEN observation, not proven root cause |
| docs/ai-hitl/chronicles/<existing-full-session-id>/ | append-only safe private staged files and manifests, no routine tar |
| docs/arch-design/ArcadeMachine.arch.0.0.2-draft-003.md and .pdf; assets/ | integrated revision and two exact original concept PNGs, verified PDF parity required |
| docs/templates/ | common contract, tier/test/decision/monitor/report templates, original asteroid settings example; audit completeness and scope |
| CONSTITUTION.md, README.md, CHANGELOG.md | scoped candidate project charter, guide and history, controller audits exact baseline and verifies links before promotion |
| specs/strategies/ and specs/engineering.md | owned normative tree and generated view; preserve prior IDs and defer semantic edits/regeneration to authorized scoped increments |

Initial governance checkpoint distinct from design payload; at each transfer independently verify current base/tree, file inventory, exact digests and safe private evidence, then controller commits by approved authorization. Version 0.0.1 historic release only if exact source/production link substantiated, otherwise UNKNOWN. Draft001 and Draft002 immutable review history; Draft003 integrates newer decision, not release. Alpha version 0.0.2 candidate only. Preserve actual separate version history, no fabricated webpage. All W00-W17 ordered dependency gates retained. W00 documentation underway; W01 evidence sources and W02 charter/SSOT reconciliation need accepted input/authority; W03 trace and tools qualification BLOCKED by environment, so W04+ code not READY. Later product tests, deployment, operational site/schedule all NOT RUN.

**End of integrated Draft003.** Frederick Bloom, copyright 2026. No implementation or product test execution claimed.
