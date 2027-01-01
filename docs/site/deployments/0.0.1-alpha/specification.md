# HAM runtime development specification

Status: normative design baseline; not all requirements are implemented or qualified in the prototype.

# Hanaden Arcade Machine — 0.0.1 Engineering Specification

**Snapshot:** 001 · **Status:** owner-approved strategic direction; exact specification candidate pending owner acceptance; no implementation or production release  
**Date:** 2026-12-29 · **Owner:** Frederick Bloom  
**Copyright:** © 2026 Frederick Bloom (copyrightable material owned by Frederick Bloom)  
**Official project and cartridge licensing:** AGPL-3.0-only  
**Proposed repository:** `hanaden-arcade-machine`  
**Reference projects:** Praxis and Adaptive AI Workforce; read-only.

## 0. How to use this package

This document is the self-contained **candidate engineering baseline for HAM 0.0.1**; authoritative only upon exact candidate acceptance. It records the evolved project direction, not a claim that the arcade, cartridges, toolchain or automated workforce has already been implemented. It is a standalone reference for a new engineer or Codex session; prior conversation is non-normative after adoption of this baseline. The owner can amend the baseline through reviewed revisions. The companion handoff, trace inventory and machine-readable structural verification are convenience projections of this document. Neither a generated test vector nor a passing documentation check constitutes an executed product test.

**Normative language:** MUST/SHALL means mandatory for the stated release scope; SHOULD means a default that may be changed by an approved ADR; MAY means optional. A feature described as a future milestone is not silently a working 0.0.1 capability. All mandatory obligations must be allocated to a milestone and independently qualified before a release claims them.

**Build objective:** Produce a fully functional, portable, colorful, modern, native-first arcade machine with independently installable original game cartridges and a browser-compatible counterpart. It must remain usable without internet access, support live graphics and game-configuration changes, and be capable of exporting the specifications, source, tests, provenance and build materials needed for independent reconstruction. The architecture itself must support continuous, controlled micro-delivery and serve as a proving ground for the separately governed Praxis and Adaptive AI Workforce projects.

### Navigation
- [Strategic intent and scope](#1-strategic-intent-and-scope)
- [Traceability architecture](#2-traceability-architecture)
- [Product and player experience](#3-product-and-player-experience)
- [Cartridge portfolio and reference vertical slices](#4-cartridge-portfolio-and-reference-vertical-slices)
- [Runtime engineering](#5-runtime-engineering)
- [Cartridges and security](#6-cartridges-and-security)
- [Governance and engineering delivery](#7-governance-and-engineering-delivery)
- [Cross-cutting acceptance and qualification](#8-cross-cutting-acceptance-and-qualification)
- [Decision register and next action](#9-decision-register-and-next-action)
- [System lessons and retrospective evidence](#10-system-lessons-and-retrospective-evidence)
- [Toolchain provisioning and RTK agent command policy](#11-toolchain-provisioning-and-rtk-agent-command-policy)

## 1. Strategic intent and scope

| ID | Strategic intent and observable outcome |
|---|---|
| HAM-STRAT-01 | Deliver a genuinely playable, extensible arcade whose primary native runtime and browser-compatible runtime share the same portable game contracts. |
| HAM-STRAT-02 | Preserve player freedom: select, play, configure, switch views/rules, compete or play assisted, and play offline with accessible controls. |
| HAM-STRAT-03 | Make every official release independently understandable, maintainable, auditable, reconstructable and distributable without reliance on a proprietary online service. |
| HAM-STRAT-04 | Demonstrate a specification-driven, continuously verified product development process and return evidence-based improvement proposals to the read-only reference projects. |
| HAM-STRAT-05 | Protect game and platform integrity while enabling a diverse lawful, open-source cartridge ecosystem. |
| HAM-STRAT-06 | Maintain open collaborative development, attribution, independent distribution and strong network copyleft for official products. |

### Drivers and motivators

A driver is a persistent deficit or risk; a motivator is a contextual response with an observation. These are linked, not simply a sequential checklist. Architecture and features constrain behavior; specifications own testable invariants; tests supply executable evidence. A test can cover multiple requirements and a requirement can require multiple tests.

| Driver | Deficit | Motivator | Response and feedback | Strategy |
|---|---|---|---|---|
| HAM-DRIV-01 | Device fragmentation makes games inaccessible. | HAM-MOTI-01 | Shared simulation and portable host contract; measure platform parity and capability qualification. | 01,02 |
| HAM-DRIV-02 | Visual mode changes commonly restart or corrupt sessions. | HAM-MOTI-02 | Canonical state separated from renderers; measure state equality at transitions. | 01,02 |
| HAM-DRIV-03 | Players have different abilities, controls and screen sizes. | HAM-MOTI-03 | Runtime input, graphics and assistance configuration; measure accessibility and gameplay viewport. | 02 |
| HAM-DRIV-04 | A network outage or discontinued service can render apps unusable. | HAM-MOTI-04 | Provision offline artifacts, local data and no mandatory service; verify disconnected operation. | 01,03 |
| HAM-DRIV-05 | Third-party packages may be malformed, unsafe or incompatible. | HAM-MOTI-05 | Validate, qualify, isolate and quarantine; measure denial and recovery behavior. | 05 |
| HAM-DRIV-06 | Loss of chat context, source or generated binaries destroys reproducibility. | HAM-MOTI-06 | Self-contained export, independent reconstruction and dual-checksum evidence. | 03,04 |
| HAM-DRIV-07 | Individually passing components can fail when composed. | HAM-MOTI-07 | Contract-first micro-TDD, recursive suite rollup and independent composition testing. | 04 |
| HAM-DRIV-08 | Uncontrolled delegation consumes authority, money, time or quality. | HAM-MOTI-08 | Bounded recursive assignments, evidence-based resource choice and independent acceptance. | 04,05 |
| HAM-DRIV-09 | Proprietary forks and untracked redistribution undermine open stewardship. | HAM-MOTI-09 | AGPL-3.0-only official releases, third-party license checks and attributed source distribution. | 05,06 |
| HAM-DRIV-10 | Device stores impose platform-specific loading, signing and distribution restrictions. | HAM-MOTI-10 | Qualify each distribution channel; document unavailable capabilities rather than misclaim parity. | 01,05,06 |

### Scope boundaries

**In scope:** native Rust engine; browser/WASM counterpart; Linux/macOS/Windows; Android/iOS/iPadOS; Chrome, Firefox and Safari where supported, including Chrome/Firefox on iOS; common cartridge ABI; genuine 2D and 3D rendering; true 3D gameplay where supported; live difficulty and assistance; customizable controls; local and online multiplayer adapters; persistent scores and saves; searchable cartridge library; SDK and Studio; security/repair tooling; self-export; documentation and test evidence.

**Out of scope unless approved:** reproduction or bundled distribution of proprietary games, trademarks as product branding, protected artwork/levels/audio; mandatory external service/account, centralized telemetry, monetization or ad network; unrestricted execution of arbitrary native third-party code; bypassing applicable platform signing, store, security or distribution protections; changing Praxis, UTCRS or Workforce repositories; publishing to GitHub or registries without authorization.

**Original game policy:** Classic games are genre references, not assets or implementation specifications. Official HAM cartridges must use original code, art, levels, models and sound or properly licensed materials. The named commercial games are not promised as bundled recreations. A separate authorized-content import or emulator profile would require its own rights, compatibility and security qualification; it would not automatically satisfy native live 2D/3D transitions.

## 2. Traceability architecture

Architecture IDs identify responsibilities, not a mandated one-crate-per-ID implementation. Feature IDs describe observable capabilities. Every atomic SPEC has at least one concrete test vector with input and expected result; a machine-readable trace registry and reverse-indexed evidence links are maintained as part of the repository.

| ARCH | Responsibility | FEAT | Observable feature | MOTI |
|---|---|---|---|---|
| HAM-ARCH-01 | Shared engine, canonical simulation, platform contract | HAM-FEAT-01 | Cross-platform native and web gameplay | 01,02,04,10 |
| HAM-ARCH-02 | Render adapters, camera, 2D/3D representation | HAM-FEAT-02 | Live 2D/3D without restart; independent gameplay profile | 02,03 |
| HAM-ARCH-03 | Input, orientation, audio and accessibility | HAM-FEAT-03 | Touch, trackball, joystick, IJKM, keyboard and gamepad | 01,03 |
| HAM-ARCH-04 | Catalog, session/profile, persistence and score integrity | HAM-FEAT-04 | Select and play games; save/replay; scores and assistance | 02,03,04 |
| HAM-ARCH-05 | Transport, session authority and synchronization | HAM-FEAT-05 | Same-device, LAN, internet and self-hosted play | 01,02,04 |
| HAM-ARCH-06 | Cartridge manifest, API/ABI, registry and runtime | HAM-FEAT-06 | Install and run independent portable cartridges | 01,05,09 |
| HAM-ARCH-07 | Validation, security sandbox, license and trust | HAM-FEAT-07 | Reject unsafe code/packages; report evidence | 05,09,10 |
| HAM-ARCH-08 | Studio, SDK and native development tools | HAM-FEAT-08 | Create, build, test, debug, inspect, repair, migrate | 05,06,07 |
| HAM-ARCH-09 | Export, artifact integrity and reproducibility | HAM-FEAT-09 | Self-export, offline rebuild and reconstruction | 04,06,09 |
| HAM-ARCH-10 | Governance, orchestrator, trace and suite evidence | HAM-FEAT-10 | Recursive micro-TDD, delegation and independent qualification | 07,08 |
| HAM-ARCH-11 | Platform build, packaging and release gates | HAM-FEAT-11 | Qualified mobile, desktop, browser distribution | 01,04,10 |
| HAM-ARCH-12 | Original gameplay and variant contracts | HAM-FEAT-12 | Diverse selectable games/collections; rules live as declared | 02,03,09 |

```mermaid
flowchart TD
    S[STRAT: strategic intent] --> D[DRIV: deficit]
    D --> M[MOTI: contextual response]
    M --> F[FEAT: observable capability]
    M --> A[ARCH: responsibility]
    F <--> A
    F --> P[SPEC: atomic behavior]
    A --> P
    P --> T[TEST: input and expected observation]
    T --> E[Evidence: actual observed result]
    E --> R[Independent acceptance and release gate]
    E -. feedback .-> M
```

This graph and the textual contracts are authoritative together. An executable FSM subset can be generated from a qualified syntax, but neither arbitrary Mermaid nor prose alone is assumed to compile into working code. Machine-executable specifications and code/test generation must prove their own correctness.

## 3. Product and player experience

### 3.1 Library and gameplay shell

HAM's main page is designed for fast selection, not decorative empty space. A concise list view is equally important as a large gallery; both use the same registry. The library can be searched and sorted by title, genre, collections, ratings/difficulty, supported controls, local/remote multiplayer, 2D and 3D capabilities, accessibility, favorite, recently played, version and compatibility. A cartridge may belong to several categories. Search, sort and filters are independent and retain selection. Installed, available, incompatible and quarantined entries are clearly differentiated. No hidden network dependency is needed to enumerate locally installed cartridges.

While playing, the canvas is the main use of the available screen. An unobtrusive retractable toolbar provides pause, resume, exit, player selection, render mode, game rules, movement mode, difficulty, assistance, sound, controls, help and full-screen. The player can change intentionally supported settings during play; unauthorized multiplayer mutations are rejected explicitly. Settings overlays must not obscure critical controls; portrait and landscape work without resetting the simulation. A large-screen cabinet mode and touch layouts are separate presentation profiles, not separate games.

```mermaid
flowchart LR
    L[Game list and gallery] --> S[Select cartridge and profile]
    S --> P[Play]
    P <--> C[Compact live controls]
    P --> R[Save replay scores]
    L --> D[Downloads and developer center]
    D --> I[Import validate repair]
    D --> E[Export runtime cartridge spec source evidence]
    I --> L
```

### 3.2 Player-visible requirements and acceptance vectors

| SPEC | SHALL | Input / test | Expected observation |
|---|---|---|---|
| HAM-SPEC-UX-001 | Provide compact list and visual gallery from the same versioned catalog. | TEST-UX-001: install two cards, search a common attribute, toggle view, sort title. | Same matching IDs, order and selection across views; no unintended duplicate. |
| HAM-SPEC-UX-002 | Keep game selection independent of graphics and current device orientation. | TEST-UX-002: select a cartridge, rotate twice, resume. | Same cartridge and profile, responsive view, no new session unless requested. |
| HAM-SPEC-UX-003 | Expose a compact runtime control surface with pause/resume, render, difficulty, assistance and supported rules. | TEST-UX-003: open settings in play; apply difficulty and close. | Effective difficulty changes at next declared simulation boundary; active game not reset. |
| HAM-SPEC-UX-004 | Remember player preference per cartridge; default first run to 2D. | TEST-UX-004: fresh profile, start, change to 3D, close and reopen. | First startup 2D; next startup last successfully used mode, if supported; no corrupted preference after a failed initialization. |
| HAM-SPEC-UX-005 | Expose offline documentation, source/specification and evidence export on every qualified host. Offer import, install, diagnostics, safe validation, non-destructive repair and help where qualified; explain any platform restriction and approved desktop route for unavailable advanced functions. | TEST-UX-005: disconnect network after provision, open developer center and export package. | Actual local package bytes available on every qualified host including mobile; blocked repair/import/debug paths report capability reason and actionable desktop route; safe local repair passes where claimed. |
| HAM-SPEC-UX-006 | Support kiosk/cabinet profile without requiring physical coin input; optional coin simulation is local and valueless. | TEST-UX-006: start kiosk, attach supported arcade controls, remap input. | Full-screen gameplay and remapped input; no monetary mechanism. |
| HAM-SPEC-UX-007 | Preserve user control of local data via export/import, reset and explicit deletion. | TEST-UX-007: export profile, import into clean compatible host. | Matching allowed settings/saves/scores; invalid data is rejected without losing original. |
| HAM-SPEC-UX-008 | Keep accessibility and normal controls independent from score assistance flags unless gameplay changes. | TEST-UX-008: change font, display contrast and control position; then increase lives. | Cosmetic settings do not mark assisted; extra lives do. |
| HAM-SPEC-UX-009 | Support language-ready UI strings, contrast, reduced motion, audio settings and keyboard navigation. | TEST-UX-009: keyboard-only navigate catalog, set reduced motion, mute. | No inaccessible required input; settings effective and persist. |
| HAM-SPEC-UX-010 | As a policy, respect user choice of offline/no-telemetry mode and do not require external account. | TEST-UX-010: clean provisioned profile, block external DNS and network, launch and play. | Installed game playable with zero required external traffic, no forced sign-in. |

### 3.3 Scoring classification

Classifications are independent fields, not a single ambiguous label: rules profile, difficulty regime, assistance policy, world movement mode, session type, cartridge version, and player identity. Rendering mode is a preference rather than a competitive classification unless a cartridge's independently verified rules show an advantage. Fixed competitive play is not retroactively reclassified into a better category by restoring settings. Difficulty transitions, cheats and rules-profile transitions are recorded as events. Local scores do not claim tamper-proof global rankings; hosted competitive scores require an authoritative verified server or replay-validation evidence. Assisted and sandbox scores are preserved as separate leaderboards. User profiles remain local by default.

## 4. Cartridge portfolio and reference vertical slices

### 4.1 Planned collections

These names are working titles for original cartridges. They are NOT recreations of named commercial games, and a title/asset licensing review remains required before public release. Shared gallery categories can overlap. 2D and 3D views are both mandatory for official HAM cartridges. Genuine spatial movement is declared where meaningful; not every quiz or planar puzzle gains arbitrary 3D rules.

| Collection | Candidate original cartridges and distinguishing mechanics |
|---|---|
| Asteroid and deep space | Asteroid Belt (classic/deluxe/modern original rule profiles), Gravity Well (orbital navigation), Deep Space Rescue (rescue missions), Orbital Defender (resource protection), Starship Survival (endless hazards). |
| Space combat | Star Squadron (formations and original enemy AI), Alien Armada (multi-direction waves), Galactic Assault (campaign operations), Fleet Commander (fleet tactics), Planetary Defense (fictional defensive scenarios). |
| Racing | Street Circuit (track racing), Rally Expedition (terrain and route strategy), Turbo Hover Racing (anti-gravity), Combat Racers (arena obstacles/power-ups), Grand Prix (tournament and tuning). |
| Defense and targeting | City Shield (fictional city protection from incoming threats, original game), Meteor Defense (timed hazard interception), Orbital Interceptor (space station defense). |
| Classic-style adventure | Fortress Escape (original tactical stealth/infiltration), Vault Runner (original platform puzzle and treasure), Subterranean (original digging and exploration), Photon Riders (original energy-trail survival arena), Labyrinth Explorer (procedural maze). |
| Modern genres | Skybound (3D platform exploration), Quantum Pinball (physics), Puzzle Foundry (logic), Quiz Expedition (trivia), cooperative survival, tower defense, sports and strategy. |

**Initial colloquial references:** The user mentioned Galaga, Space Invaders, Dig Dug, Lode Runner, Castle Wolfenstein, Tron light cycles, Asteroids/Asteroids Deluxe and Missile Command, plus newer console genres. These references establish genre breadth, not authorization to copy a commercial game. Asteroid Belt will provide one cartridge with live **Classic / Deluxe / Modern** profiles using wholly original mechanics and presentation.

### 4.2 Asteroid Belt reference contract

Asteroid Belt is the initial vertical slice. A player navigates an original procedurally seeded field, manages speed and energy, interacts with hazards and earns points by completing original objectives. The rule profiles are original: Classic emphasizes simple planar momentum and time-based goals; Deluxe adds independent hazard/energy and mission variations; Modern adds optional spatial gameplay and larger environments. Precise scoring and balancing are allocated to dedicated cartridge specifications before coding.

Rules, graphics mode and movement are independent settings. An actual 3D camera/mesh scene may show the same planar physics, and a 2D view of a spatial world must preserve depth in simulation rather than silently flattening it. Planar-to-spatial or reverse transitions have explicit per-cartridge migration rules, recorded event identity and score classification. The transition is atomic at a simulation boundary; if no valid migration exists, report the reason without modifying state. A mode switch cannot silently discard lives, progress or saved state. Default initial view is 2D; the last successful view persists per player/cartridge.

| SPEC | SHALL | Test input | Expected observation |
|---|---|---|---|
| HAM-SPEC-GAME-001 | Every official cartridge provides a declared 2D view and genuine perspective-capable 3D renderer with original assets. | TEST-GAME-001: enumerate manifest, load both modes on two qualified hosts. | Valid 2D and 3D frame, shared state identity, verified rights/provenance records. |
| HAM-SPEC-GAME-002 | Asteroid Belt is one cartridge with three original rules profiles and a live profile switch. | TEST-GAME-002: seed=42, play 120 ticks in Classic, request Deluxe, then Modern. | Cartridge/session ID same; valid migration at tick boundary; life/progress retained; mixed-profile score categorized. |
| HAM-SPEC-GAME-003 | Profile switches and renderer changes are independent. | TEST-GAME-003: at fixed tick, switch 2D→3D with Classic unchanged; request Deluxe separately. | Rendering alone cannot change game-rule ID or state hash; Deluxe change emits rule event. |
| HAM-SPEC-GAME-004 | Support actual spatial gameplay on suitable cartridges and a deterministic conversion policy when moving between worlds. | TEST-GAME-004: enable spatial mode, move along additional axis, toggle render 2D. | Position remains three-dimensional; depth is represented or indicated in 2D; no invisible state mutation. |
| HAM-SPEC-GAME-005 | A rejected incompatible migration leaves state intact. | TEST-GAME-005: submit unsupported rule/movement transition on a snapshot. | Explicit diagnostic, original state and score unchanged. |
| HAM-SPEC-GAME-006 | Different games use their declared preferred controls without hardwiring hardware. | TEST-GAME-006: run Asteroid Belt, Street Circuit, City Shield using keyboard and touch profiles. | Declared actions and valid input mapping; same invariant outcomes for equivalent input. |
| HAM-SPEC-GAME-007 | Cartridge code, content and documentation carry source and asset provenance. | TEST-GAME-007: introduce unknown-rights asset into official release fixture. | Packaging/release gate rejects or quarantines; missing provenance is not marked approved. |

### 4.3 Expansion order

Do not build dozens of unqualified games in parallel against an unstable ABI. First qualify Asteroid Belt; then independently deliver Street Circuit and City Shield (different physics/input/camera patterns). Include three as the first reference suite. Expand collection by continuous approved cartridge micro-releases, eventually covering at least eight to twelve fully playable original cartridges. The canonical 0.0.1 release inventory and requirement completion must be stated precisely; no production release is called complete until the release scope is dependency-complete, tested and separately authorized. The broader catalog is a planned backlog rather than a claim of present implementation.

## 5. Runtime engineering

### Architectural intent and boundaries

**STRAT-RUN-01:** Deliver a genuinely native flagship arcade with equivalent playable browser and mobile editions, rather than a website masquerading as a native application. **DRIV-RUN-01:** Device heterogeneity, offline use, portable cartridges, low-latency rendering and independent rebuilds make a single operating-system-specific implementation or network-only service insufficient. **MOTI-RUN-01:** Share a platform-neutral, deterministic-as-qualified simulation and stable contracts while independently adapting platform services. **ARCH-RUN-01:** Rust-first native host + Rust/WASM browser host, with one versioned cartridge ABI. The platform adapter owns GPU, display, input, audio, monotonic clocks, persistence and network integration; the game-rule core owns simulation state. Cartridges are portable executable components, not arbitrary native dynamic libraries, web pages or unrestricted scripts.

| Feature ID | Observable capability | Allocating architecture |
|---|---|---|
| HAM-FEAT-RUN-01 | Start fully native or browser runtime, enumerate and play installed compatible cartridges | HAM-ARCH-CORE, HOST, CART |
| HAM-FEAT-REN-01 | Genuine 2D and perspective 3D rendering with live view transitions | HAM-ARCH-RENDER, CORE |
| HAM-FEAT-INP-01 | Device-independent and reconfigurable simultaneous player input | HAM-ARCH-INPUT |
| HAM-FEAT-DSP-01 | Phone, tablet, desktop and cabinet display/layout capabilities | HAM-ARCH-HOST, RENDER |
| HAM-FEAT-STA-01 | Persistent profiles, settings, saves, scores, checkpoints and replay | HAM-ARCH-STATE |
| HAM-FEAT-NET-01 | Single player and multiplayer, from shared device to optional self-hosted internet sessions | HAM-ARCH-NET, CORE |
| HAM-FEAT-RUN-02 | Portable offline distribution, launch, diagnostic and compatibility reports | HAM-ARCH-BUILD, HOST |

```mermaid
flowchart TD
  subgraph source["Platform-neutral Rust source"]
    C["Contracts / types / schemas"] --> E["Fixed-step engine and simulation"]
    C --> K["Cartridge SDK and portable ABI"]
    E --> P["Platform service ports"]
    K --> W["Versioned WASM cartridge module"]
  end
  P --> N["Native host: Rust machine code"]
  P --> B["Browser host: Rust compiled to WASM"]
  N --> R["Restricted embedded cartridge executor"]
  B --> V["Restricted browser cartridge executor"]
  W --> R
  W --> V
  N --> GPU["Native GPU, display, input, storage, audio, networking"]
  B --> WEB["Browser GPU, browser APIs, IndexedDB, service worker"]
  N -.-> D["Desktop and mobile packaging adapters"]
  B -.-> PW["Offline PWA and static web distribution"]
```

A native host is compiled to target machine code. It does not require a browser, Java virtual machine or HTTP server to play local games. It may embed an independently qualified WASM implementation to run cartridge modules. A web host executes Rust/WASM inside the existing browser; browser integration code is deliberately thin and MUST NOT maintain a second version of game rules. The optional standalone server supports local serving of the web distribution, network signaling/session management, tooling or authoritative multiplayer; it is not mandatory to launch native single-player. Native and browser builds share actual game rules and interchange formats, but have separate platform qualification records. A Rust engine or WASM module does not by itself guarantee deterministic behavior, performance, safety or compatibility.


**Root trace reconciliation:** Runtime-local STRAT-RUN-01/DRIV-RUN-01/MOTI-RUN-01/ARCH-RUN-01 and component IDs are subordinate descriptions under the canonical graph in §2, not separate unregistered root requirements. HAM-FEAT-RUN-01 → HAM-FEAT-01,06; REN → 02; INP → 03; DSP → 03,02; STA → 04; NET → 05; RUN-02 → 11,09. Architecture aliases CORE/HOST/CART/RENDER/INPUT/STATE/NET/BUILD correspond respectively to HAM-ARCH-01/01+11/06/02/03/04/05/11+09. The canonical machine-readable spec index uses root identities with these subordinate descriptions retained.

### Contract-first workspace allocation

Proposed package names below are a buildable decomposition, not evidence that crates exist. Consumer-owned mocks, fixtures and contract crates precede implementation. Avoid dependency cycles and blanket imports of concrete providers; composition roots select implementations. Define shared records, API versioning, typed errors, capability negotiation and invariants before implementation. For independently compiled cartridges, compile Rust source against SDK traits internally and expose a versioned, language-neutral ABI at the boundary; Rust trait-object layout is not the portable ABI.

| Logical package | Contract responsibility / implementation target |
|---|---|
| `ham-core-api`, `ham-core` | Identifiers, input/events, clocks, result types, engine lifecycle, deterministic tick orchestration |
| `ham-cartridge-api`, `ham-cartridge-runtime` | Manifest/API/ABI boundary, memory and capability negotiation, cartridge executor adapter; cartridge package validation in a separate component |
| `ham-scene-api`, `ham-render-2d`, `ham-render-3d` | Read-only scene snapshots and validated render resource/command contracts; two native rendering paths with browser implementations |
| `ham-physics-api`, `ham-physics` | Predictable stepping, collision/query contract; canonical world coordinate model |
| `ham-input-api`, `ham-input` | Logical actions, axes, device mapper/calibrator, per-player bindings and touch overlay |
| `ham-display-api`, `ham-display` | Viewport/safe areas/orientation, fullscreen, quality and layout negotiation |
| `ham-storage-api`, `ham-storage-native`, `ham-storage-web` | Transactional game/profile/cartridge state, import/export, IndexedDB/browser storage or native filesystem/database adapters |
| `ham-network-api`, `ham-network` | Local/shared/LAN/online transport abstraction, sync and session lifecycle; test transport and provider replaceable |
| `ham-audio-api`, `ham-audio` | Sound-event, mixing, spatial/audio-device and accessibility contract; host adapters |
| `ham-native`, `ham-web`, `ham-mobile` | Thin composition roots, OS-specific interfaces and packaging. Android/iOS glue remains confined here, never duplicates simulation. Split package if target needs independent dependencies. |
| `ham-server`, `ham-cli`, `ham-xtask` | Optional server, runtime and SDK command surface, deterministic packaging/verification automation |

Dependencies are pinned independently for native and WASM where target functionality differs. Baseline technology candidates (not unqualified dependency selections): native GPU abstraction capable of Metal/Vulkan/D3D and browser-compatible graphics providers; WebGL2 baseline with optional WebGPU acceleration. Candidate 2D/3D renderers and cartridge execution backend MUST undergo platform capability, license, supply-chain, load and conformance evaluation before dependency lock. On iOS select a policy-compliant execution backend without reliance on unsupported JIT privileges; a restricted interpreter or an approved embedded execution strategy is a qualification candidate, not a promise of acceptance.

### Canonical world, visual modes, live changes

The game-rule model maintains one authoritative, versioned `GameState`, stable game/entity identities, seed and tick, positions, velocities, score, lives, timers, AI states and metadata. 2D/3D renderers consume immutable frame snapshots or bounded command buffers; they cannot mutate gameplay state. Stable coordinates MUST represent genuine 3D world state when the cartridge provides spatial movement; a 2D projection MUST NOT flatten, overwrite or discard world depth. Distinguish four orthogonal concepts: display view (2D/3D), world movement (planar/spatial), gameplay rules profile (Classic/Deluxe/Modern where supported), skill/accessibility/assist policy. All official cartridges offer both 2D and genuine perspective 3D and dynamically toggle view. Spatial movement is an additional supported capability, with constraints declared by each cartridge. For planar games, 3D mode still provides real geometry, depth, perspective, lighting, camera and corresponding assets without artificially granting movement in the third dimension. View toggle is personal even in same multiplayer game; changing authoritative rules/difficulty/world motion is governed by shared session permissions and a cartridge-defined migration oracle.

```mermaid
stateDiagram-v2
  [*] --> Playing2D: first launch or last mode unavailable
  [*] --> Playing3D: saved 3D mode and capable device
  Playing2D --> Transition: request view 3D
  Playing3D --> Transition: request view 2D
  Transition --> Playing2D: target ready, or safe fallback
  Transition --> Playing3D: target ready
  Transition --> Playing2D: failure when last good mode is 2D
  Transition --> Playing3D: failure when last good mode is 3D and still usable
```

On a view request, capture the authoritative state at one simulation boundary; allocate/validate target resources, switch render adapters atomically at a frame boundary, and persist the last successfully committed mode. If target initialization fails, preserve working view or fall back to 2D with an explicit diagnostic. Rendering-only changes never require a session restart; compare canonical state at the *same* simulation tick, excluding personal view settings and diagnostic timestamps. For rule/movement/skill/cheat changes, validate the target profile and migration preconditions; apply at a deterministic tick boundary, commit new state only on success, record event and preserve state/score/lives where compatible. For a mixed rule profile run, record ordered profile transitions and classify separately from unmodified competitive play. If a migration cannot preserve required state, reject it transparently; do not silently reset the player or substitute different rules. For first use, default to 2D. On subsequent launches choose that player/cartridge's last successful mode, honoring device capability. Graphics quality adjustments change presentation only unless explicitly declared gameplay actions; native and browser profiles expose the same game behavior.

### Input and compact adaptive interface

Use logical actions (`MoveAxis`, `AimAxis`, `Fire`, `Action`, `Brake`, `Thrust`, `Pause`, etc.), with declared semantics, range, dead zone, calibration, repeat and ownership. Each cartridge describes required/preferred actions and control layouts; host selects best available controls without locking the player into handset-specific input. Classic Apple II-style mapping: I up, J left, K right, M down, Space action/fire; cursor arrows and WASD profiles are available and remappable. Resolve conflicts by player and action, not by hard-coded keys in cartridges. Support keyboard, cursor arrows, mouse/physical trackball, relative trackball emulation where available, gamepad, joystick, directional pad, analog steering, virtual trackball/joystick, simultaneous multitouch, gestures and physical cabinet bindings. Detect disconnects and clear stuck input; permit hot-switch and calibration without resetting simulation. Prevent UI's interaction with game canvas from causing unintended browser scroll/zoom/selection while preserving accessibility and OS/system controls. Simultaneous move/aim/fire and independent player assignments are obligatory conformance exercises. Only request necessary OS/browser permissions.

Provide a concise text list and optional visual gallery with search, sort (title, genre, attributes, recent, player favorites/high scores) and filters (2D/3D, multiplayer, controller, license, capability, offline readiness), with independently versioned cartridge directory metadata. During play, show essential HUD, lives/score, and a compact control drawer; live view, skill and assist settings remain accessible. Maximize playable rectangle with safe areas, portrait and landscape layouts, collapse/hide nonessential navigation, optimize for small touch screens and external controllers, allow repositioning/scaling/transparency and left/right hand layouts. Preserve game state when screen dimensions, orientation or fullscreen status change. Fullscreen and immersive mode are optional platform capabilities: simulate fullscreen layout if OS restrictions deny permission. The arcade MUST distinguish unsupported hardware and feature restrictions from malfunction; report them via UI and `doctor` output. Accessibility profiles include remapping, keyboard-accessible menus, visible focus, configurable contrast, larger text/buttons, reduced motion/flashing, non-audio cue equivalents, sound controls and haptic availability. No essential information relies solely on color or audio.

### Persistence, offline integrity and scores

Use local persistence as authority when no network exists. Platform adapter writes versioned game state, settings, high scores, install registry and replay/checkpoint records atomically with integrity checks. Restore only valid compatible schema; migrate copy-on-write from older qualified versions, retain previous valid snapshot, report failed migration. A browser uses IndexedDB or equivalent appropriate store, offline cache/service worker when served over qualified secure context (HTTPS/localhost), and explicit user-data export/restore to mitigate quota eviction; never promise indefinite persistence by a browser. A native build uses qualified application storage locations and filesystem/database adapters; always retains independent portable export formats. No vendor account, network license check, CDN, remote fonts, telemetry, asset retrieval, or developer cloud service is required to launch an installed offline-capable game. Optional services are opt-in and do not change local behavior. Source, specifications, assets and dependency materials are distributed or exportable for reconstruction according to release contract.

High scores retain cartridge/game/rules/profile and version, player ID or chosen local pseudonym, game mode, assist events, timestamp and replay identity if available. Separate standard fixed difficulty, adaptive difficulty, assisted (increased lives/health, invincibility, altered speed, etc.), mixed rule profile and unrestricted sandbox play. Any disqualifying assistance or rules/difficulty transition is sticky for the whole run; undoing the adjustment does not restore fixed competitive eligibility (HAM-SPEC-QUAL-011). Never misrepresent scores as verified competitive across devices unless there is an independently qualified authoritative multiplayer/score-verification mechanism. Local cheating features are intentional, not hidden, and MUST be declared/authorized by cartridge and session; playing alone allows supported assistance at runtime. Competitive hosts can disable assists per published rules; cooperative/private sessions may permit them. Difficulty level changes record deterministic policy/event at chosen boundary; optional adaptive difficulty is transparent and configurable. Replay records seed, snapshot compatibility, canonical player action sequence and authoritative gameplay parameter transitions; do not use renderer timestamps as simulation inputs.

### Multiplayer and synchronization

A single-player game needs no connection. Shared-screen/split-screen local multiplayer uses separate player/action IDs and device profiles. LAN sessions require only a reachable local network and an available host (not internet, mandatory central infrastructure, or remote authentication); optional hosted services are explicitly separable. Internet sessions support host/client or peer data exchange with signaling/rendezvous and relay when necessary, with dedicated self-hosted server as an optional adapter. Browser networking limitations prohibit assuming raw listening sockets; qualify browser-to-browser and browser-to-native transport through compatible session adapters, negotiate connection details without requiring a proprietary service. Local sessions can use a native/optional local service, and peer establishment may still need an out-of-band signaling path. Don’t advertise decentralized connectivity as universally available through NAT/firewalls. Host/designed authority validates participant actions, ticks, rules and permitted assistance; reject unauthorized mutation and replay duplicates; remote players with different personal 2D/3D views receive the same authoritative world state. Join handshake validates game ID, cartridge version/digest, protocol/ABI/state schema and permitted feature profile. Mismatch cannot enter an authoritative session; offer a compatible qualified cartridge only through explicit consent and validated installation. Retain disconnect/resync behavior bounded by contract; preserve session state and replay consistency. Network latency handling and rollback/lockstep versus authoritative snapshot interpolation selected per cartridge by measured requirements; native and web engines must interoperate wherever the mode is claimed.

### Audio, performance and resource controls

Audio is a local host capability, with event-driven cues synchronized to game ticks, individual effects/music/voice and total volume/mute controls, spatial rendering in 3D where supported, and non-audio cue alternatives. Only original or authorized assets and material complying with their licenses are included; no dependent network-streamed soundtrack or protected music reconstruction. Pause/suspend/interruption behavior stops or attenuates audio and resumes without stale overlapping cues. Host render/input and test instrumentation collect frame duration distribution, simulation step latency, input-to-action/display latency, peak/steady memory, startup/cartridge load, network RTT/jitter and battery/thermal effects on representative devices when measurable. Define graphics performance modes (battery saving, balanced, maximum); degrade resolution, detail, lighting, frame cadence rather than breaking game rules. Handle device/graphics loss and memory pressure safely; do not hide skipped frames, overcommit memory or claim benchmark results from design. Proposed initial budgets for approval/measurement: target 60 FPS on reference balanced devices (33.3 ms p95 frame budget on qualified lower-tier 30 FPS mode), p95 input-to-observed-action <= 100 ms under controlled local test; reference hardware/browser/runtime/settings/workload, methodology, sample count and tolerance must accompany the claim. These numeric budgets are proposed engineering baselines, not user-approved measured performance. Qualify both 2D and 3D performance; missed device-specific targets are visible release exceptions, not silently classified as supported.

### Distribution and compatibility qualification

| Target | Native/web artifact and launch | Qualification notes |
|---|---|---|
| Linux (x86-64, ARM64 subject to build matrix) | Native executable/portable `.tar.gz`, menu launcher; optional package | Debian 13 is initial development reference; no mandatory browser or server |
| Windows (x86-64, other architecture documented) | `.exe` native launcher and portable bundle/install package | Native host GPU/input and install verification |
| macOS (Apple Silicon, Intel documented/qualified separately) | `.app` package, signed/notarized as required, terminal executable and portable bundle | Metal-compatible graphics + platform-specific signing |
| Android | Native Android application, APK for permitted direct install, AAB for Play distribution | Rust/NDK build + minimal platform application glue; minimum API tracks rolling support; target API follows distribution requirements |
| iOS/iPadOS | Native approved signed application/archive (as allowed by selected channel) | Xcode/macOS toolchain, signing/provisioning/TestFlight/App Store or other authorized channel; mobile cartridge policy qualification required |
| Browsers | Self-contained `.tar.gz` containing JS/WASM, HTML/CSS, resources, manifest/service worker and launcher/serving instructions; installed PWA where supported | Chrome and Firefox desktop/Android; Safari, Chrome, Firefox iPhone/iPad compatibility as respective platform supports. Browser play without install; PWA installation differences are reported. |

**Rolling support:** current stable major mobile OS plus the preceding three major releases, and report explicit release dates/API values at each release. As of 2026-12-29 the Android matrix is 17/API 37, 16/36, 15/35, 14/34 (official Android 17 release date June 2026); iOS/iPadOS rolling generations based on actual released versions rather than assumed numeric sequence. Each supported device/OS/browser combination and real hardware class must have recorded tested/failed/not exercised status. Use simulators/emulators to expand coverage, but do not substitute them for a designated minimum of physical-device compatibility/performance/touch/controller verification. Use a capability inventory (GPU/API, memory, touch, controller, orientation, browser/version) of supported reference hardware; do not infer universal support across all GPUs of an OS generation. On supported devices, 2D remains the safe playable fallback; official game cartridges' 3D mode is qualified where hardware is capable, with explicit reasons where unavailable. Exclude claims of unsupported browser installation or native platform capability from certification.

The same canonical source revision and portable cartridge ABI support all release targets. Build snapshots include per-target dependency closures, toolchain identity, lockfiles, reproducible-environment instructions, source/material checksums and test evidence. Export complete source, instructions and vendored permitted dependencies for offline reconstruction. Native mobile compilation/signing requires target-specific authorized tooling; `npm`, JVM, Rust compiler or browser not required for native gameplay. Desktop builds may be launched via a menu/double-click or CLI (`ham play`, `ham doctor`, `ham --offline`); browser build may launch from a local trusted HTTP origin via optional provided native launcher, avoiding file-origin limitations. Android/iOS app install signing and store distribution require appropriate external authorizations, credentials, review and licenses. Canonical unsigned artifacts and deterministic archives are separate from platform-signed distribution envelopes, whose timestamp or signing metadata may preclude bytewise equality; verify signed provenance and payload independently. User approval is required for publication; no automatic App Store or GitHub publication. Apple's App Review Guidelines 4.7 and 2.5.2 and Google Play executable-code policies require qualification of dynamically installable cartridges, including indirect API access, content/age/consent/privacy and reporting; no store acceptance or arbitrary self-updating executable-code privileges are presumed. Qualify the explicit store-specific feature profile and document unsupported import paths or pending policy decisions; retain browser-compatible runtime for authorized use without circumventing store rules. Full desktop SDK/debugging/scanning and mobile read-only/export/validation capabilities remain the baseline; mobile implementation of advanced development tooling is separately qualified with explicit capability disclosure, not a gameplay parity waiver. Official developer documentation prior research identified these policy constraints: https://developer.apple.com/app-store/review/guidelines/ and https://support.google.com/googleplay/android-developer/answer/16559646; refresh upon release.

### Runtime acceptance specifications and vectors (design only; not executed)

Each row is an independently testable behavioral SHALL. The vector ID is `HAM-TEST-<same family/number>-A`; test input, observed criteria and exact expected behavior are authoritative design oracles. A conformance harness instruments state at the same tick; real-device adapter cases preserve target OS, browser, runtime, cartridge digest and input fixture. A failure in a mandatory parent/rollup blocks that target release even if individual child tests pass. Proposed performance thresholds are separate provisional gates; approval and measurements are required before certification.

| SPEC ID / requirement (SHALL) | Input / procedure | Required expected result |
|---|---|---|
| HAM-SPEC-RUN-001: Native startup SHALL not depend on a browser, JVM, remote server or installed developer runtime. | Provision native target, close browsers, remove network route and launch installed game from CLI and normal application launcher. | Game selection and actual play succeed; zero required remote requests; no browser or JVM process spawned for local native gameplay. |
| HAM-SPEC-RUN-002: A provisioned web target SHALL operate disconnected. | Load/cache the complete release and one cartridge using qualifying origin; close/reopen while WAN blocked. | Arcade launches, game plays, controls and 2D/3D on capable GPU function, changes persist locally. Offline completeness report identifies any missing optional assets rather than hiding failure. |
| HAM-SPEC-RUN-003: A compatible portable cartridge SHALL use the same standardized ABI on qualified native and web hosts. | Install same signed/digest-pinned cartridge fixture, same supported inputs and seed, and replay 1200 ticks in each. | Both start and produce expected logical results/canonical checkpoint hashes on the declared determinism profile; unsupported ABI returns a typed incompatibility before execution. |
| HAM-SPEC-RUN-004: A host SHALL validate declared runtime and capability requirements before executing an imported cartridge. | Present cartridge needing unavailable required host capability or incompatible ABI. | Refusal with exact requirement/capability diagnostic; zero game ticks or forbidden host calls; existing runtime unaffected. |
| HAM-SPEC-RUN-005: Graphical engine SHALL operate without a per-game duplicated browser implementation. | Build common core fixture for native and WASM; perform corresponding replay/contract tests and inspect dependency graph. | Both targets consume same versioned core/rules; platform adapters implement ports; no alternate game-rule implementation selected. |
| HAM-SPEC-REN-001: All official games SHALL offer actual 2D and perspective depth-enabled 3D render paths. | Inspect scene fixture with near and far objects, geometry, lighting and camera; render both modes in qualified device. | 2D visually presents defined projection; 3D demonstrates perspective scale, depth occlusion, geometry and lighting appropriate to fixture. Neither uses a static mockup or merely skewed 2D frame. |
| HAM-SPEC-REN-002: View mode SHALL toggle in-game without altering game state. | Freeze at tick 400 while lives=2, score=500 and AI timer running; toggle 2D->3D->2D before advancing simulation. | Canonical simulation-state hash before/after remains equal at tick 400; view changes observed; no restart, input reset or score loss. |
| HAM-SPEC-REN-003: A game SHALL open in 2D on first use and remember the last successful view per player/card. | Clear preferences then play; choose successful 3D; relaunch as same player, then as different new player. | First launch 2D; same profile reloads 3D when capable; distinct profile starts 2D; cartridge preference independent. |
| HAM-SPEC-REN-004: Failure to initialize a requested renderer SHALL be recoverable without silent progress loss. | Inject 3D context creation failure during play and subsequent graphics-device loss. | Retain previous good view or fallback 2D, emit reason, state unchanged at transition boundary, continue at next valid tick; failed view not silently recorded as last successful preference. |
| HAM-SPEC-REN-005: Full 3D motion, planar movement and view selection SHALL have explicit independent state semantics. | Fixture has player z=7; choose 2D view, then 3D view, then request planar profile without a valid migration oracle. | z preserved across both rendering transitions; unsupported movement migration rejected with diagnostic and no state change. |
| HAM-SPEC-REN-006: Rule-profile switching SHALL be transactional and record high-score provenance. | Change fixture from Classic to Deluxe at declared legal tick with active projectiles and lives; test a second invalid switch. | Valid transition preserves required state according to migration oracle, emits profile-change event and mixed-score class; invalid transition leaves old state/profile intact. |
| HAM-SPEC-INP-001: Classic IJKM keyboard profile SHALL map I-up/J-left/K-right/M-down and Space action/fire. | Inject ordered keydown/up for each and compare actions at boundary; switch to cursor arrows or customized profile. | Correct logical action and neutral release; new mapping takes effect without restarting game. |
| HAM-SPEC-INP-002: Touch SHALL support simultaneous independent move, aim and action. | Touch three target zones with different pointer IDs concurrently, drag and release in varied order. | All actions received for correct player; release affects only associated pointer; no stale movement/actions or page scrolling over game controls. |
| HAM-SPEC-INP-003: Runtime SHALL support supported physical and virtual controls with hot-switch and calibration. | Start keyboard, connect gamepad, move calibrated axes around dead zone, disconnect while held, switch virtual joystick/trackball. | Correct logical actions; no stuck input after disconnect; no score/game reset; diagnostic if unsupported hardware. |
| HAM-SPEC-INP-004: Input mappings SHALL be player-scoped and configurable. | Two players remap separate gamepads/keyboard keys, then overlap declared mapping. | Independent assignments; conflicts clearly surfaced/resolved, no unintended actions on other player. |
| HAM-SPEC-INP-005: Virtual controller layout SHALL preserve useful play area and accessibility. | Resize, reposition and set opacity of controls; switch handedness during game on compact screen. | Controls remain operable and within safe area, settings persisted, game state unchanged. |
| HAM-SPEC-DSP-001: Responsive UI SHALL preserve state across orientation, viewport and fullscreen changes. | Rotate phone portrait->landscape, resize desktop, invoke and deny OS fullscreen, while playing. | Playable viewport adapts; HUD/control access remains; score/lives/entities preserved; safe fallback if fullscreen denied. |
| HAM-SPEC-DSP-002: Library SHALL expose concise listing and metadata discovery. | Install fixtures with known titles, tags, genres, collections, favorite/recent attributes; search and sort by title/type/controller/multiplayer. | Correct deterministic matches/order from installed manifest metadata without fetching remote catalog; select game and launch correct cartridge. |
| HAM-SPEC-DSP-003: Essential UI SHALL remain usable without color/audio-only cues or fine-touch interaction. | Use keyboard focus/navigation, larger controls, reduced motion and muted audio on reference devices; inspect comparable game states. | All essential actions reachable, clear equivalent status cues and readable menu/controls; altered visual preferences do not change gameplay. |
| HAM-SPEC-DSP-004: Device capability degradation SHALL be explicit and non-destructive. | Simulate low graphics memory, device context loss, and unsupported API. | Reduced-quality mode or successful 2D fallback; reason reported; no silent death or reset from rendering failure. |
| HAM-SPEC-STA-001: Scores, preferences, saves and compatible checkpoints SHALL persist locally across restarts without internet. | Complete game, save checkpoint, set profile and mode, force normal relaunch offline. | Score, checkpoints and settings restore correct identities/versions and state. |
| HAM-SPEC-STA-002: Save maintenance SHALL be atomic, integrity-checked and non-destructive. | Inject interruption while writing new checkpoint and introduce corrupted checkpoint or unsupported older schema. | Prior valid snapshot remains usable; corrupt/incompatible candidate quarantined or rejected, not destructive overwrite; qualified migration produces new validated copy. |
| HAM-SPEC-STA-003: Player data SHALL support portable export/import. | Export from native runtime, import into compatible browser runtime and compare defined records with canonical serialization. | All compatible game versions, player settings and scores/saves match; unsupported entries retained/reported, never silently discarded. |
| HAM-SPEC-STA-004: Runtime skill adjustment SHALL operate without restarting. | Start Normal, select Hard during simulation and then adaptive policy; inspect tick events. | New allowed difficulty applies at boundary, current entities and score remain, ordered changes are recorded and score class appropriate. |
| HAM-SPEC-STA-005: Supported assists SHALL apply at runtime with noncompetitive score classification. | Add two lives, enable invincibility or change speed during a supported run. | Requested permitted value updates as specified, score marked assisted/sandbox with provenance and remains noncompetitive after reverting assistance; competitive session with disabled assist rejects it. |
| HAM-SPEC-STA-006: Replay SHALL reproduce qualified deterministic logical state. | Capture run with seed, three input devices, view toggles and skill/profile transition; replay on another qualified host. | Equal canonical checkpoint state/score for qualified determinism profile, same ordered game-event identities or equivalent defined replay trace; view-only changes do not alter simulation. |
| HAM-SPEC-NET-001: Local same-device multiplayer SHALL distinguish player actions and state. | Run two-player fixture with two controllers; move simultaneously and inspect scores. | Both players move and score as rules define; player-specific view/settings do not corrupt game state; no external connection. |
| HAM-SPEC-NET-002: Supported LAN multiplayer SHALL work without Internet infrastructure. | Host native LAN session, block internet on both devices, connect peer through qualified local adapter. | Compatible players join/play; messages remain local; no required remote rendezvous or centralized login. |
| HAM-SPEC-NET-003: A multiplayer join SHALL validate version, digest and negotiated compatibility profile. | Attempt joins with wrong cartridge digest, wrong protocol and valid packages. | Each mismatch refused before participation with reason; valid peer admitted. |
| HAM-SPEC-NET-004: Different per-player view modes SHALL not desynchronize shared gameplay. | Peer A uses 2D, B 3D, one toggles during current multiplayer run. | Same authoritative state and scores at matching checkpoints; local view differs only as presentation. |
| HAM-SPEC-NET-005: Session authority SHALL reject unauthorized gameplay changes. | Non-host attempts adding lives or changing difficulty in restricted competitive session; send duplicate request. | No unauthorized mutation, rejection event recorded; duplicate does not apply twice. Allowed host-approved private session change applies once and score class reflects. |
| HAM-SPEC-NET-006: Network handling SHALL report disconnects, bounds and resync. | Inject packet delay/loss/disconnect within and beyond declared supported threshold; reconnect. | Matching accepted state or bounded recovery/rejection with diagnostics; no divergence silently accepted. |
| HAM-SPEC-RUN-006: Runtime SHALL recover from suspension/interruption on mobile preserving data. | Android/iOS home/reopen, screen-off/resume, interrupted audio and process kill after checkpoint. | Resume or recover latest accepted checkpoint according to contract; no unexpected audio overlap; checkpoint loss bound documented and verified. |
| HAM-SPEC-RUN-007: Runtime SHALL provide local audio settings and accessible equivalents. | Mute each sound channel independently, invoke audio cue and suspend/resume. | Volume controls take effect, equivalent visual cue remains, no mandatory network or protected asset source, no stale cue playback after restore. |
| HAM-SPEC-RUN-008: Distribution SHALL publish support/qualification per build variant. | Verify desktop, web and rolling mobile target matrix; simulate unsupported version/feature; run release evidence audit. | Every claimed target links actual environment and test result; missing build/test/signing/store approval flagged pending, not falsely released or declared compatible. |
| HAM-SPEC-RUN-009: Reference performance tests SHALL expose actual measured behavior and configuration. | Run approved workloads in 2D/3D balanced/low-power on declared hardware; capture frame/input/memory/startup/multiplayer measures. | Report p50/p95/p99 and count/duration, methodology, diagnostics and approved pass/fail thresholds, no hidden skipped data; failed budgets block claim for corresponding profile. |
| HAM-SPEC-RUN-010: The runtime SHALL be independently rebuildable and auditable across targets. | Export pinned release build input set; independent clean build and compare designated canonical per-target output; test signed envelope separately. | Bytewise identical designated deterministic output, independent checksums and behavior conformance; explicit mismatch blocks release; signing-specific non-reproducible metadata verified separately. |

### Runtime risks, open decisions and qualification gates

1. **Native-first vs equal-priority targets:** native-first, browser-compatible is the working architecture; all agreed platforms require parity in official gameplay, even if development milestones bring them online incrementally. Native graphics providers and first-platform order require measured evidence. Linux/Debian plus reference browser and reference cartridge is proposed first integrated proof, not a waiver for later Windows, macOS and mobile qualification.
2. **WASM sandbox and mobile rules:** portable cartridge execution must be restricted and audited. An embedded interpreter, browser executor and native alternative have different resource enforcement and security properties; no provider is certified until its own hostile input/import/time/memory tests pass. Apple/Google dynamic code and publication policy may require a constrained admission profile or approved distribution channel. Any resulting departure from full arbitrary cartridge import must be a documented unresolved platform restriction/decision, not a hidden feature removal.
3. **Cross-platform determinism:** simulation step count, seed, canonical serialization, defined numeric conventions and input ordering are explicit. Do not assert generic bitwise deterministic math across all platforms or compare GPU output bytes; qualify game-state equivalence per determinism profile, use tolerance-based rendering oracles where needed.
4. **Offline stores and installation:** gameplay needs no network after successful provisioning, but download, permission, signing, installation, and browser cache retention are distinct. Missing prerequisites must be reported.
5. **Compatibility and hardware:** rolling OS versions alone do not certify graphics performance or all peripherals. Release records require a tested capability profile and explicit limitations; failure to initialize 3D does not invalidate preserved 2D game state.
6. **Performance and game quality:** proposed numeric budgets, minimum device classes, accessibility targets, and target-specific packaging must be approved or replaced with evidence-backed thresholds. Unit conformance cannot establish human playability; representative physical-device gameplay and intended-use validation are distinct from verification.

## 6. Cartridges and security

**Status:** normative draft for HAM 0.0.1; not a claim of implementation or certification. The proposed ABI version, resource defaults, wire format and packaging profiles below are design decisions subject to qualification by the first vertical integration. All SHALL statements are obligations. Each SHALL ID is independently testable and has at least one corresponding acceptance vector. Negative vectors SHALL verify no unintended installed state change, unauthorized effect, or silent acceptance. Public-facing terms **install**, **scan**, **verified**, **qualified**, **repaired**, **accepted**, **signed** and **release** MUST NOT be used as synonyms.

### Design drivers and scope

The portable cartridge is both a playable software unit and a reconstructable engineering delivery. A cartridge is not a collection of direct host executables, arbitrary scripts, externally fetched assets, privileged native libraries, or an unreviewed patch to the HAM application. Its executable game behavior runs under a restricted host ABI, and the host alone controls rendering resources, audio, devices, persistence, network access, installation and release state. The runtime/compiler/SDK/security-tool versions are independently discoverable and pinned for releases.

| Driver | Motivator | Feature boundary |
|---|---|---|
| DRIV-CAR-01: one game cannot be maintained separately from the cabinet | MOTI-CAR-01: interchangeable independently versioned packages | FEAT-CAR-01 portable cartridges and compatibility |
| DRIV-CAR-02: downloaded code and assets can be malicious or nonconforming | MOTI-CAR-02: constrain capability, prove identity, and qualify before execution | FEAT-SEC-01 package and runtime trust |
| DRIV-CAR-03: cartridge development becomes dependent on one vendor or the original author | MOTI-CAR-03: contract-first independent development, verification and debugging | FEAT-DEV-01 SDK/studio/CLI |
| DRIV-CAR-04: damaged archives or deleted context can make games and HAM unrecoverable | MOTI-CAR-04: lossless evidence, repair, self-export and independent reconstruction | FEAT-REC-01 integrity, recovery and reconstruction |
| DRIV-CAR-05: desktop and mobile hosts provide different capabilities and distribution permissions | MOTI-CAR-05: one cartridge contract, channel-specific qualification without silent gameplay degradation | FEAT-SEC-02 distribution policy |

**Root trace reconciliation:** DRIV/MOTI-CAR-01…05 are subordinate to canonical driver/motivator pairs 05,06,07,09,10 where applicable. FEAT-CAR-01 → HAM-FEAT-06; FEAT-SEC-01 → 07; FEAT-DEV-01 → 08; FEAT-REC-01 → 09; FEAT-SEC-02 → 07,11. The registry of canonical test vectors and milestone allocation is generated from the atomic rows.

Every qualified native, mobile and web runtime exports the local documentation, specification, source/build references and evidence package without network access. Advanced compile/debug or arbitrary executable import is conditional on qualified distribution capability. Safe local diagnostics/validation and non-destructive repair are provided where qualified; an unavailable operation is explained with a supported desktop route. No qualification claim is inferred solely from a generic feature name.

### Architecture and authority

```mermaid
flowchart TD
    U[Player or developer] --> UI[HAM interface / CLI / Studio]
    UI --> M[Cartridge manager]
    M --> Q[Inert intake and quarantine]
    Q --> V[Safe archive parser and manifest / ABI validation]
    V --> I[Integrity, signature and license validation]
    I --> S[Static analysis, vulnerability and malware checks]
    S --> T[Conformance and sandbox qualification]
    T --> A{Policy decision}
    A -->|Reject or hold| Q
    A -->|Accept exact package| R[Immutable versioned cartridge registry]
    R --> H[Restricted cartridge host]
    H --> W[Portable WASM instance]
    H --> G[2D / 3D render, audio and input adapters]
    H --> P[Per-cartridge virtual storage and replay]
    H --> N[Authorized multiplayer adapter]
    M --> E[Package, reports, source and spec exporter]
    Q --> F[Read-only fsck and non-destructive repair]
    F --> X[Recovered candidate]
    X --> V
```

The cartridge registry stores content identities, selected active version, trust status, qualification records, dependency lock, source and documentation locators. Quarantined data is inert and cannot be started by the player, preview renderer, archive viewer, Studio, or import action. A candidate can move to the registry only after the exact staged bytes pass required controls; a mutation creates a new candidate. An installed cartridge cannot write registry metadata, another cartridge, arbitrary files, executable updates, or host resources directly.

### Package format and discovery

The baseline physical transfer unit is a single deterministic POSIX-compatible tar stream compressed with gzip, using a common package profile. Each original cartridge is its own versioned package and directory. Release source, binary and assets are held together, not obtained from remote references at play time. Logical layout (all names relative to the single root):

```text
ham-cartridge-<id>-<version>.tar.gz
└── <id>-<version>/
    ├── manifest.json
    ├── README.md
    ├── LICENSES/
    ├── NOTICES.md
    ├── src/
    ├── specs/
    │   ├── requirements.md
    │   ├── acceptance-vectors.json
    │   └── state-and-transition-model.md
    ├── tests/
    ├── build/
    │   ├── TOOLCHAIN.lock
    │   ├── dependencies.lock
    │   └── REBUILD.md
    ├── runtime/
    │   └── cartridge.wasm
    ├── assets/
    │   ├── two-d/
    │   ├── three-d/
    │   └── audio/
    ├── security/
    │   ├── sbom.spdx.json
    │   ├── qualification.json
    │   ├── scan-results.json
    │   └── signatures/
    ├── SHA256SUMS
    └── SHA512SUMS
```

A source tree may also contain locked, vendored dependencies or exact, lawfully redistributable dependency artifacts in a referenced offline kit; the complete reconstruction export shall include these prerequisites where redistributable. Missing prerequisites are listed as explicit blockers, never hidden behind an online build step.

The package profile specifies UTF-8 normalized path names, lexical ordering, stable file permissions, fixed owner/group/mtime, deterministic gzip metadata and pinned toolchain. Extraction and packing reject absolute paths, traversals, duplicate normalized paths, links, devices, FIFOs, special files, ambiguous Unicode/control characters, and unsupported metadata. Decompression bounds apply before allocation and before writing. Native case-insensitive filesystem collision rules must not create divergent package identity. The internal content identity is defined over canonical sorted paths and cryptographic digests of the manifest and payload. Both SHA-256 and SHA-512 checksum lists cover those same files. The checksum lists and detached-signature files are excluded from their own inventory. A detached signature authenticates a canonical statement binding the manifest, both checksum inventories, package ID/version, release profile, signer identity and signature algorithm. This explicit exclusion avoids circular self-hashing. A release envelope external to the archive records the complete compressed archive's byte count and both hashes.

A signature proves attribution to the corresponding key and the signed content, not absence of vulnerabilities or authorization. Signing occurs only after independent qualification. Re-signing, repackaging, modifying or repairing an artifact is a new artifact with distinct provenance; no original signature survives a content modification. Cryptographic algorithm identifiers and trusted-key policies are versioned; keys and private signing credentials are never included in the cartridge.

**Manifest contract (schema ID proposed `ham.cartridge.manifest/v1`).** The machine-readable JSON Schema distributed by HAM defines required fields, bounded cardinalities, normalized IDs, enumerated values, and rejection of unrecognized fields in a major schema version (explicit `extensions` namespace allowed only where declared). The manifest includes:

| Field | Required semantics |
|---|---|
| `schema_version`, `id`, `version` | Schema major version, stable publisher-scoped cartridge ID, independent SemVer |
| `title`, `description`, `authors`, `publisher` | Human-readable/attributed metadata; no executable content |
| `license`, `license_files`, `source` | SPDX identifier/expression, exact license/notices files, source location inside archive; corresponding source/build inputs for official and admitted third-party software |
| `runtime` | WASM core-module path, ABI range, state schema, entry point profile, required and optional capabilities |
| `requirements` | HAM version range, hardware feature flags, qualified platform profiles and required resource limits |
| `features` | Genres, tags, description, screenshots, player counts, multiplayer modes, input profiles, orientation, accessibility and language metadata |
| `gameplay` | Stable rule-profile IDs (e.g. classic, deluxe, modern), available difficulties and assist settings, state migration support and score classes |
| `presentation` | Required 2D and correct 3D presentation capabilities, camera modes, render assets, geometry and text/visual accessibility fallback requirements |
| `dependencies` | Exact lock identities and compatibility constraints; no automatic network fetch or unresolved dynamic code |
| `entry_assets` | Stable asset IDs, media types, format bounds, optional preview paths; manifest-controlled relative references only |
| `specification`, `tests`, `build` | Relative paths to traceable specification, executable acceptance vectors and build provenance |
| `security` | Declared resource budget, sandbox profile, SBOM, content-check and qualification report locators, trust metadata |
| `extensions` | Namespaced versioned optional fields; unknown extensions cannot grant capability |

The catalog indexes this metadata without invoking game code, provides compact list and gallery views, supports sort/filter/search by title, type, tags, control method, player count, rule variants and eligibility, selects an independently installed version, and exposes reports and exports.

#### Cartridge package requirements and executable acceptance vectors

| SPEC ID | Normative requirement | Test input | Expected observable result |
|---|---|---|---|
| HAM-SPEC-CAR-001 | Every distributable cartridge SHALL have one stable manifest ID, independent SemVer, declared ABI/schema version, complete bounded archive layout, and testable source/build/spec references. | Package omits manifest version; valid fixture includes all required fields. | Invalid package reports MISSING_FIELD and stays quarantined; valid package proceeds to integrity validation. |
| HAM-SPEC-CAR-002 | The package parser SHALL validate all normalized entries before a trusted extraction or installation and reject unsupported types. | Archive contains raw `../outside`, absolute path, symlink, repeated normalized filename, or special device entry. | Corresponding unsafe-archive diagnostic; no bytes written outside staged parcel and no install. |
| HAM-SPEC-CAR-003 | The packager SHALL use a versioned deterministic archive profile and both per-file hashes; a package checksum scope SHALL be unambiguous and noncircular. | Pack the same sealed inputs twice with the same toolchain, varied host clock and checkout path. | Canonical content identity and designated archive bytes match; both internal checksum lists verify; compressed archive digest is recorded externally. |
| HAM-SPEC-CAR-004 | Accepted cartridges SHALL contain or resolve from the supplied offline export all source, specs, assets, legal notices, dependency identities and executable tests necessary for independent reconstruction, with unavailable prerequisites explicitly blocking the full reconstruction claim. | Delete one local required dependency and disable network; repeat with complete offline kit. | First build reports explicit missing prerequisite, not a network fetch; second build executes with the pinned dependency only. |
| HAM-SPEC-CAR-005 | Catalog operations SHALL be metadata-only and support compact title/genre/attributes filtering, sorting and independent version selection. | Install known metadata fixtures and query "racing", sort title, select exact version. | Expected sorted matching entries; instrumented game code not executed by metadata query. |
| HAM-SPEC-CAR-006 | Every cartridge SHALL declare gameplay variants, supported control/action capabilities, difficulty, assisted settings, multiplayer limits, presentation modes and stable save schema. | Fixture declares unsupported/nonexistent rule profile or omits required official render support. | Schema/semantic rejection with exact missing or invalid field; no unsupported option shown as playable. |
| HAM-SPEC-CAR-007 | Compatibility SHALL be determined before activation using host API/ABI version, platform profile, resource capabilities and dependency constraints; unknown mandatory requirements SHALL hold activation. | ABI major mismatch; compatible ABI range and hardware profile; incompatible dependency. | Mismatch blocked, compatible path continues, incompatible dependency blocked; no partial activation. |
| HAM-SPEC-CAR-008 | Dependent artifacts SHALL be identified by immutable version/content locks; cycles, conflicting constraints and unavailable dependency bytes SHALL block installation. | A depends on B, B on A; second fixture has an unqualified dependency. | Cycle or dependency-not-qualified diagnosis; both remain nonactive. |
| HAM-SPEC-CAR-009 | Install, activate, update, disable, rollback, uninstall and export SHALL operate on one exact content identity and be journaled, with atomic active-version selection. | Interrupt update after staging before commit; then rollback after successful update. | Existing active version remains coherent after interruption; rollback selects previously qualified version and restores compatible saves or reports migration blocker. |
| HAM-SPEC-CAR-010 | A package's mutable player data, saved games and score state SHALL be separate from the immutable installed package content and scoped by cartridge/version/player. | Game saves state; compare package digests before/after. | Package unchanged; only authorized player-scoped data written. |
| HAM-SPEC-CAR-011 | Import SHALL support a local archive uploaded through the GUI/Studio and a local CLI path, with no network dependency; both routes SHALL share the same gates. | Import identical permitted archive through GUI and CLI with network disabled. | Same content identity, policy decision and diagnostic codes; no network request. |
| HAM-SPEC-CAR-012 | Official and third-party package sources SHALL be independently exportable with exact legal notices and qualification evidence. | Export selected installed version; compare with its registry content identity. | Exported package verifies and corresponds to selected version; no newer version silently substituted. |

### Contract-first portable ABI

The Rust SDK exposes typed traits, schemas, test doubles and source adapters; the actual portable plugin ABI is language-neutral, not Rust's internal trait object layout, Kotlin/JVM bytecode, or a native C++ object vtable. The baseline cartridge executable is a validated WebAssembly core `wasm32` module. An isolated host instance controls memory; the host can terminate it, and the cartridge cannot call native operating system or browser APIs directly. A future component-model ABI requires explicit versioned qualification.

**Proposed ABI v1 wire profile.** Commands and results use canonical bounded UTF-8 JSON according to a published schema/profile (no ambiguous duplicate keys, non-finite numbers, excessive nesting, or platform-dependent encoding; field ordering canonicalized for deterministic comparison). Use integer or fixed precision values for canonical gameplay state where required; binary buffers can be added as an explicitly versioned negotiated profile after benchmark evidence. The portable module exports its linear memory and exact ABI functions:

| Symbol | Signature / semantics |
|---|---|
| `ham_abi_version()` | `()->i32`: returns supported ABI major, negotiated before other command calls |
| `ham_alloc(n)` | `i32 -> i32`: allocates n bytes in module memory; host validates returned pointer and memory bounds |
| `ham_free(ptr,n)` | `(i32,i32)->()`: releases a previous bounded allocation |
| `ham_call(op,ptr,n)` | `(i32,i32,i32)->i64`: host passes a command envelope to module memory; result encodes upper unsigned 32 bits pointer and lower unsigned 32 bits length; host verifies overflow, bounds, size and type and copies result; no borrowed pointer survives call boundary |

Operation codes are held in a versioned registry (proposed fixed v1 values): 1 Describe, 2 Initialize, 3 Tick, 4 Snapshot, 5 Restore, 6 ApplyConfiguration, 7 DescribePresentation, 8 Shutdown. All results carry typed success/error codes and schema versions. Host writes an input copy to module allocation, invokes call, copies output after checks, frees both bounded allocations exactly once as specified, and treats an invalid export, invalid pointer, trap, OOM or timeout as a contained fault. Input/output allocations must not alias unless an explicitly qualified ABI revision permits it. A cartridge may generate presentation scene commands, audio cues, requests for virtual persistence and multiplayer events; the trusted host validates them and mediates actual side effects. No host access is granted solely because a module includes an import declaration.

The host owns simulation tick order, validated player actions, canonical RNG seed, clock/timer events, configuration transitions and allowed capability data. Configuration changes specify target render mode, rule profile, movement model, difficulty, lives and assist settings. Runtime rule or movement changes require a deterministic state-migration transaction. Presentation-only switching must be read-only with respect to gameplay state, and selecting 2D or 3D does not silently change game rules. 3D mode means actual geometry, camera and depth, not a visual filter. The canonical state carries player coordinates, rules profile, RNG state, timers, lives, campaign progress, AI state and score classification. All official cartridges must pass live 2D/3D conformance, first-use 2D and last-successful-mode restoration. The host—not the cartridge—records assist/mode and score-integrity events.

| SPEC ID | Normative requirement | Test input | Expected observable result |
|---|---|---|---|
| HAM-SPEC-CAR-013 | Each admitted cartridge SHALL implement a versioned portable ABI, with exact exports and pinned semantic contracts independent of source language. | Native mock and compiled WASM fixture execute initialization and 3 ticks with same inputs. | Conformance observations match canonical state and events; unknown ABI export/version fails. |
| HAM-SPEC-CAR-014 | Host SHALL validate all module buffers, lengths, pointer arithmetic, output schemas, resource handles, operation codes and event limits before consumption. | Malicious fixture returns pointer near address overflow, oversize length, malformed schema, invalid asset handle. | Contained fault; no undefined host memory access or unauthorized presentation/persistence effect. |
| HAM-SPEC-CAR-015 | Configuration transitions SHALL be transactional and preserve the declared canonical state; a rule/movement migration failure SHALL retain the prior profile and state. | Fixed game state, toggle 2D↔3D; then request a rejected rule migration. | Gameplay snapshot checksum unchanged after visual toggle; failed rule migration leaves previous profile/state intact; event and diagnostic retained. |
| HAM-SPEC-CAR-016 | Replaying the same qualified cartridge version, initial state and ordered input/seed/tick stream SHALL yield the canonical expected gameplay state for its declared determinism profile. | Run the same replay on native and browser reference hosts with equal ABI. | Canonical simulation result and score/event semantics match; any permitted nondeterministic presentation difference is separately reported. |
| HAM-SPEC-CAR-017 | Unsupported operations SHALL return a structured diagnostic without dropping the session silently; traps and fatal faults SHALL stop the instance safely and preserve last committed state. | Request unknown op, then inject trap during tick. | Unknown op rejected without state change; trap terminates only affected instance, preserves last checkpoint, exposes recovery option. |

### Security, trust and resource governance

A safe validation pipeline is **Intake → structural validation → integrity → license/provenance → static code/asset checks → conformance → authorized installation**. Intake bytes are immutable before review and not run for preview or identification. At the release boundary all submitted candidates are independently sealed; no producer can approve its own output. A malicious-code scan is required according to the applicable admission policy, but a passing malware scan never proves absence of malicious behavior. A sandbox remains mandatory.

**Proposed bounded baseline profile** (explicitly not a measured device capacity): maximum compressed package 128 MiB, expanded bytes 512 MiB, regular files 4,096, single file 128 MiB, normalized relative path 240 UTF-8 bytes, archive nesting zero executable subpackages, dependency depth 8, declared initial/maximum linear memory less than or equal to policy and device cap (default 64 MiB maximum), maximum command/result envelope 1 MiB, maximum scene commands and entity counts declared per capability profile, per-tick execution budgets calibrated by platform; a finite watchdog applies even if hardware lacks fine-grained instruction metering. Administrators may tighten these limits; enlarging limits is a new audited policy/version, and cannot enlarge beyond enforced host capability. Similar explicit limits apply to uncompressed media dimensions, mesh/texture/audio decoded size, persistence quotas, simultaneous workers and network queues; the manifest's request does not confer permission.

**Code boundary:** v1 permits only the required WASM memory/exports and a narrowly registered nonprivileged import allowlist, empty for core deterministic simulation unless a capability exposes a specific pure service. No general WASI, browser JS/DOM, filesystem, shell, native DLL, dynamic arbitrary module, OS socket, credential, clipboard, unrestricted network, clock, process spawn, or independent package-install imports. Host services use virtual namespaces and typed requests. In native hosts, enforce instruction/fuel/time/memory bounds where the qualified runtime supplies them; prefer an interpreter/AOT-supported profile on platforms where JIT or executable-page allocation is restricted. In web hosts, execute modules inside dedicated workers, bound declared memory and buffers and terminate stalled workers; no arbitrary cartridge JavaScript and no unbounded access to main-thread UI APIs. Isolation and resource limits require actual qualification; different host runtimes do not confer equivalent security automatically. If the required sandbox cannot enforce a capability, the host refuses execution.

**Security evidence:** every official build produces source and binary static-analysis reports, dependency vulnerability/license scans with a versioned database identity and retrieval timestamp, malware/static pattern scan, approved architecture threat model, SPDX or compatible SBOM, secret scan, package parser attack suite, ABI validation, sandbox negative tests, and independent composition/acceptance reports. Dependency scripts and compilers are treated as untrusted inputs until allowlisted. Do not run untrusted build scripts on a privileged host. Report scanner coverage, unsupported formats, finding severity, adjudication, false-positive disposition, stale databases and missing checks rather than equating unknown to pass. The offline scanner uses bundled pinned definitions; updates require explicit user action and verifiable authenticity. A low-capability host may validate a signed independent scan attestation only under explicit policy and still performs local archive/ABI/integrity checks; absence of a required current scan holds installation. Existing qualified installed offline games remain playable according to policy unless a known revocation or local integrity fault blocks them.

**Store and platform qualification:** Android native distributions use APK and AAB, and Apple distributions use signed iOS/iPadOS applications through permitted channels. Restricted downloadable game code and source export are feature requirements subject to platform-specific security, app store terms and review, not an assumption that arbitrary WASM imports will be accepted. In Apple App Store distributions, use a review-qualified cartridge profile (e.g., approved bundled official cartridges or otherwise approved limited software) and do not expose native APIs without required permission; arbitrary third-party imports are not advertised if not supported by that channel. Store builds never self-install native updates. If general-purpose cartridge loading cannot be qualified for a channel, the release matrix marks it blocked or offers the downloadable/web edition where permitted rather than silently claiming parity. The desktop/browser reference host retains the full cartridge workflow. No platform restrictions are bypassed. A mobile restricted release must clearly identify unsupported tools/capabilities and provide full source/specification export and gameplay parity for the cartridges it qualifies. Reference checks against current policies must be rerun at release:

- Apple App Review Guidelines §§2.5.2, 4.7: https://developer.apple.com/app-store/review/guidelines/
- Google Play Device and Network Abuse policy: https://support.google.com/googleplay/android-developer/answer/16559646
- Apple signed distribution: https://developer.apple.com/documentation/xcode/distributing-your-app-for-beta-testing-and-releases

**License admission:** HAM and official cartridges are AGPL-3.0-only; original copyrightable user-owned material carries `Copyright © 2026 Frederick Bloom`. Third-party cartridges may use any recognized open-source license (identify exact license via SPDX identifier/expression and retain notices), provided the actual code, assets, source, dependencies and any combined distribution satisfy applicable obligations. Separate independent cartridges and combined derivative works are distinct legal questions, not resolved by a manifest or WASM ABI alone. Automatically reject missing/unrecognized licenses, unknown origins, asset rights failures, incompatible combination, or permission not established; hold indeterminate cases for an authorized license review rather than silently relicense. No unsupported or protected content is reconstructed, fetched or bundled without authorization. Official games use original mechanics/assets/designs within broad genres and no recognizable duplication of proprietary source, artwork, characters, levels, melodies or recordings. The architecture may admit user-authorized material only within the actual license and applicable platform policy; official distributions do not bundle unauthorized commercial games.

| SPEC ID | Normative requirement | Test input | Expected observable result |
|---|---|---|---|
| HAM-SPEC-SEC-001 | No executable code or active asset SHALL run during intake, cataloging, validation, unpacking, preview or quarantine. | Malicious init/start marker in rejected cartridge; browse metadata and import. | Marker never observed; only inert inspection; no game execution. |
| HAM-SPEC-SEC-002 | Packages SHALL pass bounded parsing, media-dimension checks and policy quotas before materializing or decoding untrusted data; limits SHALL refuse before exhausting resources. | Compressed bomb expands beyond 512 MiB, 4,097 files, malformed gigapixel texture. | BOUNDED_LIMIT finding; no active install, no unbounded disk or allocation. |
| HAM-SPEC-SEC-003 | Host SHALL verify both internal digests and authenticate/record detached signatures or unsigned status before any trust decision; signatures SHALL bind exact content and policy identities. | Mutate one byte of source or WASM after sealing. | Either digest fails; prior signature invalid/unusable; exact candidate held. |
| HAM-SPEC-SEC-004 | Each official cartridge/runtime release SHALL include authenticated qualification metadata, source and binary static checks, vulnerability/malware scan, SBOM, license and provenance evidence; accepted third-party packages SHALL meet the selected trust policy. | Submit valid binary with no scan evidence/SBOM while policy requires them. | MISSING_EVIDENCE; not admitted even if hashes match. |
| HAM-SPEC-SEC-005 | Locally cached scan database age, scanner identities, findings and unknown coverage SHALL be visible and exportable; unavailable or stale mandated evidence SHALL not be reported as pass. | Disable network, load database older than policy maximum, scan new fixture. | Report dated STALE/UNKNOWN evidence; hold new install requiring current scan; offline existing game policy unaffected. |
| HAM-SPEC-SEC-006 | Sandbox SHALL deny imports outside the versioned allowlist and prevent cartridge access to arbitrary host/device/network resources. | Fixture imports unrestricted filesystem, HTTP, process, credential or native library function. | IMPORT_DENIED before activation; no unauthorized resource access. |
| HAM-SPEC-SEC-007 | Native and browser runtimes SHALL enforce declared/approved linear memory, execution deadlines and finite output/persistence/event budgets; failure SHALL contain the cartridge without freezing the cabinet. | Module requests excess memory, loops indefinitely, emits unlimited scene commands. | Resource trap/termination within policy bound; cabinet responds and other sessions unaffected. |
| HAM-SPEC-SEC-008 | Player storage and game networking SHALL be capability-scoped and mediated by host; unauthorized player/other game data and destination requests SHALL be denied. | Malicious game requests neighboring save namespace and undeclared outbound endpoint. | Denied with typed diagnostic; no affected bytes or network connection. |
| HAM-SPEC-SEC-009 | Qualified package code and assets SHALL be immutable in active registry; changes after policy check SHALL invalidate acceptance and require fresh qualification. | Modify staged file between validation and install, attempt TOCTOU replacement. | Seal/hash mismatch; promotion refused, prior active version untouched. |
| HAM-SPEC-SEC-010 | Host SHALL keep quarantine distinct and prevent forced activation of failed candidates by GUI/CLI/debug/export workflows. | Reject invalid package then try run via CLI and Studio. | Both refuse with same trust-state result; inert diagnostics export allowed. |
| HAM-SPEC-SEC-011 | Official cartridges SHALL use AGPL-3.0-only and proper original ownership notices; third-party cartridges SHALL identify recognized open-source licenses and conform to source/asset/distribution compatibility policy. | Official manifest MIT; third-party MIT complete and compatible; unknown/closed license. | Official rejected; compatible third-party eligible; unknown or closed blocked; no silent relicensing. |
| HAM-SPEC-SEC-012 | On upload or release, any scanner finding SHALL have severity, observed evidence, current disposition, reviewer identity and candidate identity; mandatory unresolved findings SHALL block qualification. | Inject blocking secret or vulnerability into candidate; attempt release. | Finding and reproduction retained; release blocked until corrected, resealed and revalidated. |
| HAM-SPEC-SEC-013 | Installer SHALL verify host distribution channel and required platform permissions, use only qualified execution profiles and not claim unapproved mobile dynamic code capabilities. | Request arbitrary third-party imports on channel marked BUNDLED_ONLY. | Refused/feature unavailable with reason; qualified bundled cartridge remains playable; browser/desktop export option shown. |
| HAM-SPEC-SEC-014 | App builds SHALL update only via their permitted channel; cartridge manager SHALL never install/replace privileged host binaries. | Uploaded cartridge includes native host update or script to alter executable. | Archive/type/classification gate rejects; host executable unchanged. |
| HAM-SPEC-SEC-015 | Host security checks SHALL be performed by the actual target runtime and independently audited; no trust claim shall rely solely on a producer self-attestation. | Candidate passes source checks but sandbox host cannot enforce deadline or filesystem denial. | Host/profile not qualified; no launch/publication for profile; required regression evidence pending. |
| HAM-SPEC-SEC-016 | Security events and reports SHALL be locally retained with versioned diagnostic codes, artifact identities, timestamps and actor/authority trace; no automatic private telemetry. | Scan candidate offline and inspect/export audit report. | Complete bounded local record; no network request; no signing secrets included. |
| HAM-SPEC-SEC-017 | Artifacts SHALL reference lawful original or authorized source and asset provenance; a missing or protected unauthorized asset SHALL not be reconstructed by tooling. | Missing protected media; supplied lawful original asset in separate test. | First candidate blocked with missing/rights diagnostic, no generated imitation; second validated against provenance/asset bytes. |

### Developer capabilities and maintenance interface

Developer mode is optional and isolated from normal play. The browser and mobile interfaces provide appropriate editing, inspection, diagnostics, export and debugging within qualified capabilities; a desktop/CLI offline SDK delivers the complete toolchain. Toolchain binaries are pinned and qualified for the host; mobile devices need not bundle compilers or raw malware scanners, but must provide complete source/spec export to a compatible offline development host. A signed attestation may substitute for a scan performed on a restricted device only according to a documented policy. If a debugger, renderer, scanner, or compiler is not available, the user sees that limitation; no fabricated result. A CLI command and the equivalent GUI action invoke the same semantic API and return consistent diagnostic codes.

| Capability | Proposed CLI | Required observable contract |
|---|---|---|
| Generate game | `ham cartridge init <id>` | Creates a source/spec/test skeleton, valid manifest template, and ABI mock with no hidden online dependencies. |
| Compile | `ham cartridge build <project> --offline` | Compile pinned sources/assets to WASM and generate source/build/debug metadata; failure if missing imports/dependencies. |
| Launch | `ham cartridge run <id>@<version>` | Execute exact qualified version; dev-only unqualified debug builds confined to restricted separate sandbox and not installed as official. |
| Debug | `ham cartridge debug <project-or-version>` | Debug session supports break/single-step where applicable, state/entity inspection, fault diagnostics, tick/replay, and annotated memory/resource metrics. |
| Test | `ham cartridge test <project>` | Execute atomic tests and recursive suites; output machine-readable outcomes and evidence. |
| Validate | `ham cartridge validate <archive>` | Structural, ABI, schema and compatibility validation without activation/execution. |
| Scan | `ham cartridge scan <archive> --offline` | Bounded security scan/attestation, report database age + coverage; no activation. |
| Pack | `ham cartridge pack <project>` | Deterministic package; require legal/source/spec/test evidence and create exact checksum inventories. |
| Inspect | `ham cartridge inspect <archive-or-id>` | Inspect metadata, contents and identity through safe bounded reader and no code launch. |
| Verify | `ham cartridge verify <archive-or-id>` | Verify digest, signature, provenance and report exact candidate identity, status and reason. |
| Check | `ham cartridge fsck <archive-or-id>` | Read-only structural/hash/state/dependency check, emits bounded diagnostic + report. |
| Repair | `ham cartridge repair <archive-or-id> --output <new-path>` | Create a new candidate using verified source/bytes, preserving original. Never install automatically. |
| Migrate | `ham cartridge migrate <id> --to <schema>` | Transactional, validated copy/migration of package or player-state schema using specified migration; original retained. |
| Benchmark | `ham cartridge benchmark <id>@<version>` | Execute defined workload, record host/tool/source identity; no unsupported metric implied as zero. |
| Install / export | `ham cartridge install <archive>`, `ham cartridge export <id>@<version>` | Apply all trust gates to exact content; export that immutable version + documentation. |
| Cabinet equivalents | `ham build`, `ham test`, `ham verify`, `ham fsck`, `ham repair`, `ham export` | Same semantics for HAM itself, with safer staged replacement and channel governance. |

CLI failure classes are stable and machine-readable; proposed baseline exit categories: 0 completed with required checks passing; 1 findings/validation failed; 2 invalid arguments/input; 3 blocked or unavailable capability; 4 internal failure. Structured status distinguishes no-op, warning and a qualified result; a blocked or partial outcome is never reported as full success. Output modes include human-readable concise report and JSON/NDJSON events with UUIDv7 and ISO-8601 UTC timestamp where appropriate; signing keys, secrets and raw personal data excluded.

Studio includes 2D and 3D authoring previews, scene and asset source editing, template generators, input/rules configuration, API reference, compatibility analysis, test vectors and fixtures, test execution/traceability, profiler and debugger, explicit export/pack/validate controls. Its preview executes only in the same required sandbox. Studio does not need to run in a phone's foreground gameplay UI, and the mobile developer interface may export the project for full desktop build/debug subject to capabilities. SPECTRA-backed generation or other formal generation features use versioned deterministic contract input and machine-testable oracles; generated stubs are not reported as games or validated providers.

| SPEC ID | Normative requirement | Test input | Expected observable result |
|---|---|---|---|
| HAM-SPEC-DEV-001 | SDK SHALL publish the versioned manifest schema, ABI, Rust traits, interface mock/test fixtures, documentation, source, acceptance suite and offline build instructions from the running HAM. | Export SDK and disable network, compile reference skeleton with provisioned toolchain. | Build consumes approved SDK package and fixtures; no online dependency request; output ABI accepted. |
| HAM-SPEC-DEV-002 | Init/scaffold SHALL produce a minimally valid independently versioned project with distinct test/spec IDs and an explicit unimplemented or reference provider. | Run init for a unique ID and invoke validate/test. | Manifest/spec files and tests exist; unfinished functionality fails expected assertions rather than reporting complete. |
| HAM-SPEC-DEV-003 | Build SHALL consume sealed source and locked tools/dependencies, produce WASM, provenance and debug mapping (where toolchain supports), and refuse silently unresolved dependency or incompatible ABI. | Build fixture with dependency hash mismatch; rebuild corrected source offline. | First build blocked with content mismatch; second emits WASM and exact build identities. |
| HAM-SPEC-DEV-004 | Debugging SHALL expose deterministic tick stepping, state inspection, event trace, breakpoints/source mapping when qualified, presentation/physics diagnostics and structured WASM faults. | Load reproducible fixture, pause at tick 5, step once, inspect state, force trap. | State moves to tick 6 once, expected entity state readable, fault and checkpoint recorded; unavailable source mapping explicitly labeled. |
| HAM-SPEC-DEV-005 | Debug unqualified candidates SHALL run only inside dev sandbox, isolated from active registry, production saves/scores and network grants. | Debug candidate writes score and requests active player data. | Dev score stored separately; production score/data unchanged; unauthorized request denied. |
| HAM-SPEC-DEV-006 | Test tools SHALL execute atomic assertions/recursive suites, deduplicate evidence identities and preserve separate attempts, including negative checks and regression history. | Three nested suites reference same test and one grandchild fails. | Root counts unique checks correctly, retains suite paths and attempts, reports failing mandatory gate. |
| HAM-SPEC-DEV-007 | GUI and CLI actions SHALL share cartridge services and produce consistent identity, status and diagnostic schemas. | Same archive, invoke validate and fsck in both surfaces. | Equal content identity and findings; no duplicated or contradictory effects. |
| HAM-SPEC-DEV-008 | Benchmarks SHALL record workload seed, game/build/runtime/host identities, actual measured latency/percentile frame timing and resource usage; unsupported statistics SHALL be unknown. | Identical prescribed replay on two hosts, one lacks GPU timing instrumentation. | Comparable recorded workload/results; missing GPU metric explicitly unavailable, not zero. |
| HAM-SPEC-DEV-009 | Studio SHALL allow original 2D/3D asset authoring, rules/input editing, playable previews, schema validation, test scaffolding and package export without network. | Create tiny maze fixture, edit spawn, validate/test and export on provisioned offline host. | Preview reads revised state; tests inspect expected spawn; deterministic package emitted; no external network request. |
| HAM-SPEC-DEV-010 | Generation from machine-readable game specification SHALL produce traceable scaffold and executable tests; no generated code is accepted without test and review. | Supply rule/behavior spec with expected transition and negative oracle. | Versioned scaffold, generated tests with references; failing provider remains blocked, then corrected provider passes. |
| HAM-SPEC-DEV-011 | Build/pack/scan/repair tools SHALL remain available from a separately downloadable offline SDK where the runtime host cannot execute the full toolchain. | From restricted phone build export complete project; import on offline qualified desktop SDK. | Full project/source/assets/spec evidence restored; required desktop operation runs; phone reports unavailable operation with export path. |
| HAM-SPEC-DEV-012 | Every accepted improvement to ABI, SDK, Studio or toolchain SHALL version the contract, qualify backwards compatibility or provide explicit migration and rerun impacted recursive suites. | Upgrade an ABI minor revision where existing cartridge uses supported functionality; try incompatible major. | Compatible cartridge remains qualified after required tests; major mismatch requires explicit migration. |

### Integrity, repair, evidence preservation

The running HAM and each cartridge shall implement a read-only integrity check (fsck) and a distinct repair path. Repair is not an uninstall/reinstall shortcut, and a fresh archive with incomplete source must not be reported as recovered. A report includes original package ID/digests or explicit unknown, observed violations, byte/entry offsets when available, recoverable and nonrecoverable components, trusted source references, actions proposed/performed, output identity and requalification status. Recoverable cases include corrupted or missing derived binary/generated asset that can be rebuilt/rederived exactly from verified source and deterministic recipes, missing duplicate content available under its exact trusted identity, a deterministic archive metadata error whose payload is intact, and a failed save migration where an authorized original checkpoint exists. Irrecoverable cases include absent source or the only original asset with no trusted copy, unstable or incompatible dependencies, unknown authenticity, or malicious code requiring authorized correction. Untrusted data is never repaired into an assertively trusted release; repairs generate new candidates, never mutate original evidence and never silently invent source, copyrighted content or missing assets.

```mermaid
stateDiagram-v2
    [*] --> InertInput
    InertInput --> Checked: read-only fsck
    Checked --> Healthy: all required checks pass
    Checked --> RecoveryPlan: findings
    RecoveryPlan --> Quarantined: irrecoverable or policy blocked
    RecoveryPlan --> CandidateCopy: explicit authorized recovery
    CandidateCopy --> CheckedCopy: regenerate or restore verified bytes
    CheckedCopy --> QualifiedCopy: rescan and conformance pass
    CheckedCopy --> Quarantined: requirements fail
    QualifiedCopy --> Installed: separate authorized installation
    Healthy --> [*]
    Installed --> [*]
    Quarantined --> [*]
```

### Self-export and independent reconstruction

A running installation of HAM provides a concise **Downloads & Developer Center** with an offline export action for complete HAM, selected cartridge, SDK, all documentation, conformance suites and engineering evidence. The exports contain real source and exact inputs, not merely a remote URL, binary, or generated summary. Exports have independent version/content IDs and a verified inventory. Required content is accessible without loading untrusted game code. Source may exist compressed in the running distribution to conserve disk; extraction/export is local and independently verifiable. No requirement to store every optional third-party game's entire source in cabinet at all times beyond the installed package/export policy; the export manifest distinguishes installed and absent items. Official release exports are dependency-complete for designated offline reference toolchains, including lawfully redistributable prerequisites. Unredistributable external toolchain components (e.g., proprietary platform SDK or signing services) must have exact pinned references, installation/provisioning requirements and clear reconstruction limitations; no claim of a fully offline build for a missing prerequisite. Private signing credentials or production secrets never appear in a reconstruction archive.

The full engineering package comprises human-readable Markdown with embedded Mermaid and machine-readable specs/schemas, STRAT/DRIV/MOTI/ARCH/FEAT/SPEC/TEST links, rationale and decision records, implementation source, dependency/toolchain locks, offline build scripts and vendored inputs where lawful, original assets, legal notices, diagrams, tests/conformance fixtures, executable recursive suites, runtime and cartridge sources/packaging, reproducibility recipes, checksums in SHA-256 and SHA-512, SBOMs, scan results and known limitations, acceptance/verification/provenance reports, and the approved assignment/governance/handoff record. Export provides per-artifact identities and provenance. It preserves the exact installed baseline and release evidence, including failed/superseded decisions where within authorized scope. It does not include unrelated proprietary projects, secret keys, user private saves/profiles or raw personal telemetry by default. Optional player data export is a separate explicit action with its own schema/version and validation/migration.

Two reconstruction guarantees shall not be conflated:

1. **Reproducible release build:** with identical sealed implementation/source, pinned input/dependency identities, qualified toolchain/environment and deterministic packaging, an independent verifier rebuilds and compares the designated unsigned reproducible outputs byte-for-byte, then calculates SHA-256 and SHA-512 independently. Every comparison scope and any nondeterministic signing/store metadata are explicit. Signed Apple/Android store wrappers may require externally controlled signing/account/provisioning and need signature/content verification rather than a false promise of identical timestamped signatures. A discrepancy in designated reproducible bytes blocks qualification, even if gameplay passes.
2. **Specification-driven behavioral reconstruction:** an independent implementer, without original implementation, builds against the complete normative system/ABI specs, schemas, data contracts, acceptance vectors and lawful assets/reference fixtures. The resulting different implementation is judged by observable behavior/conformance and composed intended use; it need not have identical implementation bytes. This demonstrates specification completeness, not identity of machine code.

Independent evaluator runs on sealed candidate with separate writer custody. A parent accepts the exact candidate only after actual required verification and validation, including composed behavior. A feature-level green check does not prove integrated system readiness. Independent reconstructability of the entire platform is established incrementally for qualified targets; absence of a target/toolchain/account, store review, independently isolated evaluator or required test is a recorded blocker rather than a certified pass.

| SPEC ID | Normative requirement | Test input | Expected observable result |
|---|---|---|---|
| HAM-SPEC-REC-001 | `fsck` SHALL inspect cartridge and cabinet integrity through read-only bounded operation, with exact affected identity and diagnostic output. | Check healthy package and package with missing payload byte; measure original digests before/after. | First reports healthy; second reports affected file/hash; both originals unchanged and no execution. |
| HAM-SPEC-REC-002 | Repair SHALL create a separate output candidate, preserve original bytes/digests and original metadata, and require explicit target path. | Request repair with target equal to source; then provide fresh destination. | Destructive overwrite rejected; fresh candidate generated only from verified data; original unchanged. |
| HAM-SPEC-REC-003 | Verified generated artifacts SHALL be reconstructable from pinned inputs and deterministic recipes; missing unique source/assets cannot be fabricated. | Delete derived WASM from otherwise verified source and rebuild; then delete only original asset without backup. | First recovery creates artifact and verifies expected byte comparison; second reports irrecoverable material, remains quarantined. |
| HAM-SPEC-REC-004 | A repaired or migrated artifact SHALL be new candidate identity and require all applicable validation, scans, conformance and authorized install; original signatures shall not be reused after change. | Change one manifest field in recovery copy, attempt immediate activation and prior signature check. | Previous signature not valid for modified content; activation blocked until requalified and approved. |
| HAM-SPEC-REC-005 | Failed or interrupted repair/migration SHALL retain original evidence, data and last valid installed state; no partial activation. | Interrupt process while writing output candidate or during saved-game migration. | Original source/data and selected version remain unchanged; incomplete output marked aborted or quarantined. |
| HAM-SPEC-REC-006 | Recovery reports SHALL include every known input/output identity, findings, proposed/performed action, trusted source evidence, status, and missing inputs explicitly. | Recoverable and irrecoverable cases with unavailable hash evidence. | Reports distinguish recoverable vs blocked and unknown vs verified checksums; no success on incomplete evidence. |
| HAM-SPEC-REC-007 | Running HAM SHALL export entire installed edition's reconstructable engineering package with source, specs, tests, diagrams, dependencies/build metadata, exact cartridge inventory and evidence offline. | Disable network, export complete HAM from reference runtime, inspect manifest/archive. | All mandatory files resolve locally; both checksum lists verify; absent/unqualified dependencies or platforms explicitly disclosed; no online service contacted. |
| HAM-SPEC-REC-008 | Runtime export SHALL support complete and individual system/cartridge/SDK/specification packages, with correct version and machine/human-readable forms. | Export full spec, SDK and one cartridge version independently. | Each matches selected identity and contains required files; no context-dependent links to inaccessible chat/repository. |
| HAM-SPEC-REC-009 | With provisioned sealed inputs and pinned offline toolchain, a nonproducer verifier SHALL rebuild designated unsigned outputs, compare every byte, and independently calculate SHA-256/SHA-512; mismatches block acceptance. | Rebuild exact fixture in independent environment; mutate one output byte before compare. | Exact build passes both hashes and byte comparison; mutated artifact fails and retains finding, no release. |
| HAM-SPEC-REC-010 | Specification reconstruction SHALL be independently assessed against behavioral/conformance and integration suites without consuming original implementation source. | Give evaluator specs/ABI/fixtures only; produce alternative reference provider. | Execute observable tests against both providers; report pass/fail per mandatory case; different binary bytes alone do not fail behavioral equivalence. |
| HAM-SPEC-REC-011 | Exports SHALL not embed private signing keys, unrelated reference project source, credential material or personal player data by default; player-data export is a separate authorized action. | Export complete engineering bundle from fixture containing separate player profile and signing key in host vault. | Neither private data nor keys appear in bundle; matching source/license/evidence included; explicit player export emits only approved schema/data. |
| HAM-SPEC-REC-012 | Reproducibility scope SHALL identify platform, unsigned artifact, exact source/toolchain, external signing/store controls and incomplete targets separately. | Compare Android unsigned package vs timestamped signed package and attempt iOS build without signing account. | Unsigned comparison reported precisely; signature verification separately recorded; iOS signing/qualification blocked—not reported as byte-for-byte passed. |
| HAM-SPEC-REC-013 | A published reconstruction bundle SHALL be independently consumable without ChatGPT, Codex, GitHub or a network connection after necessary platform tooling is provisioned. | Fresh isolated reference development host using exported bundle, all external network denied. | Build and tests run with supplied locks/source/fixtures; external prerequisites unavailable => explicit failure, never hidden substitution. |

### Integration gates for the initial vertical cartridge increment

The trusted parent composes actual sealed runtime, cartridge and SDK/maintenance artifacts—not just conceptual documents. Execute positive and negative vectors in independent acceptance over native Linux and browser reference hosts first; platform-specific mobile and other native profiles remain pending until physically/device-qualified. Each test is a leaf in a recursive suite; unique test identities and raw evidence roll up, attempts remain distinct. The most important early vertical gates are:

| Integration suite | Cross-boundary input | Expected composition result |
|---|---|---|
| HAM-SUITE-CART-INT-001 | Manifest fixture → compiled WASM module → archive digest → import → game launch | Exact qualified content executes only via host ABI, both presentation modes work, input/score/save contracts hold. |
| HAM-SUITE-CART-INT-002 | Rejected traversal, import escape, resource bomb, source/asset tamper, stale evidence | Every prohibited path fails closed, no active install/host effect, complete diagnostics. |
| HAM-SUITE-CART-INT-003 | SDK-generated source/spec/test → native and web host conformance replay | Same canonical state, correctly classified rule/assist events; real 2D/3D presentation verified separately. |
| HAM-SUITE-CART-INT-004 | Damage derived cartridge artifact, fsck, repair new copy, rescan, requalify, explicit install | Original package preserved; recovered candidate digest/provenance identified; acceptance only after both gates. |
| HAM-SUITE-CART-INT-005 | Complete running HAM export → independent clean offline rebuild and spec-driven alternative provider | Designated artifacts byte-compare, behavioral alternative passes specified tests, complete evidence and explicit unavailable qualifications. |
| HAM-SUITE-CART-INT-006 | Channel-constrained mobile profile, bundled qualified game and prohibited arbitrary import | Qualified game has gameplay parity; arbitrary import status documented; no native update or unapproved capability exposure. |

The actual release report distinguishes planned, executed, failed, blocked, passed and independently accepted tests. No claim of measured capacity, malware immunity, cross-device storefront approval, full debugger functionality, complete implementation, reproducibility or behavioral equivalence is established by this specification alone.

## 7. Governance and engineering delivery

**Normative scope:** This section governs the engineering lifecycle for Hanaden Arcade Machine (HAM), its independently versioned cartridges, SDK, Studio, runtimes, platform adapters, documentation, package tooling and distribution artifacts. It defines required future behavior; no test result or release is claimed by the specification itself. "Parent" means the immediate accountable assignment owner; "root orchestrator" means the sole trusted repository and release principal. A team, swarm, or individual agent is a work-execution role, not a grant of additional authority.

### Governing references and baseline boundaries

Praxis and Adaptive AI Workforce are **read-only reference designs**, not mutable HAM dependencies. Their current artifacts are to be consumed through pinned, verified contract snapshots where available; record the source identity, revision, content digest, access date, applicable clauses, and any adaptation. Never silently infer a newer revision or modify these source projects. Report recommendations separately; only their owners can approve changes. These are the source identities established during the requirements conversation:

- Praxis / SDLC-Agile-Kanban-TDD, inspected branch `milestone/0.0.1/07-site`, Git commit `a8f6c75dffb8e16336da855a39447b818127a07cc021922ae1c0f85c2caeb0f9`: [source](https://github.com/hanasaki/SDLC-Agile-Kanban-TDD/tree/a8f6c75dffb8e16336da855a39447b818127a07cc021922ae1c0f85c2caeb0f9), including `ecosystem/spec/PROJECT.md`, `projects/tdd/spec/PROJECT.md`, `projects/suites/spec/PROJECT.md`, `projects/orchestrator/spec/PROJECT.md`, `projects/specification/spec/PROJECT.md`, `projects/worktrees/spec/PROJECT.md` and `ecosystem/STATUS.md`.
- Adaptive AI Workforce, [0.0.2 Draft R1 Architecture Companion](https://chatgpt.com/library?file_id=libfile_fc063e9d08fc81919cab5aa7cf7119ef&account_id=personal) (saved document dated 27 December 2026). This is a draft engineering reference, not production qualification; a newer unsaved conversation revision has not been established.
- Adaptive AI Workforce, [0.0.1 Final Engineering Specification](https://chatgpt.com/library?file_id=libfile_870fa30eb3608191a0a72bcdb7411a27&account_id=personal), the baseline carried into the R1 companion.
- UTCRS, [reference project](https://github.com/hanasaki/UTCRS), intended as a read-only future report/evidence integration. No exact current UTCRS schema revision is certified here. HAM shall remain bootstrappable without a completed Praxis or UTCRS implementation; use a versioned adapter and certify the actual mapping against a pinned UTCRS schema when available.

No claim is made that this specification is an executable version of the Workforce design. In particular, the Praxis development snapshot identifies unavailable or unqualified isolation, automatic multi-agent dispatch, independent clean-room reconstruction, security auditing, and extended reporting/coverage/benchmark qualification. HAM must explicitly verify these capabilities before depending on them. Reference to a design or test vector is not evidence the behavior exists. The current authoring collaboration can use scoped logical assignments but shares workspace/tool state; it does not provide proof of physically enforced isolation, independently reconstructed artifacts, or a production-qualified scheduler. Record such work as design preparation and review, not as a qualified autonomous release.

### Traceability model and strategic trace graph

**HAM-STRAT-GOV-001:** Deliver usable, continuously integrated, verifiable gaming increments under bounded human-authorized control. Preserve the operating knowledge required to inspect, recover, independently reproduce and evolve those increments.

**HAM-STRAT-GOV-002:** Develop HAM as a product and as a measured proving ground for Praxis and the Adaptive AI Workforce without coupling successful HAM construction to incomplete capabilities in either reference project.

Drivers identify persistent deficits; motivators identify candidate approaches with checkable feedback. DRIV and MOTI are related, potentially many-to-many nodes refining strategic intent. ARCH allocates responsibilities and constraints; FEAT and ARCH refine one another and jointly constrain atomic SPECs. TEST_CODE supplies executable evidence. An implementation module, test suite, dependency, or assignment can reference several specifications. Preserve bidirectional traceability at every revision; these are not merely nested heading labels.

| Driver | Deficit | Motivator | Observable effect |
|---|---|---|---|
| HAM-DRIV-GOV-001 | Work loses intent during decomposition. | HAM-MOTI-GOV-001: approved scoped assignment and explicit evidence oracle | Rejected ambiguous and out-of-scope grants; zero dispatch without valid criteria |
| HAM-DRIV-GOV-002 | Passing components may fail when combined. | HAM-MOTI-GOV-002: independent composition checks, early contract doubles, actual intended use | Composition failures caught before promotion |
| HAM-DRIV-GOV-003 | Concurrent workers can exceed resource or authority envelopes or mutate one another's work. | HAM-MOTI-GOV-003: bounded recursive delegation, enforceable isolation, root Git custody | Rejected grants, isolated source views, reserved versus consumed resources, no unauthorized mutation |
| HAM-DRIV-GOV-004 | Status claims conceal incomplete or lost evidence. | HAM-MOTI-GOV-004: immutable evidence, recursive test reporting, reproducible artifact seals | Resolvable provenance, exact artifact identity, mandatory checks distinguished from unknown/blocked |
| HAM-DRIV-GOV-005 | Toolchain or platform drift invalidates an accepted result. | HAM-MOTI-GOV-005: pinned builds/dependencies, compatibility matrix and independent reconstruction | Rebuild and regression status per supported target, invalidated decisions when inputs change |
| HAM-DRIV-GOV-006 | Unqualified workflow automation may block product delivery or undermine acceptance. | HAM-MOTI-GOV-006: self-contained/manual trusted path and measured adoption of improved proven providers | Independent release path; qualified provider/dependency replacement; lessons returned to reference projects |

| Capability ID | Observable feature | Responsible architecture IDs | SPEC groups |
|---|---|---|---|
| HAM-FEAT-GOV-001 | Authorized work and scoped assignments | HAM-ARCH-GOV-001 contract/authority registry; HAM-ARCH-GOV-002 scheduler | GOV-001–GOV-007 |
| HAM-FEAT-GOV-002 | Recursive coordination, contract-first implementation, micro-TDD | HAM-ARCH-GOV-002 scheduler; HAM-ARCH-GOV-003 dependency and event gateway | GOV-008–GOV-013 |
| HAM-FEAT-GOV-003 | Enforced isolation and controlled Git | HAM-ARCH-GOV-004 trusted execution and repository broker | GOV-004, GOV-006, GOV-014–GOV-019 |
| HAM-FEAT-GOV-004 | Independent composition, verification, validation and reconstruction | HAM-ARCH-GOV-005 evidence and acceptance service; HAM-ARCH-GOV-006 reproducible build and release service | GOV-013, GOV-016–GOV-022 |
| HAM-FEAT-GOV-005 | Recursive evidence and metrics | HAM-ARCH-GOV-003 event gateway; HAM-ARCH-GOV-005 evidence | GOV-023–GOV-029 |
| HAM-FEAT-GOV-006 | Qualified continuous delivery and learning | HAM-ARCH-GOV-005 acceptance; HAM-ARCH-GOV-006 release management | GOV-030–GOV-036 |

```mermaid
flowchart LR
    STRAT["Strategic intent"] --> DRIV["Driver: composition risk"]
    STRAT --> MOTI["Motivator: independent qualification"]
    DRIV --> MOTI
    MOTI --> FEAT["Feature: verified composition"]
    ARCH["Architecture: evidence and acceptance"] <--> FEAT
    FEAT --> SPEC["Atomic behavioral SPEC"]
    ARCH --> SPEC
    SPEC --> TEST["Executable test vectors"]
    TEST --> EVID["Observed evidence"]
    EVID --> DEC["Disposition on exact artifact"]
    DEC --> REL["Release decision"]
```

Store every typed trace edge with stable source ID, source revision, relation, target ID, target revision and provenance. Traverse both directions, preserve all distinct evidence and dependency identities, and detect dangling references before accepting a release. A source revision change shall invalidate affected decisions and cause impacted regression suites to rerun. Prior decisions remain immutable historical records, not silently rewritten. Historical evidence cannot substitute for current qualified evidence.

**Root trace reconciliation:** HAM-STRAT-GOV-* / DRIV-GOV-* / MOTI-GOV-* / ARCH-GOV-* / FEAT-GOV-* are subordinate refinements of HAM-STRAT-04,05 and HAM-ARCH-10/HAM-FEAT-10, with root driver/motivator pairs 07,08 and artifact/security ties 05,06,09,10 as applicable. They do not replace the canonical parent index.

### Assignment contract and recursively composed workforce

All work shall begin from authorized objectives and a versioned, machine-readable, human-approved assignment schema. The same schema applies to the root assignment, teams, subteams and individual workers. The sample below specifies minimum semantics; the concrete schema version and digest shall be recorded upon owner approval before autonomous dispatch; this example itself is not a historical approval.

```yaml
schema_id: ham.assignment
schema_version: 1
schema_digest: "<digest of approved canonical schema>"
run_id: "<UUIDv7>"
assignment_id: "<UUIDv7>"
revision: 1
attempt: 1
parent_assignment_id: "<UUIDv7 or null only for root>"
issuer: "<authenticated authority identity>"
owner: "<named accountable worker or team lead>"
acceptance_authority: "<accountable parent or root owner>"
objective_refs: ["HAM-SPEC-GOV-001@1"]
inputs:
  - artifact_id: "<content-addressed identity>"
    version: "<pinned immutable version>"
    allowed_access: read
outputs:
  - role: "<required producer output>"
    locator: "<private result path>"
criteria_refs: ["<SPEC + vector identities>"]
composition_criteria: ["<parent-level expected observable>"]
limits:
  maximum_depth: "<authorized bound>"
  active_slots: "<nonnegative integer>"
  retries: "<nonnegative integer>"
  wait_deadline: "<ISO-8601 UTC Z>"
  budget: "<numeric ceiling with currency/units>"
  cpu: "<explicit envelope>"
  memory_bytes: "<explicit envelope>"
  disk_bytes: "<explicit envelope>"
  network: ["<explicit permitted endpoints or empty>"]
scope:
  read_only_sources: ["<pinned source/subset>"]
  writable_parcel: "<unique assignment-specific location>"
  allowed_tools: ["<approved tool identities>"]
  denied_operations: ["git", "publish", "unauthorized_network"]
mandatory_independent_review: true
mandatory_critical_audit: "<explicit policy and applicability>"
required_return_sections:
  - manifest
  - assignment_and_prompts
  - output_artifacts
  - test_and_scan_results
  - review_and_audit_evidence
  - child_reports
  - events_and_decisions
  - metrics_and_costs
  - failures_blockers_limitations
```

A child can become a parent without changing its contract semantics; only authority, resources and authorized task scope bound recursion. A leaf is currently childless, not a permanent role. Exactly one parent accepts each nonroot assignment. When task partitioning provides measurable independently testable outputs and a parent-level composition oracle, the parent may create a team or swarm; do not manufacture a swarm solely to create activity. Select the smallest eligible set of producers/reviewers and least expensive qualified model/tool/runtime under the resource envelope and deadline, including expected rework and acceptance yield. Each child receives sanitized input versions and unique writable work; no role is entitled to broader scope than its parent. Enforce the intersection of grants down the tree, reserve aggregate resource availability before dispatch, reconcile actual use once, release idle capacity on durable dependency waits, respect cancellation and preserve all attempts and failures.

Peer collaboration is separate from formal authority. A scoped team gateway handles authorized progress, WIP questions, peer review and dependency requests. A dependency can be resolved only by the named producer's independently qualified compatible artifact released via its accountable parent. A ready advertisement and provisional peer guidance never count as completed dependency qualification. ACK means responsibility accepted under an approved assignment; it is not a passing check, parent acceptance, Git commit, completed product or authorized publication.

```mermaid
flowchart TD
    Root["Human mission authority and trusted root"] --> A["Ring A: runtime and platform lead"]
    Root --> B["Ring B: cartridge and security lead"]
    Root --> C["Ring C: governance and evidence lead"]
    A --> A1["Leaf: renderer API"]
    A --> A2["Leaf: native adapters"]
    B --> B1["Leaf: package contract"]
    B --> B2["Leaf: importer and validation"]
    A1 -. "Authorized peer interface guidance" .-> B1
    A1 --> RA["A receives full child returns"]
    A2 --> RA
    B1 --> RB["B receives full child returns"]
    B2 --> RB
    RA --> QA["A independent composition review"]
    RB --> QB["B independent composition review"]
    QA --> Root
    QB --> Root
    C --> Root
    Root --> Q["Independent composite product qualification"]
    Q --> Accept["Accountable acceptance or hold"]
```

Full child return content travels upward intact or through immutable, resolvable authorized references. The parent preserves producer self-checks, peer exchanges, independent evaluator findings, critical auditor disposition, verified inputs, output artifacts, all child reports and unresolved obligations. A failed child returns the same structural sections, with unavailable artifacts or checks marked unknown, blocked, skipped or failed and the reasons; absence is not success. Private internal model reasoning is not an engineering artifact; retain authorized prompts, outputs, observable actions and decisions, not fabricated or hidden deliberation.

### Contract-first micro-TDD and recursive verification

Publish behavioral and API/ABI contracts before implementations. Compile/test consumers against explicit test doubles, then link actual qualified providers and verify boundaries and composed behavior. Keep API crates independent of concrete providers; the host composition root selects providers. Preserve acyclic direct dependency edges and verify feature/target build graphs. The normative source is the specification and declared data/behavior contract, not an informal diagram. Mermaid is an explanatory view except where a specified restricted grammar and independently validated compiler generate exact behavior. Praxis's currently inspected executable compiler supports a constrained finite-state-machine grammar, not arbitrary Mermaid. Any SPECTRA integration shall similarly use a pinned, qualified compiler and test vectors.

Micro-iterations SHALL follow a controlled lifecycle: plan/authorize, claim, demonstrate the expected failing assertion for a missing/incorrect requirement, implement, green rerun, refactor, impacted and parent regression, independent review, acceptance, trusted promotion and release verification. Never treat infrastructure failures, unrun tests, incomplete evidence or self-review as expected TDD failures. Rejections create revised attempts linked to the original task. Mandatory boundaries use negative tests and failure injection before enabling third-party execution or autonomous publication. Spec changes require a recorded decision, impact analysis and test/oracle revision; never weaken an oracle merely to make a build pass.

```mermaid
stateDiagram-v2
    [*] --> Proposed
    Proposed --> Ready: Valid authorized assignment
    Proposed --> Held: Invalid grant
    Ready --> Red: Claim and ACK
    Red --> Green: Expected failure then passing change
    Green --> Refactor: Preserve green
    Refactor --> Review: Regression passes
    Review --> Red: Rejected new revision
    Review --> Accepted: Independent gates pass and parent accepts
    Review --> Held: Mandatory evidence missing
    Accepted --> Released: Authorized root promotion and verification
    Held --> Ready: Authorized remediation
    Released --> [*]
```

Every test grouping is a suite, including a suite of one atomic test, and every suite belongs to a recursive result hierarchy. Tests are categorized by purpose (unit, contract, integration, regression, negative, property, fuzz, security, performance, device, UX/accessibility, reproducibility, end-to-end) but share one result model. Preserve an immutable test identity containing baseline, SPEC, vector and version, and a separate execution/attempt ID. Roll up unique atomic tests once per ancestor; coverage uses the union of eligible line/branch identities for the same revision and denominator, never an average of percentages. Keep traceability/requirement satisfaction, assertion, line, branch, mutation and platform/device coverage separate. Mandatory suites with unknown, unavailable, blocked or skipped cases cannot authorize an unconditional release. Report counts and explicit exclusions; targets >90% line and branch coverage for applicable engine logic, with a documented improvement target of 100%, are engineering objectives, not measured claims or grounds to force tests for unreachable code.

### Isolation, trusted repository custody and asynchronous orchestration

The root broker owns Git checkouts, versioned branch names, staging, inspection, commits, integration, rollback selection, tags, pushes and releases. Worker agents receive only their authorized sanitized read-only input snapshots and their own writable worktree or parcel. Remove Git metadata, credentials, remotes, live sibling/parent write views and undeclared tools or network. On Linux prefer eligible `bwrap`, then container isolation, then VM when qualified to enforce the grant; no use of an inadequate backend simply for convenience or cost. Each newly delegated descendant requires broker-provisioned enforceable isolation. If no backend qualifies, hold dispatch or use a separately defined authorized trusted manual development path with explicit limits. Do not claim containment without evidence. Execution isolation of workers differs from product cartridge sandboxing and both need independent qualification.

The root must act against an explicitly pinned repository base and immutable acceptance identity. Serialize conflicting Git/host operations, refuse unowned/symlinked paths and stale approvals, use conditional ref updates, preserve records for rejected, superseded and retired attempts, and reconcile partial external effects after interruption. Do not auto-resolve conflicting branches or retry an ambiguous external effect without inspecting current target state. No worker command or actor label is sufficient proof of host authorization. Concurrency is scoped to independently deliverable work; intersecting changes require recorded sequencing/reconciliation and a fresh reviewed integrated tree. Commit integration is fast-forward or explicitly reviewed reconciliation against the new base. Agents and swarms cannot publish repositories, push changes or create official release tags. Only the root may undertake such actions under explicit human-approved publication authority.

No GitHub push, external release, App Store/Play Store submission, or edits to reference projects are authorized by the approval to prepare this baseline. A separate human release approval binds the exact inspected artifact and destination. Local artifacts and Library snapshots may be produced under the authorized local work scope; do not confuse them with a published release.

### Candidate sealing and two independent gates

```mermaid
flowchart TD
    T["Return complete tree, outputs and evidence"] --> S["Revoke all writers; seal exact tree, base and artifacts"]
    S --> A{"Gate A: source, security, quality and evidence inspection"}
    A -->|Pass| B{"Gate B: independent clean rebuild, bytes and behavioral qualification"}
    A -->|Fail| R["Record findings; new attempt and new seal"]
    B -->|Fail| R
    R --> S
    B -->|Pass| P{"Explicit accountable parent acceptance"}
    P -->|Hold/reject| H["Preserve outstanding obligations"]
    P -->|Accept| G{"Root rechecks approved base and authorization"}
    G -->|Base or seal changed| R
    G -->|Match| C["Conditional promotion; one recorded commit"]
    C --> V["Verify exact merged and packaged content; release only with authority"]
```

**Gate A** inspects the immutable candidate's exact source, required docs, provenance, logical trace edges, tests, source/binary and dependency scanning, licenses, unsafe code, required sandbox permissions, error/recovery paths, interface conformance and review findings. It cannot qualify a different tree or replace evidence with an attestation where direct observation is required.

**Gate B** uses an independent nonproducer reviewer and isolated clean environment when available, pinned toolchain and dependencies, declared build inputs and deterministic commands. Verify each designated artifact byte for byte (not solely checksum; report both SHA-256 and SHA-512 on independently computed bytes) against the producer's sealed candidate, execute applicable specifications and impacted regressions, independently validate intended use, and test composed system behavior. Compare exact artifacts only within matching OS/architecture/toolchain/build profile; compare canonical unsigned or deterministically reproducible artifacts separately from signatures, certificates, initial timestamps and store re-packaging that may legitimately differ. Document nondeterministic bytes explicitly; do not falsely claim bit identity for a signed package or unsupported target. Compare deterministic simulation/replay state separately from rendered GPU image output across devices using declared image comparison tolerances and perceptual/visual checks. Rebuilding the same source qualifies reproducible build, not independent reimplementation from specifications.

For strong independent reconstruction evidence, isolate an evaluator from producer write paths and hidden reference artifacts as appropriate; never disclose the authoritative comparison bytes or held-out oracle before the relevant output is sealed. A separate specification-driven reconstruction experiment receives only the versioned public specification, interfaces, constraints and acceptance contract, not original implementation, and evaluates independently implemented outputs for behavioral conformance, not arbitrary code or byte-equivalence. The tests must faithfully reflect intended use, including real gameplay. Retain code/toolchain and fixture qualifications separately from the immutable artifact. Gate A and Gate B results record the exact seal, pinned base, input artifact IDs, output artifact lengths/digests, reviewer identity, independence evidence, tool versions, observed results, status and UTC. Independent critical audit is separate from producer self-check, peer review, evaluator qualification and accountable acceptance; critical security, signing, release and destructive-recovery obligations cannot be accepted while their required critical audit remains unstaffed.

### Event, evidence and reporting contract

Use append-only versioned event records with UUIDv7 identifiers where applicable, explicit UTC timestamps in ISO-8601 Z notation, actor and scope, run/ring/assignment/attempt/correlation IDs, payload artifact references, previous/resulting persisted versions, and operation identity. Offer durable NDJSON export and machine-readable schemas. Store accepted commands, resulting state and outbox atomically where their storage transaction supports it. Apply incoming events idempotently; identical IDs and payloads replay the recorded outcome, conflicting content under an existing ID is rejected. An external Git, signing, packaging, or publication operation must be reconciled on restart using persisted operation identity and target evidence; never promise distributed atomicity across independent stores. Distinguish authoritative durable state from projections.

```json
{
  "schema": "ham.engineering.event.v1",
  "event_id": "<UUIDv7>",
  "timestamp": "<ISO-8601 UTC Z>",
  "type": "candidate.qualified",
  "actor": "<authenticated evaluator>",
  "run_id": "<UUIDv7>",
  "assignment_id": "<UUIDv7>",
  "attempt": 1,
  "correlation_id": "<UUIDv7>",
  "operation_id": "<stable idempotency key>",
  "scope": "<authorized boundary>",
  "previous_state_version": 8,
  "resulting_state_version": 9,
  "evidence_refs": ["sha256:<digest>"],
  "candidate_seal_id": "<immutable seal identity>"
}
```

A return/evidence manifest shall include actual output identities, source and build environment identity, assignment revision, prompt and criteria references, declared outputs including failures, producer and evaluator records, raw test/scan output, audit/acceptance decisions, dependency-consumption graph, resource reservations/consumption, child returns and process learning. Keep private credentials, tokens, personal data and unrelated source out of shared/public reports and exports. Raw, sensitive, access-controlled evidence remains referenced only if the receiver is authorized; unresolved mandatory evidence or a missing required artifact blocks acceptance. No fabricated percentages or "pass" labels without executable evidence. Progress and summary reports are projections, not replacements for underlying evidence.

Define HAM-native versioned normalized test/coverage evidence sufficient to express recursive suite identities, atomic tests and attempts, assertions, expected and observed results, outcome class, timestamps, elapsed time, artifact revision, environment, coverage denominators and covered sets. Retain native tool outputs and qualified converters into commonly supported formats (for example JUnit XML, coverage and diagnostic reports) without losing native evidence. UTCRS integration is a versioned adapter: once an authorized pinned UTCRS contract is available, demonstrate lossless or explicitly documented mapping, verify nested suite/attempt semantics and report unsupported fields. A missing UTCRS service must not prevent local testing or reconstruction; do not falsely label unverified evidence "UTCRS compliant".

Measure engineering process outcomes by accepted value and evidence, not agent count: work planned/completed/blocked, lead time and summed worker time (separate), expected/actual spend (currency/units), budget reservations, accepted yield, cost per accepted increment (undefined at zero accepted), failure types/rework, dependency wait and replay recovery, integration mismatch frequency, independent gate results, release rollback, scan freshness and qualification gaps. Unknown cost is explicit and causes an incomplete aggregate; shared evidence is deduplicated without losing trace links. All improvement proposals have a hypothesis, baseline, bounded trial, independent evaluation, human-approved adoption, versioned policy and measurable regression-triggered rollback. Feedback to Praxis/Workforce is a report, not a direct edit.

### Normative governance specifications and executable acceptance vectors

Each row is an atomic MUST/SHALL contract. Each vector supplies a concrete test input/action and expected result. The test harness SHALL create independently identified TEST_CODE cases and retain native evidence. Test identifiers use HAM-TEST-GOV-NNN-A/B corresponding to specification HAM-SPEC-GOV-NNN; append more vectors without renumbering. The tables describe expected behavior; **all vectors are initially unexecuted unless separately qualified evidence says otherwise**.

| SPEC ID | Normative behavior | A — input and expected result | B — negative/recovery input and expected result |
|---|---|---|---|
| HAM-SPEC-GOV-001 | Validate objective, named owner, scope, expected observable, outputs and acceptance authority before dispatch. | Assignment with authorized input, output and criterion is eligible. | Remove measurable criterion or owner; INVALID_CONTRACT, no worker launched. |
| HAM-SPEC-GOV-002 | Interpret all root/team/leaf work against a versioned approved template ID/digest. | Three roles supply valid fields under same approved template; all admitted. | Unapproved template hash or expanded grant; deny dispatch/ACK and record reason. |
| HAM-SPEC-GOV-003 | Preserve versioned bidirectional STRAT/DRIV/MOTI/ARCH/FEAT/SPEC/TEST trace edges. | Query SPEC and reverse TEST returns same revision and trace. | Introduce nonexistent target; trace validation fails and release held. |
| HAM-SPEC-GOV-004 | Delegation grants shall be intersections of ancestral scope and resource grants. | Parent can read X,Y and write P, child requests X and a scoped subparcel; accepted only within grant. | Grandchild requests read Z or sibling writable path; deny entire unauthorized grant, zero dispatches. |
| HAM-SPEC-GOV-005 | Each nonroot assignment reports to exactly one accountable parent; any leaf can become a parent under authorized bounds. | Authorized child creates qualifying nested leaf; record single immediate parent and recursive return. | Add second parent or exceed depth bound; reject and preserve prior graph. |
| HAM-SPEC-GOV-006 | Reserve resources before dispatch and reconcile once under the inherited ceiling. | Budget 100 units, 30 consumed, 50 reserved, request 20; eligible. | Request 25 in same state; wait or replan, no over-reservation. Duplicate completion must not charge twice. |
| HAM-SPEC-GOV-007 | Choose smallest eligible qualified team and lowest expected eligible cost preserving independence and deadlines. | One qualified producer and separate reviewer satisfy criteria; no additional producer. | Cheapest worker lacks required device or isolation; exclude before cost comparison; hold if none eligible. |
| HAM-SPEC-GOV-008 | A consumer may use a contract double before actual provider, and qualified composition must use actual provider. | Build/test game consumer with mock API; run subsequent real provider contract and end-to-end vector. | Mock passes but actual API returns wrong convention; parent qualification fails. |
| HAM-SPEC-GOV-009 | Micro-TDD requires authorized owner, designated red assertion, green and regressions. | Claim; designated assertion fails; changed implementation passes then regression passes; proceed to Review. | Infrastructure outage as red proof, pass before expected failure, or blank evidence; reject transition. |
| HAM-SPEC-GOV-010 | Only independently qualified compatible named producer output can release required joins. | Need provider P v1 and qualified P v1 arrives; resume once. | Receive provisional P v1 or qualified other producer, incompatible revision, duplicate or stale attempt; no invalid release. |
| HAM-SPEC-GOV-011 | Independent ready tasks run within capacity while blocked tasks retain durable wait subscriptions. | A waits for B on one slot; A releases slot, B runs, A later resumes. | Restart midwait or duplicate dependency event; restore one subscription and no duplicate transition. |
| HAM-SPEC-GOV-012 | Dependency cycles, bounded retries, deadlines and cancellations shall be detectable and recorded. | A waits B, B waits A; detect cycle and hold/replan bounded work. | Deadline/retries exhausted or canceled worker; revoke dispatch/grant, reconcile resources, retain evidence and blocker. |
| HAM-SPEC-GOV-013 | Parent integrates actual child artifacts and all mandatory reports, validates composed intended behavior. | Engine and cartridge exchange valid state under same contract and parent replay passes. | Both children individually pass, but state representation differs at boundary; parent fails and records both passing child results plus integration failure. |
| HAM-SPEC-GOV-014 | Trusted broker provisions enforceable per-assignment isolation, denies Git/credentials/unauthorized views. | Two workers write same basename in separate parcels; each sees own bytes only. | Backend cannot hide live parent worktree or network; broker refuses dispatch. |
| HAM-SPEC-GOV-015 | Scope-authorized peer guidance and formal delivery are distinct. | Authorized peer asks interface question via gateway; record scope, no join completion. | Producer sends formal report directly to unauthorized peer; reject; only parent may release accepted report. |
| HAM-SPEC-GOV-016 | Seal candidate after all writer revocations, with exact source/base/output identities. | Verified writer count zero, stable tree and outputs; establish S1 seal. | Live writer or artifact mutation; deny seal or invalidate it, no gate on stale candidate. |
| HAM-SPEC-GOV-017 | Gate A must inspect exact sealed candidate and mandatory security/quality evidence. | All designated checks and independent inspection pass on S1; allow Gate B. | Source/license vulnerability, missing scan, incompatible dependency or invalid trace; hold, return diagnosis, reseal corrections. |
| HAM-SPEC-GOV-018 | Gate B requires independently reconstructed designated bytes and independent behavioral verification and validation. | Clean rebuild of unsigned candidate with matching toolchain and inputs produces byte-equivalent outputs; both digests and tests pass. | Change one rebuilt byte, or match bytes but fail intended gameplay; fail gate. |
| HAM-SPEC-GOV-019 | Parent and root promotion require independent appropriate reviews and exact base binding. | S1 gates pass, authorized parent acceptance, unchanged base; one conditional commit with provenance. | Producer self-approves, audit absent, or base changes; deny authorization/commit; new seal/gates for new base. |
| HAM-SPEC-GOV-020 | Separate spec-driven implementation reconstruction from same-source reproducible build. | Independent implementation receives spec/API/vectors but not original source, passes designated behavioral suite; record conformance experiment. | Report bit identity merely because behavior matches; reject claim. |
| HAM-SPEC-GOV-021 | Declare reproducible scope per platform and normalize only permitted nondeterminism. | Same Linux x86-64 pinned profile produces matching canonical artifacts; record exact compare. | Compare signed macOS/iOS package bytes across distinct certificates/targets or mask unexplained byte differences; reject byte-identical claim. |
| HAM-SPEC-GOV-022 | Separate deterministic state verification from device-rendered comparison and performance. | Identical simulation input/seed/ticks produces exact canonical state; approved GPU tolerance passes visual check. | Render diff above declared tolerance or state checksum mismatch; fail respective test; no visual pass can substitute for state pass. |
| HAM-SPEC-GOV-023 | Represent every test grouping as recursive suite with unique test and attempt identifiers. | One-test child suite plus nested child suite of three unique tests; parent total=4. | Empty required group, invalid duplicate ID or cyclic hierarchy; reject before execution. |
| HAM-SPEC-GOV-024 | Aggregate unique covered identities and explicit denominators for same source revision. | Two suites cover branches 1–6 and 5–8 from same ten branches; report 8/10, not 10/10. | Mix different revision denominator silently; invalid aggregation; report separate scopes. |
| HAM-SPEC-GOV-025 | Unknown, blocked, skipped and failed evidence remain distinct and cannot satisfy mandatory criteria. | Required suite has 9 pass, 1 mandatory blocked; qualified status remains held. | Report 100% because blocked case omitted; reject projection. |
| HAM-SPEC-GOV-026 | Bind every test/check/decision to exact artifact, inputs, reviewer, revision and environment. | Follow decision to check, SPEC, artifact, output bytes and child provenance; all resolve. | Substitute manifest or unreachable evidence; reject package, preserve failed verification. |
| HAM-SPEC-GOV-027 | Event application and external promotion shall be idempotent and recoverable. | Replay same operation/event and same payload; recorded outcome, no extra commit. | Same ID different payload or crash with uncertain effect; reject conflict or hold for reconciliation, no blind retry. |
| HAM-SPEC-GOV-028 | Preserve native test results, normalized report and independently qualified UTCRS adapter mapping. | Nested fixture exports unique counts and native records; if adapter is qualified against pinned contract, compare expected mapping. | UTCRS unavailable or schema unverified; native path succeeds, adapter status blocked/unqualified, no false compliance label. |
| HAM-SPEC-GOV-029 | Aggregate resource/cost metrics without suppressing unknowns or double-counting evidence. | Two reports share one evidence ID and one cost unknown; count shared record once and mark cost incomplete. | Replace unknown with zero or divide by zero accepted results; reject derived cost claim. |
| HAM-SPEC-GOV-030 | Version and qualify improvement experiments separately from production policy. | Candidate process change passes scoped trial and independent evaluation, receives human approval; activate version. | Regression threshold violated; restore prior policy and preserve evidence. |
| HAM-SPEC-GOV-031 | Each release requires complete applicable contract, security, licensing, platform and regression gates. | All mandatory evidence resolves to approved exact candidate, including platform qualification; eligible for release decision. | Device unavailable, security scan stale per policy, or gate absent; hold that target; report unqualified status. |
| HAM-SPEC-GOV-032 | Human approval of scope and artifact shall precede repository push, tagging and publication. | Explicitly approved artifact and destination; root publishes once and records outcome. | Scope-only approval or prior draft approval; no publication or reference-project modification. |
| HAM-SPEC-GOV-033 | Preserve previous qualified releases, dependency-complete export, recovery and rollback evidence. | Previous qualified package and current approved package retained; rollback restores known release with compatible or explicitly migrated state. | Missing prior artifact or unsupported data migration; block unsafe rollback, retain original data. |
| HAM-SPEC-GOV-034 | Re-evaluate affected artifacts and invalidate acceptance when required inputs, signatures, policy or base change. | Provider v2 supersedes v1, dependency graph identifies affected consumers/tests, requalify those. | Reuse old acceptance on changed SHA without qualification; deny promotion. |
| HAM-SPEC-GOV-035 | Report deviations from read-only Praxis/Workforce references without modifying them. | HAM finds GPU reproducibility mismatch and records evidence-linked proposal for reference owner. | Worker attempts write to reference repository or unilateral update of reference baseline; deny and log. |
| HAM-SPEC-GOV-036 | Work may bootstrap with trusted manual release path where automated orchestration is unqualified, preserving identical contracts and gates. | Qualified local human executes declared tests and independently reviews, with unavailable automatic dispatch explicitly noted. | Treat unverified shared-workspace delegation as certified physical containment or independent rebuild; deny misleading qualification. |

### Qualification scenarios beyond component tests

| Suite/vector | Purpose | Input and expected observable |
|---|---|---|
| HAM-SUITE-GOV-E2E-001 | Seal and integrated release | Import independently built runtime and first cartridge, exercise 2D/3D transitions, settings and score integrity in composed native and browser targets; verify actual source and package identities, no promotion until independent composed checks pass. |
| HAM-SUITE-GOV-E2E-002 | Unsafe package and developer isolation | A deliberately malformed package and an unqualified isolation backend each trigger their respective controlled denial; no package execution, no host mutation, no claim that worker isolation and runtime containment are interchangeable. |
| HAM-SUITE-GOV-E2E-003 | Supersession and restart | Qualify candidate S1; change a dependent API revision; lose promotion acknowledgment; recover journal, invalidate affected suites, resolve external effect and permit exactly one new approved promotion under current base. |
| HAM-SUITE-GOV-E2E-004 | Recovery/reconstruction | Export exact approved runtime/cartridges/specs/source/deps/build instructions/test evidence; disconnected independent clean environment rebuilds designated artifacts and passes byte and behavioral checks. Document tooling requiring separate licensed provisioning. |
| HAM-SUITE-GOV-E2E-005 | Cross-platform release | Native desktop, browser and mobile matrices have distinct evidence, reproducible scopes, graphics/performance thresholds and platform limitations. Absent physical-device or signing/policy evidence blocks those claims without falsely reducing another platform's status. |
| HAM-SUITE-GOV-E2E-006 | Product and process independence | Execute a bounded reference implementation with local test stack and no live Praxis service, demonstrate separately qualified manual path, generate adapter/feedback evidence for Praxis, Workforce and UTCRS without editing any reference source. |

### Milestone sequencing and release rules

Product version is `0.0.1` for the first qualified HAM release; first distributable snapshot is `001` (separate from SemVer). Milestones and WIP revisions record progress, not release certification. Cartridge/runtime API versions are separately declared and compatible according to their contracts. A milestone may produce a usable, verified local increment before final distribution; every promoted increment remains traceable and reversible, and final release requires *all* mandatory applicable criteria. This is the proposed milestone ordering, subject to human scope decisions without silent deletion of obligations:

| Milestone | Evidence required to exit |
|---|---|
| 01 — formal baseline | Approved strategy/drivers/motivators/architecture/features/specifications, contract and requirement trace index, explicit open decisions, source reference record and Codex handoff |
| 02 — interfaces and acceptance harness | API crates/ABI, schemas, capability contracts and executable conformance fixtures published internally; consumers work against doubles; negative paths hold |
| 03 — early integration | Native Rust and browser/WASM proof targets, core state/dynamic graphics modes, input abstraction and offline feasibility; meaningful performance observations, no unqualified platform claims |
| 04 — first complete cartridge vertical slice | Original Asteroid Belt with distinct gameplay profiles, install/run/package/debug/recovery/score/lives/difficulty and 2D/3D transitions; integrated tests and inspection, not a stub |
| 05 — lifecycle tooling | Package validator/scan/repair, SDK/Studio, debugger, deterministic replay, version enforcement and negative safety fixtures |
| 06 — self-export / independent reconstruction | Complete standalone system/specification/source/toolchain dependency inventory, reproducible designated artifacts, disconnected rebuild and separate specification-driven experiment evidence |
| 07 — multiplayer and input qualification | Offline/same-device and LAN gameplay, formal synchronized state/authority, networking adapters, input accessibility and responsive device behavior |
| 08 — expanded library and platform matrix | Additional original cartridges, native Linux/Windows/macOS/mobile and browser targets, physical-device and OS/version evidence; no claims beyond qualified capabilities |
| 09 — independent production review | All mandatory gates, recorded approval for exact release/destination, signed checksums/metadata where supported, rollback and complete preserved engineering evidence |

A release manifest shall identify version, snapshot, source tree/commit, crate and ABI versions, candidate seal and build profiles, platform/CPU/OS support, artifact digests and sizes, source and license notices, SBOM, dependency versions, scan date/database identity and findings, native result files and recursive reports, toolchain/SDK, qualified environment and known limitations. Package source/dependencies and offline build materials to the extent permitted by applicable licenses; if proprietary platform toolchains must be provisioned separately, state exact prerequisites, permitted acquisition and provisioning procedure. Do not misrepresent a network-dependent signing, store approval or development environment provisioning process as offline reconstruction. User-facing HAM runtime/offline operation keeps installed authorized gameplay independent of network services. Reproducible archive generation uses a fixed documented canonical ordering, permissions and timestamp policy plus deterministic compression, verified against designated release artifacts. Keep original exported/source artifacts immutable, retain remediation history, and do not claim a repaired artifact still has its original signature if bytes changed.

### Independent parent integration review checklist

Before baseline acceptance: verify every explicit user-approved feature is captured in atomic testable contracts; distinguish confirmed decisions from reasonable assumptions, proposals and limitations; ensure no scope from earlier agreements is silently removed; ensure no protected game's assets/levels/rules are reproduced as exact clones; check original cartridge examples implement broad gameplay genres; verify artifact names, AGPL-3.0-only for official HAM and cartridges, third-party cartridge open-source admission plus compatibility and platform checks; confirm native-first Rust and browser parity, mobile rolling compatibility and store constraints; verify independent reconstruction vs bit reproducibility are separate; verify read-only reference sources and no false claim of qualified swarms/sandboxes; ensure all requirements have vectors, unique IDs and declared suite links; render/check every Mermaid diagram in the planned documentation workflow; preserve every failure and blocked outcome; flag any unexecuted test, unqualified target or unresolved approval. Baseline review is distinct from executable product acceptance.

### Proposed feedback to reference projects (read-only recommendations)

1. Praxis and Workforce should make *artifact equivalence scope* explicit for multi-target builds: compare sealed matching target/profile outputs, separate unsigned canonical reproducibility from signing/store metadata, explicitly distinguish spec-driven behavioral reconstruction.
2. Add cross-device graphics oracles that separate exact simulation state from tolerated perceptual GPU differences and measurable performance/input latency. Test harness documentation should define fixtures, tolerance ownership, target device/profile and pass/fail oracle before testing.
3. Use HAM's independent cartridge/provider integration as a test of actual composed behavior, negative archives/recovery and cross-boundary capability isolation; a passing harness or mock may not authorize real execution.
4. Add independent adversarial qualification of work-parcel isolation separately from runtime cartridge sandbox enforcement, with fail-closed behavior for unqualified backends. Record inability to enforce rather than equating shared collaboration tools with broker-provisioned isolation.
5. Measure per accepted result, platform-specific test availability, blocked mandatory suites, scan freshness, evidence deduplication and coverage identity unions; improve UTCRS adapter only after observing and qualifying actual cross-system semantic mapping.

These are engineering hypotheses and review items, not observed HAM failures or completed corrections to either reference project. Only the appropriate project owner may authorize changes.

## 8. Cross-cutting acceptance and qualification

### 8.1 The test model

A leaf test is an atomic test in a suite; every suite may contain other suites or leaves. Suite purpose (unit, integration, end-to-end, regression, acceptance, security, performance, usability, recovery) is orthogonal to hierarchy. A positive local result is not sufficient for system release. Test attempts retain stable specification/vector identity and separate attempt identity. Roll up distinct leaves once, preserve attempts, and report blocked/skipped tests separately rather than interpreting them as passes. Track branch and line coverage, mandatory requirement coverage, mutation and property-testing results distinctly. Target >90% branch and line coverage for applicable engine logic; aspire to 100% without gaming the metric. Dataset size, throughput and suite count expand as the system grows, driven by testable behavior and risk rather than an artificial count. Record every excluded line/branch and every blocked mandatory vector with reason. A test count, green coverage chart or passing structural checker does not establish intended-use fitness.

```mermaid
flowchart TD
    Root[HAM release verification suite] --> H[Host and platform suites]
    Root --> C[Cartridge suites]
    Root --> X[Cross-component composition]
    Root --> E[Engineering governance and reconstruction]
    H --> L[Native Linux]
    H --> W[Windows / macOS]
    H --> B[Browser matrix]
    H --> M[Android and iOS device matrix]
    C --> A[Asteroid Belt]
    C --> R[Street Circuit]
    C --> D[City Shield]
    X --> I[Import and play]
    X --> T[Gameplay transition and scoring]
    X --> Z[Multiplayer and replay]
    E --> Q[Independent artifact qualification]
```

### 8.2 End-to-end acceptance vectors

These cases complement, rather than replace, the per-component acceptance vectors. Each fixture binds exact versions, seeded initial state and environment identity. The implementation must provide measurable oracles. Performance numbers are proposed initial engineering objectives until a reference-device benchmark is approved; they are not measured results.

| SPEC | Test input / action | Expected observation |
|---|---|---|
| HAM-SPEC-QUAL-001 | TEST-QUAL-001: install a qualified signed cartridge into native Linux and a qualified browser; play the same recorded 1,000-tick sequence. | Identical canonical simulation outcomes under the declared deterministic arithmetic profile; render differences do not change state. |
| HAM-SPEC-QUAL-002 | TEST-QUAL-002: switch 2D/3D 100 times at fixed tick boundaries, including rapid switching and graphics context loss. | No restart, no resource leak above documented tolerance, state hash unchanged by render-only toggles; graceful fallback and diagnostics. |
| HAM-SPEC-QUAL-003 | TEST-QUAL-003: equivalent keyboard, touch and physical gamepad action trace. | Same normalized action events and expected simulation outcomes; touch multitouch can move/aim/fire simultaneously. |
| HAM-SPEC-QUAL-004 | TEST-QUAL-004: disconnect external network after completing installation, play, save, restart, export docs and cartridge. | Operations complete locally; no mandatory external network; LAN multiplayer remains possible on qualified local infrastructure. |
| HAM-SPEC-QUAL-005 | TEST-QUAL-005: run two clients with different render modes, same cartridge and rule profile, simulated latency/loss. | Authoritative game-state reconciliation yields declared convergence; render mode is private per player; invalid client mutation rejected. |
| HAM-SPEC-QUAL-006 | TEST-QUAL-006: import malicious-path, duplicate-entry, decompression-bomb, malformed-WASM and incompatible-cartridge fixtures. | Reject before execution; no writes outside staging; diagnostics preserve evidence; no claim that a clean scan alone proves safety. |
| HAM-SPEC-QUAL-007 | TEST-QUAL-007: damage generated artifact in a valid cartridge, run fsck/repair to a new output. | Original bytes untouched, repaired artifact reconstructed from verified source, integrity rechecked, signature state explicitly changed until resigned. |
| HAM-SPEC-QUAL-008 | TEST-QUAL-008: export documentation/source/evidence from a running HAM host; clean provisioned environment builds designated unsigned output. | Independent rebuild exact byte comparison and two independently calculated digest comparisons pass, or gate fails and preserves mismatch. |
| HAM-SPEC-QUAL-009 | TEST-QUAL-009: give independent team solely approved specifications, inputs, assets they are authorized to use and acceptance suite, not original implementation. | Alternate implementation satisfies all mandatory behavioral/interface and intended-use tests; different implementation bytes are permitted. |
| HAM-SPEC-QUAL-010 | TEST-QUAL-010: execute supported mobile OS/device cases, including Android 14–17 baseline, portrait/landscape, background interruptions and unsupported GPU. | Every claimed required capability passes per qualified channel; unsupported feature documented explicitly and no false parity claim. |
| HAM-SPEC-QUAL-011 | TEST-QUAL-011: start with pre-existing fixed competitive score, increase lives midgame, restore default controls/mode and finish. | Session remains in assisted class; earlier competitive score intact; clear evidence trail. |
| HAM-SPEC-QUAL-012 | TEST-QUAL-012: two components pass individual fixtures but fail a parent integration fixture. | Parent qualification and release blocked; both local reports retained and actionable composition finding recorded. |
| HAM-SPEC-QUAL-013 | TEST-QUAL-013: mutate sealed candidate by one byte after independent review or change parent base before promotion. | Stale decision refused; new seal and both qualification gates required. |
| HAM-SPEC-QUAL-014 | TEST-QUAL-014: fail store/entitlement/signing or license qualification for distribution channel. | That channel is marked blocked, not certified; qualified artifact/source remains downloadable where authorized. |
| HAM-SPEC-QUAL-015 | TEST-QUAL-015: run repeated deterministic benchmark workload using same seed and renderer settings on designated baseline devices. | Capture startup time, load time, frame p50/p95/p99, input latency, memory, CPU/GPU and power where measurable; regressions judged against accepted benchmark envelope. |
| HAM-SPEC-QUAL-016 | TEST-QUAL-016: attempt outward publication to remote repository without recorded release authority. | No push, tag, store submission or public deployment; hold and record unfulfilled permission. |

### 8.3 Platform release matrix

Every release artifact declares its exact build target, OS/browser support window, features, toolchain digest, test summary, known limitations, license and signing status. An x86_64 desktop artifact is never mislabeled as ARM64. Native and browser host adapters share simulation and cartridge data types. Implementations are free to use platform-specific facilities via contracts; each adapter must pass the same conformance tests for its declared capabilities. Do not equate simulator-only testing with validated physical mobile hardware.

| Platform | Target distribution | Qualification |
|---|---|---|
| Debian/Linux | x86_64 and aarch64 native portable archives; optional desktop launcher/package | Linux runtime, graphics, controllers, offline, actual target architectures; ARM64 claim conditional on qualification |
| Windows | x86_64 and, if qualified, ARM64 signed/unsigned as applicable executable/package plus source archive | Native execution, DPI, gamepads, archive extraction, local persistence |
| macOS | Apple Silicon and Intel where qualified; app bundle and appropriate portable archives | Native graphics, input, signing status and supported OS |
| Android | Native app APK and AAB; ARM64 baseline, others by qualification | Current newest stable and preceding 3 release generations (at baseline Android 17/16/15/14 APIs 37/36/35/34); physical phones/tablets; Play and authorized private install channel separately |
| iOS/iPadOS | Native Apple build with signed package via authorized channel (App Store/TestFlight/eligible registered development or other lawful options) | Current stable + preceding 3 major release generations, not arithmetic on Apple's version numbers; phones/tablets; physical device, orientation, interruption and authorized cartridge execution |
| Browser | Self-contained web tar.gz, installable PWA via secure context/localhost | Chrome, Firefox, Safari across claimed desktop/mobile targets; service-worker and storage capability, WebGL2 baseline and fallback, supported gamepad/input |
| Headless | Native test/reconstruction/CLI executable by target | No graphics requirement for deterministic simulation, validation, packaging and evidence |

One archive is not presumed to install on every OS. Apple developer signing and distribution program may require owner enrollment, certificates/keys and macOS hosts; never export private signing keys inside the self-reconstruction bundle. Test and export package source can be self-contained even if final OS-vendor signing facilities require controlled external systems. Signing notarization/time-stamping can change finalized bytes; byte-for-byte reproducibility applies first to designated canonical unsigned artifacts, then verify signed artifact provenance, signature and correspondence. For browser-only use after provisioning, HTTPS/localhost is required for service-worker operation; opening arbitrary modules via file:// is not promised. Native-first avoids any mandatory browser for native gameplay.

### 8.4 Release gate

- Every mandatory requirement has applicable tests and accepted evidence, with approved scope and exclusions.
- Host and cartridge composition tests pass; blocked mandatory conditions prevent the corresponding release claim.
- Native artifacts, web artifacts, SDK, specification and individual cartridges are packaged independently and as a complete engineering snapshot.
- License/provenance and redistribution rights verified, no unknown-rights assets.
- Build reproducibility claims bind exact target, inputs, tools and designated outputs; independent verification and validation distinct from acceptance.
- Security scanner freshness and findings documented; sandbox enforcement independently qualified; no unverified claim of zero malware.
- Report frame performance, test coverage and compatibility evidence from real executions; if unavailable, say unavailable.
- Record version and artifact manifests, SHA-256 and SHA-512, applicable signed attestations, regressions and rollback procedures.
- Product authority approves publication separately from technical acceptance; source projects remain read-only.

## 9. Decision register and next action

| ID | Decision | Status |
|---|---|---|
| HAM-ADR-001 | Product name Hanaden Arcade Machine (HAM), repo hanaden-arcade-machine; version 0.0.1; discovery snapshot 001. | Adopted working baseline. |
| HAM-ADR-002 | Official project, Studio, SDK and official cartridges AGPL-3.0-only; third-party cartridges any recognized open-source license subject to compatibility and channel qualification. | Owner approved. |
| HAM-ADR-003 | Native-first Rust engine and web/WASM compatibility; no mandatory browser for native application; optional native platform-specific adapters and headless CLI. | Direction agreed after architectural discussion; renderer/library selection outstanding. |
| HAM-ADR-004 | Native mobile distribution first-class; rolling current + preceding three major releases, including Android 14–17 at baseline. | Owner approved; iOS analogous rolling window adopted. |
| HAM-ADR-005 | API-first traits + normative portable ABI/schema + executable conformance; independent game packages. | Owner direction adopted. |
| HAM-ADR-006 | Live 2D/3D with first 2D then last successful mode; support true spatial and planar game modes. | Owner approved. |
| HAM-ADR-007 | Local profiles, scores, separate assisted and mixed-rules classes; local and optional remote multiplayer. | Adopted; server authority/protocol requires qualification. |
| HAM-ADR-008 | Original games inspired by broad genres, reference commercial games not bundled/recreated. | Mandatory rights boundary. |
| HAM-ADR-009 | Complete SDK, Studio, validation/debug/fsck/repair, self-export and independent reconstruction; repair never changes original. | Owner approved. |
| HAM-ADR-010 | Praxis and Adaptive AI Workforce as read-only references; orchestrator-controlled Git; no GitHub push, tags or publishing without explicit authority. | Owner approved. |
| HAM-ADR-011 | Web and native cartridge sandbox backend, graphics library, signed manifest scheme and exact offline scanner/toolchain selected by measured prototype and policy qualification. | Open technical ADRs, not a license to weaken security. |
| HAM-ADR-012 | Initial vertical slice Asteroid Belt, then Street Circuit and City Shield, expanding through separately qualified cartridge deliveries. | Recommended engineering sequence; no claim these exist. |
| HAM-ADR-013 | Mobile storefront compliance, AGPL redistribution obligations and signing must be evaluated with platform-specific release evidence; no bypass or false promise of store admission. | Outstanding channel gate. |
| HAM-ADR-014 | Initial performance baseline, physical device matrix and resource budgets must be adopted from actual measurement; no ungrounded performance scores. | Outstanding measurement requirements. |

### Initial engineering increment

1. Pin the read-only reference sources and approved scope.
2. Establish a Git workspace owned by the trusted orchestrator; install/provision tools and dependencies, record source and version identity. Do not create/push a GitHub repository unless separately authorized.
3. Publish minimal compileable API crate, deterministic snapshot/action contract, cartridge manifest and vector fixtures. Consumers compile against mocks before implementations.
4. Build the minimal native Linux and browser host slice, then prove a common portable cartridge execution boundary; create original Asteroid Belt assets and game logic.
5. Integrate native and web rendering, keyboard/touch/gamepad input, live profile and assistance settings, catalog, save/replay, high scores and package import/export.
6. Exercise archive attack fixtures, resource isolation, fsck/repair, offline launch, source/spec export, clean rebuild and independent qualification. Measure actual performance.
7. Establish physical device and cross-platform qualification; do not claim untested devices or stores supported.
8. Expand to racing/defense reference cartridges and recursive integration suites; separately authorize subsequent production releases.

### Source provenance (read-only)

- Praxis repository (historical repository name SDLC-Agile-Kanban-TDD): https://github.com/hanasaki/SDLC-Agile-Kanban-TDD/tree/a8f6c75dffb8e16336da855a39447b818127a07cc021922ae1c0f85c2caeb0f9 — milestone 07, read-only. Read ecosystem/spec/PROJECT.md, projects/tdd/spec/PROJECT.md, projects/suites/spec/PROJECT.md, projects/orchestrator/spec/PROJECT.md, projects/specification/spec/PROJECT.md, projects/worktrees/spec/PROJECT.md and ecosystem/STATUS.md. The snapshot identifies itself as development, not production certified. Earlier root README uses ComBoard name; use the owner's Praxis product naming without editing source.
- Adaptive AI Workforce 0.0.2 Draft R1 Architecture Companion: https://chatgpt.com/library?file_id=libfile_fc063e9d08fc81919cab5aa7cf7119ef&account_id=personal — current saved companion located in this conversation, read-only; 788 lines as retrieved. No claim newer unsaved context was accessed.
- Adaptive AI Workforce 0.0.1 Final Engineering Specification: https://chatgpt.com/library?file_id=libfile_870fa30eb3608191a0a72bcdb7411a27&account_id=personal — read-only baseline reference.
- UTCRS: https://github.com/hanasaki/UTCRS — read-only, future integration seam; no production readiness is assumed, no dependency until provider and schema are qualified.
- Technical references: Rust WebAssembly target https://doc.rust-lang.org/stable/rustc/platform-support/wasm32-unknown-unknown.html; browser API bindings https://wasm-bindgen.github.io/wasm-bindgen/web-sys/index.html; WebGL2 https://developer.mozilla.org/en-US/docs/Web/API/WebGL2RenderingContext; service-worker offline constraints https://developer.mozilla.org/en-US/docs/Web/API/Service_Worker_API; Kotlin targets https://kotlinlang.org/docs/mpp-supported-platforms.html; Kotlin/Native memory https://kotlinlang.org/docs/native-memory-manager.html; AGPL text https://www.gnu.org/licenses/agpl-3.0.html; Apple App Review https://developer.apple.com/app-store/review/guidelines/; Apple build distribution https://developer.apple.com/documentation/xcode/distributing-your-app-for-beta-testing-and-releases; Android device/network abuse policy https://support.google.com/googleplay/android-developer/answer/16559646; Android API mapping https://developer.android.com/guide/topics/manifest/uses-sdk-element; Android 17 release https://developer.android.com/blog/posts/android-17-is-here.
- Current discussion decisions are incorporated in this baseline; author and acceptance authority must review the resulting exact candidate before implementation claims. The references inform HAM methodology rather than copying or modifying their implementations.

## 10. System lessons and retrospective evidence

The living engineering lessons ledger is a mandatory system output, not an optional end-of-project report. The companion Hanaden-Arcade-Machine-0.0.1-Engineering-Lessons-Ledger.md contains this increment's observed findings and detailed operating contract. Capture success, exceptional success, friction, design defects, severe incidents, near misses, unqualified risks, corrective actions and actual validation results as work happens. Each child contributes to its immediate parent; parent records integration-specific findings and links original evidence. The root guards against lost history, unsupported conclusions and inflated rollups. No modification to the reference projects is permitted; send evidence-based recommendations as separate deliverables.

| SPEC | SHALL | Test input / procedure | Expected observation |
|---|---|---|---|
| HAM-SPEC-LES-001 | Retain an append-only, versioned, durable system lessons record with context, assignment, evidence, expected/actual, impact, cause confidence, status, corrective action, owner and closure criterion. | Record a successful assignment and an integration failure, then amend the latter. | Both original lessons and linked correction remain discoverable and exportable; no overwrite of history. |
| HAM-SPEC-LES-002 | Distinguish excellent, worked well, worked poorly, actual severe incidents and unqualified risks; never convert a hypothetical adverse case into an observed incident. | Input a completed successful review, an observed blocked gate and an unexecuted malicious-package case. | Review and blocked gate are labeled with observed outcomes; unexecuted case is risk/test design only; no fabricated damage or metrics. |
| HAM-SPEC-LES-003 | Recursively report, preserve and deduplicate child lessons and evidence; capture additional parent integration findings. | Two child returns link the same incident evidence ID; parent adds a distinct integration failure. | Root reports two distinct incidents, all provenance links retained, no duplicated count and no lost original evidence. |
| HAM-SPEC-LES-004 | Alert parent to severe issues, preserve the failed state, record containment/recovery, create regression test and require evidence before closure. | Simulate sealed artifact mismatch, record incident, attempt closure before replay, then perform qualifying regression. | Initial closure blocked; exact evidence and impact retained; qualified correction closes incident without history deletion. |
| HAM-SPEC-LES-005 | Produce after-build retrospective/presentation with evidence links, successes, poor outcomes, actual severe failures, limitations, measurements and prioritized recommendations to each reference project. | Generate retrospective for a fixture with no severe incidents, two success notes, one friction note and one unqualified risk. | Explicitly states zero observed severe incidents for scope; each finding links exact evidence; unknown measurements identified; no source project changed. |
| HAM-SPEC-LES-006 | Ship the ledger, permissible referenced evidence and presentation source as part of self-export, with appropriate secret/privacy filtering. | Export offline after provision from a fixture containing permitted logs and a private signing key. | Ledger and authorized evidence reconstructable; private key excluded; omitted sensitive materials documented without revealing them. |

All six rows are allocated to milestones 01 (recording process/schema), 02 (automated contract checks) and 09 (final retrospective/export); severe issue reporting begins immediately, not after product completion. The root's current design-stage ledger is evidence of the practice only, not proof that an automated HAM lessons subsystem exists.

## 11. Toolchain provisioning and RTK agent command policy

**Owner decision:** mise is the project toolchain manager; agents must specify and use RTK through mise. The root shall maintain a project-local mise.toml and applicable lock/provenance files, with exact qualified versions, approved sources, release asset checksums and platform-specific variants. No global, floating latest, implicit PATH fallback, shell-piped installer, or unmanaged replacement is allowed for a qualified build. OS SDKs, native platform signing tools and other unavoidable external prerequisites are separately pinned and preflighted. Agents use the root-pinned same tool contract and shall not edit it or install alternate binaries without an approved assignment.

**RTK identity/licensing:** RTK means Rust Token Killer (rtk-ai/rtk), not the unrelated Rust Type Kit. The official RTK documentation distinguishes the Apache-2.0-only edition from the default distribution containing a source-available component. Adopt the open-source-only edition for HAM development, with explicit mise GitHub backend release asset selection (rtk-oss platform asset) or other approved mise-based source route that produces that edition; pin version and checksums before use. The binary remains named rtk. This is a toolchain policy, not a change to the AGPL-3.0-only project license. Official references: https://mise.jdx.dev/registry.html ; https://mise.jdx.dev/dev-tools/backends/github.html ; https://github.com/rtk-ai/rtk/blob/develop/docs/guide/getting-started/installation.md ; https://github.com/rtk-ai/rtk/blob/develop/docs/guide/resources/editions.md .

**Command evidence:** RTK may reduce routine agent console context; never allow tool output compression to lose raw authoritative logs, exit statuses, exact outputs intended for checksums, signed material, native test reports, security evidence or forensic evidence. For evidence-critical commands use the pinned underlying executable directly via mise with raw streams captured; agent summaries may use RTK separately. Preserve bypass reason, full logs in the evidence store, permissions and the original process exit status. RTK savings are measured only from actual evidence, not assumed.

| SPEC | SHALL | Test input / procedure | Expected observation |
|---|---|---|---|
| HAM-SPEC-TOOL-001 | Root SHALL specify a project-local mise tool manifest and pinned, approved tool identity, version, source, digest, platform and provisioning procedures. | Provision two environments from exact approved manifest; substitute unpinned or wrong executable on PATH. | Identical declared tool identities for same target; wrong executable or missing lock evidence blocks qualified build, no silent fallback. |
| HAM-SPEC-TOOL-002 | All agents SHALL resolve the authorized RTK (Rust Token Killer Apache-2.0-only edition) via mise and prove its source/version/identity before qualified dispatch. | Run mise exec -- rtk --version and mise exec -- rtk gain on approved tool; provide similarly named unrelated rtk or wrong edition. | Correct exact identity and provenance accepted; mismatch blocks dispatch/report; no assumption based solely on executable name. |
| HAM-SPEC-TOOL-003 | Each scoped agent SHALL use root-approved mise project tool versions and RTK for eligible routine commands, without modifying global tools or the root manifest. | Agent attempts alternate version or direct unrelated installation; then runs eligible approved read-only command through RTK. | Undeclared install/version refused; eligible command records tool identity and outcome. |
| HAM-SPEC-TOOL-004 | Evidence-critical commands SHALL preserve full raw stdout/stderr, native results, exit status and exact-byte artifacts without RTK filtering. | Test emits a long failure log and exit 1; RTK routine summary hides detail; run required raw evidence path. | Original log and exit 1 are retained, qualification fails, summary cannot override raw evidence. |
| HAM-SPEC-TOOL-005 | Toolchain provisioning SHALL be repeatable and offline-ready for declared builds after authorized provisioning, with fail-closed executable preflight and no hidden installer dependencies. | Remove browser executable while wrapper remains, disconnect external network after provisioning; run preflight and build. | Invalid wrapper identified before dependent work; qualified cached tools operate locally or explicit blocked prerequisite is recorded. |
| HAM-SPEC-TOOL-006 | Tool upgrades, pin changes and RTK enablement SHALL be explicit reviewed changes including license/provenance, qualified target, regression and resource impact. | Propose RTK edition/version upgrade and update manifest; attempt using upgrade without approval. | Candidate held until provenance and regression evidence accepted; prior pin remains reproducible; report measured savings only if known. |

Milestones 01 and 02 establish the tooling contract, actual provisioning and preflight, with platform qualification at 08 and requalification at 09. The present design environment does not expose mise or rtk on PATH, so the contract is specified, not demonstrated. The documentation draft was produced with available host tools; do not count those commands as mise/RTK conformance.

### Canonical index convention and status

Every atom in the tables maps to the canonical root STRAT/DRIV/MOTI/ARCH/FEAT graph through the generated index in the handoff. IDs of form TEST-FAMILY-NNN and HAM-TEST-FAMILY-NNN-A identify the same first vector for the given SPEC (the canonical ID is HAM-TEST-FAMILY-NNN-A); governance paired vectors use A/B. Cartridge cases may prescribe multiple actions inside one vector; split into independently identified executable sub-cases when creating fixtures without dropping any assertion. A suite's names and nested vector groupings remain separately traceable. No vector is marked executed in this candidate. Every mandatory requirement is allocated to at least one fulfillment milestone, with integrated requalification at 09. Exact product approval is independent of this structural inventory.


---



# Cabinet–cartridge execution model — authoritative revision
Copyright © 2026 Frederick Bloom. Design decision approved in conversation 2026-12-29.
**This supersedes the executable/native/WASM cartridge proposals** in the earlier baseline.

The cabinet owns a generic, built-in meta-game engine: scheduling, deterministic state,
collision/physics services, scene construction and rendering, audio, input, persistence,
scores, multiplayer, debugging, library, package validation and security. The cabinet is
implemented in Rust; a browser may run the cabinet's trusted Rust engine compiled to WASM.
WASM is a distribution format of the cabinet, never a cartridge payload.

Cartridges are **pure data**: declarative game metadata, validated assets, levels,
mechanics, scene/style declarations, rule graphs, a game-domain source language
(working name HGL), and its cabinet-specific validated bytecode. The bytecode is data to
a constrained interpreter built into every cabinet, not arbitrary native/OS/JavaScript/
WASM code. The cabinet interprets instructions and exposes only the defined game
operations. It never loads a cartridge DLL, runnable program, browser script, WASM,
native library or service executable, regardless of whether independently sandboxed.
No direct filesystem, network, OS, host device, dynamic code loading or shell access.

The HGL specification must define source grammar, types and semantics, category-specific
game behavior, appearance and feel, live 2D/3D representation, skill and rules changes,
controllers, deterministic multiplayer, compiler/decompiler/disassembly, debugger,
source maps, canonical serialization, verifiers, compatibility and migrations. A
canonical decompile must reconstruct equivalent source and exact canonical bytecode on
recompile; byte-identical original source requires separately preserved original text,
comments and formatting.

Resource controls remain necessary for hostile data: archive traversal/expansion,
content type limits, structured asset decoders, validation of typed VM instructions and
control flow, memory/fuel/stack budgets, deterministic calls, bounded loops and rendering
limits. Reject malformed content before interpretation; enforce runtime budgets
as defense in depth. A package scanner never proves arbitrary code or data harmless.

## Preview qualification boundary
The first original Asteroid Belt gameplay experiment embeds game-specific Rust/WASM
logic in the prototype cabinet, with a hard-coded numeric ABI and browser renderer.
It demonstrates live view, controls, scoring and offline delivery, **not a valid HGL
cartridge, generic meta-engine, VM/compiler/decompiler/debugger or data-only package**.
No third-party cartridge executes. This binary is only the first mechanics prototype.
New specialist contracts will supersede the legacy cartridge API/format before further
game implementation.

```mermaid
flowchart TD
 H[Universal cabinet: trusted Rust engine] --> V[Cabinet meta-game VM and verifier]
 H --> R[Host rendering input physics persistence]
 P[Cartridge tar.gz: pure game data] --> V
 P --> A[Declarative assets and levels]
 P --> S[Game language source and VM bytecode]
 S --> V
 A --> V
 V -->|Bounded game operations only| R
 V --> D[Debugger and deterministic replay]
```
