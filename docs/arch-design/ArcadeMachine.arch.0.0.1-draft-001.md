# Arcade Machine - browser architecture and design
## Scope and authority

The current release target is a browser game with offline play after initial installation. The player-facing release and its marketing site have separate entry points. This is the recovered design, not a release build. The [complete requirements and embedded suites](../../specs/engineering.md) are authoritative for individual requirements. [Browse the decomposition](../../specs/strategies/) or [inspect the frozen identity standards](../../specs/standards/).

## Boundaries and data flow

```text
marketing site -> configured release URL -> browser cabinet
                                              |
controls -> logical actions -> fixed-step simulation -> render/audio effects
                                    ^                    |
cartridge -> manifest/admission -> HGL verifier/VM       -> browser display
                                    |
                          bounded state -> save/replay -> local storage
```

1. **Installation and launch.** Fetch the release and admitted cartridge assets on first use. Verify completeness before marking the installation playable. On later offline launch use the local snapshot. Missing required bytes produce a visible diagnostic before the first simulation tick.
2. **Execution.** A cartridge supplies declarative game content. The cabinet owns the interpreter, budgets, input adapters and effects. Pin game rules and initial state in a replay. A display-mode change preserves canonical simulation state.
3. **Interaction.** Map keyboard, touch, joystick and trackball to cartridge actions. Give gameplay the available display area. Pause and Help expose the active mapping. Audio resumes through a user gesture when required; muted sessions remain playable.
4. **Storage.** Keep installed assets and versioned player state local. Reject incompatible or partial saves with a recovery option. Keep install and restore operations atomic from the player's perspective.
5. **Distribution.** Publish the splash page separately. Configure a Play link only after the release URL is verified. Release gates cover offline startup, active controls and help, save/reload and supported browser/device combinations.
6. **Traceability.** Link a test result to its requirement, fixture, browser, release digest and actual observed output. Archive design decisions and exact accessible dialogue in game-local Chronicles. Parent suites rerun their own scenarios and roll up distinct child executions.
7. **Implementation boundary.** Native executables, editor plugins, native CLI and Rust workspace packaging in the historical design are deferred. Rust/WASM is an implementation option. Game data, language contracts and browser-visible behavior below remain design inputs.

## Detailed recovered technical contracts

The following design material is transcribed from the recovered integrated draft. Target-specific references are historical; the browser scope above takes precedence. Limits explicitly identified as proposals still require performance qualification.

### 3.2 Canonical state and authority

```mermaid
flowchart LR
    I[Device input] --> N[Normalize declared actions]
    N --> T[Fixed simulation tick]
    Q[Live configuration request] --> T
    T --> R[Typed event rules and primitive calls]
    R --> P[Deterministic physics or board transitions]
    P --> J{Within contracts and budgets?}
    J -->|Yes| C[Atomic state commit and event log]
    J -->|No| F[Rollback and pause or fault]
    C --> S[Read-only presentation snapshot]
    S --> G[Render 2D / 2.5D / 3D]
    S --> A[Audio cues]
    C --> D[Score save replay and multiplayer]
```

No render frame rate, audio timing, host clock, device orientation or GPU feedback is authoritative game logic. Tick index, canonical seed, normalized input, declared parameters, deterministic rules and versioned primitive results determine game state. State migrations are atomic and versioned. Debugging cannot leak side effects into real scores, persisted saves or remote participants.

## 4. HGL: formal candidate core language, semantic contracts and schema

**HGL (Hanaden Game Language)** is a bounded, typed, event/rule-driven game definition language. Human-readable UTF-8 text is authoritative. It compiles to typed intermediate representation and independently verified bytecode interpreted by the trusted cabinet. It is not a general-purpose host scripting language. No file/network/device/system clock, dynamic host callbacks, executable shaders, arbitrary resource URLs, imports of executable code, unrestricted loops, recursion, dynamic allocation, reflection or eval. It can express different mechanics through a versioned trusted primitive library and bounded recipes (not executable plugins). Both original source and assets are retained and can be independently inspected.

### 4.1 Independently versioned public interfaces

| Artifact | Initial design designation | Contract boundary |
|---|---|---|
| HAM product/release | 0.0.1 | Cabinet UX, capabilities and public API |
| HGL language | 0.1.0-draft.1 | Lexical grammar, syntax, typing, evaluation, events, observable execution |
| Bytecode ISA + wire format | 0.1.0-draft.1 | Instruction meanings, encoding, verification, canonical sections |
| Capability/primitive contract | 0.1.0-draft.1 | Typed operations, effect/cost/determinism semantics |
| Cartridge manifest + asset schema | 0.1.0-draft.1 | Exact inventory, constraints, source, licenses, ratings, capabilities |
| State/save/replay + multiplayer protocol | independently 0.1.0-draft.1 | Canonical state and versioned migration/wire contract |
| CLI/structured help and evidence API | 0.1.0-draft.1 | Command grammar, outputs, status codes, test/evidence records |
| SDK/VSIX / LSP-DAP adapter | 0.1.0-draft.1 | Extension contract, compatibility with supported editors |
| Individual cartridge | independently 0.1.0-concept.1, etc. | Game behavior and source/assets |
| Rating policy/schema | independently 0.1.0-draft.1 | Category and degree, admission, signed review rule |

SemVer 2.0.0: declare public interfaces; incompatible stable changes require major, compatible extensions minor, compatible fixes patch. Version zero is initial development and ordinarily permits instability; HAM imposes a stronger policy: no silent reinterpretation of any previously accepted exact version, no overwriting releases even in 0.x, explicit migration/deprecation and compatibility tables. Prereleases are ordered by SemVer, not lexicographic strings; package compatibility includes explicit prerelease opt-in. Dates, build IDs and snapshot numbers do not replace SemVer. Catalog format is immutable creation date then e.g. `2026-12-29  semver-0.1.0-concept.1  Playable concept`. Status is independent from version; use unimplemented concept if not runnable. HGL source includes exact declared language version; manifest pairs it to compiled language/primitive/ISA identities. Bytecode invalidation is not source incompatibility. Preserve older compilers/primitives or explicit migrator where qualified; refuse unsupported versions with actionable diagnostics. A bug fix affecting deterministic gameplay requires new version/recorded compatibility, not quiet replay drift.

### 4.2 Lexical specification and core grammar

The following **complete grammar for the deliberately limited core slice** is the implementable parser candidate. All future surface syntax beyond it is reserved as proposed capabilities/structured resources, not silently accepted syntax. The six major game concepts require progressively qualified primitive/resource contracts beyond this first slice.

- Decode UTF-8, require NFC (reject noncanonical input with source location), normalize line endings for semantic parsing while retain exact original bytes for provenance. ASCII identifiers `[A-Za-z_][A-Za-z0-9_]*`; case-sensitive; keyword table is exactly quoted grammar terminals and true/false. Decimal integer literals, no floating exponent. Unsigned suffix u, fixed decimal suffix q. JSON-style quoted strings with valid Unicode escapes; decoded ID must meet typed ID rules. Whitespace and // to newline are ignored outside strings. No implicit numeric promotions or semicolon insertion. Longest token match, EOF required. Source and parser nesting bounded. Signed negative literal handled by unary minus; initial state literal permits explicit leading minus only for signed/fixed types.

```ebnf
file        = "game", ident, "version", string, "language", string,
              "{", { decl }, "}", EOF ;
decl        = state | pool | input | rule ;
state       = "state", ident, ":", type, "=", initLiteral, ";" ;
pool        = "pool", ident, "[", uint, "]", "{", { state }, "}" ;
input       = "input", ident, ":", ("axis" | "button"), ";" ;
rule        = "on", event, [ "when", expr ], block ;
event       = "start" | "tick"
            | "press", "(", ident, ")" | "release", "(", ident, ")"
            | "collision", "(", ident, ",", ident, ")" ;
block       = "{", { stmt }, "}" ;
stmt        = path, "=", expr, ";"
            | "emit", ident, "(", [ args ], ")", ";"
            | "if", expr, block, [ "else", block ]
            | "each", ident, "in", ident, block ;
args        = expr, { ",", expr } ;
path        = ident, { ".", ident } ;
expr        = or ;
or          = and, { "||", and } ;
and         = eq, { "&&", eq } ;
eq          = rel, { ("==" | "!="), rel } ;
rel         = add, [ ("<" | "<=" | ">" | ">="), add ] ;
add         = mul, { ("+" | "-"), mul } ;
mul         = unary, { ("*" | "/" | "%"), unary } ;
unary       = ("!" | "-"), unary | primary ;
primary     = literal | ident, "(", [ args ], ")" | path | "(", expr, ")" ;
type        = "bool" | "i32" | "u32" | "fixed" | "vec2" | "vec3"
            | "asset_id" | "entity_id" ;
initLiteral = literal | "-", (integer | fixedLiteral)
            | "vec2", "(", signedFixed, ",", signedFixed, ")"
            | "vec3", "(", signedFixed, ",", signedFixed, ",", signedFixed, ")" ;
literal     = integer | unsigned | fixedLiteral | string | "true" | "false" ;
signedFixed = [ "-" ], fixedLiteral ;
integer     = uint ;
unsigned    = uint, "u" ;
fixedLiteral= uint, [ ".", digit, { digit } ], "q" ;
uint        = "0" | nonzero, { digit } ;
digit       = "0" | nonzero ;
nonzero     = "1" | "2" | "3" | "4" | "5" | "6" | "7" | "8" | "9" ;
ident       = letterOrUnderscore, { letterOrUnderscore | digit } ;
string      = JSON-style string token ;
```

Parser resolves shared prefix call/path via lookahead after identifier. Initial literal vectors require fixed components. Ordinary vector construction is a closed intrinsic; named constants from typed resource registry, not file paths. Scope: game state names, pool names, input names, reserved readonly input/event/param records, loop local bindings; ambiguous or duplicate names rejected. No arbitrary dynamic object traversal. Pool fields may be modified only through a checked active-entity binding or typed primitive. Iteration scans fixed slots in increasing stable entity ID, taking a membership snapshot at loop entry; spawn/retire effects cannot change loop length; inactive slots skipped. No author-defined functions in draft. Each rule is statically checked before code emission. HGL is not JavaScript/Python with a reduced standard library: untrusted text never reaches host eval.

### 4.3 Types, arithmetic and rule execution

| Type | Canonical representation / constraints |
|---|---|
| bool | exactly false/true, canonical byte 0/1 |
| i32, u32 | explicit signed/unsigned 32-bit; checked overflow/underflow; no wrap except named versioned primitive |
| fixed | signed Q16.16 i32, exact decimal conversion rounded nearest ties-to-even, range approx -32768 to 32767.99998; wider intermediates; checked arithmetic |
| vec2 / vec3 | respectively 2/3 fixed values, explicit component operations |
| asset_id, entity_id | validated bounded indexes into immutable typed resource/entity tables; not pointers or host paths; no raw fabricated IDs |

Arithmetic left-associative except unary; checked integer division truncates toward zero, remainder is consistent with that quotient; divide by zero faults; fixed multiply/divide round nearest ties-even with wide intermediates. Fixed modulo not initially supported; invalid types rejected. Boolean AND/OR short-circuit. Equality compares typed values; ordering only same-type scalar numbers. Explicit conversions via versioned primitives, no implicit lossy conversions. Quoted strings in source are accepted only as version tokens or statically typed declared IDs; not arbitrary dynamically allocated strings. Invalid UTF-8, duplicate definitions, out-of-range literals, bad capacity, unknown identifiers and undeclared assets are hard failures. Diagnostics return stable code/severity/source byte spans, UTF-16 editor positions, source digest, related spans and remediation; no arbitrary terminal controls.

Input normalization: cabinet maps hardware to logical actions; axis fixed [-1q,1q], button edges sampled per tick. Event records and parameter snapshots readonly. Input data, validated configuration, seed and checkpoint identity determine replay. Canonical RNG candidate xorshift32 nonzero seed, shifts 13/17/5 with explicit wrap; version its sequence, prove golden vectors before relying on it. Calibration for safe deterministic fixed math/rounding on native and WASM is a release gate.

```mermaid
stateDiagram-v2
    [*] --> Parsed
    Parsed --> Typed: validate
    Typed --> Compiled: lower
    Compiled --> Verified: verify
    Verified --> Running: admitted
    Running --> Running: commit_tick
    Running --> Paused: pause_or_budget_fault
    Paused --> Running: explicit_resume
    Running --> Finished: valid_terminal_event
    Running --> Faulted: invalid_transition
    Faulted --> Paused: recover_checkpoint
```

Fixed 60 simulated ticks/s provisional; display interpolates independently. On start session emits start once. Each tick: normalize input; stable parameter and input events (ordered by action ID, seat, sequence); rules in source declaration order; bounded primitive integration; stable sorted collision pairs/contacts; collision event rules; validate effects and state; atomic commit state, RNG, scores, events; publish render/audio intents. A rule fault, overflow, resource exhaustion or invalid transition rolls back the entire candidate tick and effects, records reason and pauses/quarantines as appropriate. No partial game-state effects. Explicit deterministic configuration migration at tick boundary. Operations use stable entity/event IDs, not hash-map iteration order. Simulation does not use elapsed real time for game outcomes; clocked chess records authoritative logical clock events under declared policy.

### 4.4 Initial primitive and effect contracts

Primitive calls only resolve in cabinet's versioned registry. Each entry declares namespace/id, SemVer, typed input/output signature, phase, state read/write/effect set, pre/postconditions, fuel and resource costs (including underlying algorithmic work), failure behavior and positive/negative/golden tests. Draft signatures below are minimum test vocabulary, not all future capabilities.

| ID | Typed signature | Semantics / permitted effect |
|---|---|---|
| core.vec2 | (fixed,fixed) -> vec2 | value construction, pure |
| core.vec3 | (fixed,fixed,fixed) -> vec3 | value construction, pure |
| core.add2 / add3 | (vecN,vecN) -> vecN | checked components |
| core.scale2 / scale3 | (vecN,fixed) -> vecN | checked scaled components |
| core.axis | (declared axis input ID) -> fixed | readonly tick snapshot; only authorized action |
| core.button | (declared button ID) -> bool | readonly tick snapshot |
| core.rand_u32 | () -> u32 | session RNG state; explicit fuel charge/rollback |
| core.cue | (asset_id) -> effect | bounded original/authorized audio event, committed only with tick |
| core.finish | (declared result ID) -> effect | terminal transition; single validated outcome |
| core.score | (i32 delta) -> effect | bounded score intent, classified by session policy |

Grammar uses unqualified names resolved from a pinned registry; binding aliases and version identities must be recorded; `emit` resolves only effect signatures, expressions only value primitives. Use a typed, declared name literal for action/result IDs (no host lookup). State/effects are interface data, not arbitrary strings. Later capability packages add generic geometry, velocity, navigation, terrain, board rules, AI-search, audio/scene and data-driven presentation; they are cabinet-owned native implementations, never user supplied. For adding capabilities: generic use case, specify exact signatures/types/cost/determinism/faults, at least two plausible consumers when practicable, compile independently authored test vectors, peer critique, measure representative workloads, requalify old behavior and update language/API/ISA versions as needed. A source-level recipe is bounded acyclic declarative expansion using typed parameters/spec and pinned template version, deterministic expanded digest and source map. No untrusted executable macros.

### 4.5 First concrete language example (illustrative, not executed)

```hgl
game BeaconPress version "0.1.0-concept.1" language "0.1.0-draft.1" {
  state score: i32 = 0;
  input tap: button;
  on press(tap) when score < 12 {
    score = score + 1;
    emit cue("pulse");
    if score == 12 { emit finish("win"); }
  }
}
```

The declared resource registry binds pulse to a bounded original effect, win to a declared result, and the three rendering adapters to the simple game. Expected: 12 distinct press edges give score 12, exactly 12 committed cues and one terminal win; subsequent input cannot change finished game. Failed tick commits nothing. This proves parse, type, compile, verify, state, events, source-map debugger, deterministic replay and game-level test without inventing a whole commercial game. It is not an installed or qualified cartridge.

### 4.6 Complete language-design scope, beyond core slice

The core defines syntax and rule semantics now. Formal resource/primitive families below are required design modules whose complete field schemas, semantics, costs and golden vectors must be sealed incrementally. This prevents a vague "universal" grammar from concealing major physics or chess work.

| Module | Descriptive schema objects | Reusable cases / next gate |
|---|---|---|
| World | topology planar XY/spatial XYZ, grid/graph, bounds, units, tick rate, coordinate basis, terrain, seed, entity pools | Asteroid, quiz, chess |
| Entity | typed components, IDs, dynamic eligibility/lifetime, styles, ownership/team | movement, powerups, projectiles |
| Physics | bodies, forces, acceleration, constraints, joints, materials, gravity, collision geometry/layers/masks, response coefficients | platform, tanks, racing, spatial |
| Presentation | 2D sprite/atlas, 2.5D depth profile, 3D mesh/material/texture/light/camera, animation and HUD binding, color palette | all views, perspective vs rule topology |
| Audio | cue, source/emitter/listener, bus, envelope, voice quota, spatial position, codec and decode limits | sound effects music, accessible audio status |
| Control | actions, axes, touch arrangement, controller preferences, mappings, virtual trackball/joystick | all devices, remapping and equivalence |
| Game rules | event/state, timers logical tick, scoring, profiles, objectives, checkpoints, assistance, spawn/pools | arcade shooter, quiz, racing |
| Board/turn | grid/graph topology, bounded legal action generator, predicates, pure legal filter, atomic transition/terminal/evaluation, history counters | chess, checkers, reversi |
| Route/terrain | ordered checkpoint gates, route graph, path finding and collision, mutable tile regions supported only under bounded contract | racing, labyrinth, digging |
| Multiplayer | seats, authority, synchronized declared inputs, deterministic step, join/leave, snapshot/replay | local and optional later remote |
| Help/attract/tests | rules/instructions, control hints, reviewed demo replays or strategy descriptor, deterministic assertions | player help and no-score demo |
| Policy/metadata | immutable identity/date/version, provenance, rating profile, external capability flags, content approval, dependencies | catalog/admission |

No new primitive may smuggle in arbitrary cartridge-defined code. The initial HGL core cannot honestly claim full chess, destructible terrain or complex physics. Work in micro increments; each introduces sealed schema, syntax (if needed), implementation, independent proof and cross-regression. Once mature, freeze the same cabinet binary and run all six representative games. No per-title Rust branching to make proof pass.

## 5. Compiler, verified bytecode, VM and life cycle

```mermaid
flowchart LR
    A[Exact HGL source and typed declarative resources] --> B[Lex parse]
    B --> C[Type validate static bound]
    C --> I[Typed normalized IR]
    I --> D[Canonical encoder]
    D --> E[Independent decoder verifier]
    E --> V[Bounded interpreter]
    D --> M[Source map]
    M --> G[Debugger]
    V --> G
    D --> H[Canonical disassembler]
    H --> J[Assembler and semantic decompile]
    J --> B
```

The canonical HBC file is derived, not a trustable executable supplied by a publisher. Source, normalized resource/rule graph, compiler build digest, HGL language version, ISA, capability registry digest, flags and profile form content-addressed cache key. Validate canonical source correspondence and cache integrity; on stale/corrupt/unsupported cache discard then compile exact source; never run unverified old cache. Cache may be stored in IndexedDB and exported optionally for speed, but authoritative source and asset inventory mandatory.

**Wire proposal for core:** `HGLB` magic; explicit fixed little-endian header with 16-bit major/minor/patch fields and bounded prerelease string table/version metadata, header size, total size, declared resource ceilings and 32-byte SHA-256 content identity; ordered section directory entries (type u16, flags u16, offset u32, length u32, count u32), no overlap/gaps except canonical zero alignment; sections string/constant/type/state/entity-layout/action/resource/rule/code/source-map tables. Every count and byte offset independently checked before allocation; checked integer offsets; exact EOF. Canonical order by declared stable ID, explicit source order for rules; verifier rejects duplicate/unknown mandatory fields. Candidate instruction families: PUSH_CONST, LOAD/STORE_TYPED, arithmetic/compare, conditional/forward branch, bounded pool iteration, CALL_PRIMITIVE, EMIT_EFFECT, HALT_RULE. Instruction operands use fixed little-endian widths determined by the final ISA table; no arbitrary backward branch; iteration encoded with checked loop extent; control-flow stack types, initialized fields, target boundaries, permitted capabilities and fuel verified. **Exact opcode numeric allocation, full wire table and all primitive codecs must be sealed before any implementation release; not yet an approved on-wire spec.** Disassembly and assembly must preserve canonical bytes; semantic decompile of canonical compiler output must round-trip under pinned compiler/ISA; comments/formatting preserved only through original source. Source maps bind offsets to exact source digest, scopes, spans and recipe expansion. Disassembler/decompiler never execute input.

Proposed initial caps, measured before adoption: source 256 KiB, parser nesting 64, game entity slots 2048, events 128/tick, 50,000 weighted fuel/tick. Collision pair testing, search nodes, decoding and memory have separate caps and charge actual work. Use checked allocation lengths, no uncontrolled recursion, no dynamic allocation by cartridge; cabinet pools and caps enforce worst case. VM budget exception is not successful execution. Fault isolation and watchdog must return control to cabinet. No game-specific WASM/native artifacts.

### 5.1 Startup and hot reload

```mermaid
sequenceDiagram
    participant UI as Catalog
    participant W as Compiler worker
    participant C as Cache
    participant V as VM
    UI->>C: Read catalog and valid cache entries
    UI->>UI: Display immediately
    UI->>W: Prioritize selected or demo game
    W->>C: Recheck cache key and verifier
    alt Cache invalid or missing
      W->>W: Compile authoritative HGL
      W->>C: Store verified derived bytecode
    end
    W->>V: Version-bound verified admitted candidate
    V->>UI: Ready
    W->>W: Bounded background compile remaining
```

Default compiler worker count one; optional second on qualified devices. Stale worker responses discarded by version/task ID. No background compilation of unadmitted content for player preview; dev source check permitted in restricted staging. Abort on cancel, UI must remain responsive. Compile cache invalidation on compiler/language/primitive/asset/content policy changes as relevant, and verify again before execute. Hot reload only compatible schema and approved candidate at tick boundary; preserve state and log migration; if not safe, keep old run, explain and request explicit restart. In editing sandbox never mutate competitive scores. Single-document change can compile immediately without Rust build.

## 6. Gameplay and generic systems

### 6.1 Graphics / world / adaptive presentation

Rendering and movement are orthogonal. Visual-only switching may never change canonical state hash. 2D uses flat sprites/shape bindings. 2.5D uses perspective and depth appearance, planar gameplay if selected; real geometry may have visual Z offset without collision effect. 3D renderer uses proper camera, lighting/geometry. A 3D-spatial game can use top/side/radar 2D view of unchanged XYZ simulation. Switching actual 2D-planar physics  XYZ physics is an independent explicit declared rule migration, not just camera setting; safe transition preserves x/y, progress, lives, scores and session ID, defines depth conversion and hazard handling, produces a classified transition; reject unsupported with no state loss. Asteroid Belt supports Classic/Deluxe/Modern original rule profiles and spatial-capable mode. First launch 2D; remember last successfully applied rendering preference. 3D in chess is board presentation, not new legal topology.

Independent high color, medium color and grayscale; contrast and reduced-motion accessibility, shape/pattern/silhouette distinctions beyond hue, per-cartridge original palettes. Default dark navy, cyan player, amber objectives, coral hazards, mint powerups proposed, adaptable; no hue-only critical indicators. 3D requires probed GPU support, WebGL2 baseline when qualified; Canvas 2D fallback; no pretend 3D on unsupported hardware. First/third-person where meaningful, spatial radar/target indicators.

Maximize actual gameplay area, not merely canvas. Responsive safe-area fit, dynamic orientation and DPR scaling; no distortion of physical geometry. Preferred adaptive arena dimensions at new session where cartridge permits; do not silently resize fixed world state mid-run. For fixed boards, choose orientation-aware Fit Whole (uniform scale and rotate if helpful) or explicitly Fill/Follow (uniform scale + camera cropping with offscreen threat/target cues); user can select. Preserve state and inverse mapping of touch/keyboard after rotation. Collapse settings; compact HUD rails/overlays where they do not hide threats; full screen where supported. Validate at 320x568, 360x800, 390x844, 844x390, 768x1024, 1366x768 and larger; quantify actual field area vs safe viewport, compare best fit vs fill, input mapping, ship visibility, min touch target candidate 44 CSS px, no accidental scroll. No guarantee every fixed aspect arena fills every axis without cropping.

### 6.2 Generic high-level collision (not just sprite bounding boxes)

```mermaid
flowchart TD
    T[Canonical transforms and colliders] --> B[Spatial hash or BVH broad phase]
    B --> C[Candidate pairs by layers and masks]
    C --> N[Narrow phase: actual shapes]
    N --> S[Contacts and sensors]
    S --> R[Resolve in stable order]
    R --> E[Typed collision events]
    E --> K[Atomic tick commit]
```

Broad-phase AABB only eliminates impossible pairs. Narrow-phase support staged: circles/spheres, capsules, oriented boxes, polygons/convex SAT, optional exact sprite alpha masks for qualified static or bounded animation masks; later 3D convex hull (GJK/EPA or independently qualified equivalent), static mesh BVH, compound colliders for moving models. Rendering polygon count and collider geometry separate; authored simplified collision mesh must match documented gameplay intent. Candidate continuous collision sweeps for fast circle/sphere projectiles first; general CCD and dynamically deforming meshes later. Define collider shape bounds, coordinate units, transforms, tolerance (fixed-point quantization), contact normals, materials, friction/restitution and trigger/solid response. Reject invalid degenerate geometry, negative size, excessive vertices, contradictory layers and unbounded contacts. Deterministic pair order and numeric behavior. Tests: bounding boxes overlap but precise shapes do not; same XY far Z misses in full spatial rules; intersect same volume collides; tunneling; tangent/contact tolerance; rotation/layers/sensor; overflow and pair limit rollback.

### 6.3 Controllers, accessibility, sound

Normalize keyboard arrows/WASD/IJKM (user's Apple IIe preference); cursor/mouse, real/virtual trackball, gamepad, joystick, touchscreen multi-pointer, optional tilt/motion with explicit permission. Cartridge declares preferred action profile (e.g. throttle/steer; stick/fire; up/down depth; board select); cabinet selects best supported control without hard wiring to genre. User custom mappings and handedness, touch safe areas, no lost input on pointer cancellation/blur/orientation; for spatial game simplified six-direction first, optional 6DOF later. Live controls settings accessible without shrinking playfield.

Sound engine owns browser audio and trusted decoders, sample/PCM/MP3/MIDI typed resources; tone and nonmusical effects are data parameters, no scripts. Allow only bounded codecs, MIDI note data no external commands/SysEx, cap decode bytes, duration, channels, voices and events. Music must be original, public domain or authorized/licensed; no protected recordings reconstructed. Browser AudioContext unlock on genuine gesture, explicit Test Sound with original audible cue, separate effects/music/master/mute, visible state and retry after suspended/blocked/interrupted context; compatibility local audio route, no double playback. Spatial listener/emitter mix 3D, control stereo/volume, never feed audio callback timing into simulation. Muted default attract mode. Test scheduling, volume, interruption and fallback; physical speaker audibility must be confirmed separately.

### 6.4 Session, assistance, profiles, scores and multiplayer

Difficulty live adjustable within cartridge profiles, record tick and event. User editable starting lives and add lives during play (candidate 1-10 per add, total 1-99, limits may be per cartridge); optional invulnerability/speed/level select if supported; validate integer/authorized seat and classify session assisted sticky, no competitive score laundering. Score dimensions include game/version, mode/profile history, difficulty, assistance, player, seat, movement rules and multiplayer authority; graphics and accessibility ordinarily do not change score. Local scores, achievements, saves, settings and replays persist offline with integrity/schema validation; exports explicit, private profiles not bundled by default. Restoring checkpoint cannot fabricate competitive scores; local rankings not claimed tamper-proof.

Local two or more humans same-device controls or hot-seat, computer counterpart where declared. Local-first multiplayer required and LAN/internet later optional adapters, no centralized dependency, authoritative validated inputs/tick ordering/seat permissions, snapshot resync and honest failure; disconnected remote session cannot pretend all participants remain synchronized. Browser peer/relay may need transport/permission infrastructure; LAN not promised without acceptance. No unmoderated communications by default. Multiplayer cheats require explicit session authority, separate assisted scoreboard. Multiplayer save/resume/replay authority defined per profile. Full multiplayer qualification requires real multi-context and physical controller checks, not just single-client UI.

### 6.5 Attract mode, help, catalog and status

Compact searchable/sortable cabinet list and gallery, same exact registry; title, genre(s), supported modes, controls, lifecycle status, version/date, favorite, recently played, multiplayer, content rating and compatibility. Installed/available/draft/unrated/quarantined distinct, no unsafe thumbnails or misleading Play button. Date-first immutable created date, independent SemVer, latest update separate. Initial playable concepts should be minimal but real HGL demos; planned not playable until validated. First game help is directly accessible from retractable toolbar; controls dynamically described, rules, examples, difficulty, accessibility, quit/save. Separate Documentation and Downloads modes; support keyboard and touchscreen.

Attract mode cabinet default enabled (candidate configurable 45 s idle), tour eligible approved cartridges using declared bounded local computer strategies/replays, mute default, respect reduced motion and power; never start over an active human game, pause, developer studio or documentation. Input stops demo promptly; explicit Play This Game begins fresh human session; no demo state/statistics leak to actual saves or scores. Demo faults skip or return catalog; eligible set recalculated on rating/profile change, background tab handling. No unreviewed demos or player preview. Each cartridge's help/demo and test are data under same admission and resource budgets.

### 6.6 Display quality and genuine full application behavior (owner revision)

The shared application measures usable viewport, device scale factor, monitor resolution, orientation, GPU capabilities and observed frame times. It sizes the board/camera and presentation dynamically, whether in a native window, native fullscreen, external web browser, or VS Code webview. The game's logical board may adapt at safe boundaries if its declared world rules allow. A fixed chess board or world topology does not distort or silently change physics on resize; fit, rotate, zoom or follow camera according to the cartridge. Re-map input using inverse camera/viewport transform and retain game state, turn, timer, score and lives. For fixed aspect, full use may involve intentional camera crop with offscreen cues; Fit Whole remains available.

Expose a diagnostics/status panel with requested and actual mode, host/renderer backend, physical screen or CSS viewport, backing-buffer resolution, internal render scale, graphics quality profile, target and observed FPS, capability limitations and reason for automatic downgrade. Example: "3D, WebGL2, 1280x720 viewport, 960x540 internal render (75%), reduced shadows to preserve target frame time." Warn when selecting unsupported mode and offer a supported alternative; never silently convert spatial rules to planar. Initial rendering budget 60 FPS, candidate 30 FPS fallback, stable simulation separate. Permit automatic resolution/shadow/texture/animation reduction, user override of quality, and restore when capacity returns; prevent oscillation using threshold/hysteresis. The same game logic, help, compiler, controls and debug features are present in all full app hosts, including VS Code. Debug mode can pause/step/tick and mark assisted sandbox modifications, not substitute a separate mock game.

## 7. Cartridge format, local registry, installation and admission

### 7.1 Package structure and independent ownership

```text
tzniut-ham-example-0.1.0-concept.1.tar.gz
  manifest.json              # typed exact inventory and versions
  source/game.hgl            # authoritative human-readable source
  bytecode/game.hbc          # optional derived cache; never authoritative
  bytecode/game.hmap         # optional derived debug map
  assets/2d/
  assets/2.5d/
  assets/3d/
  assets/audio/
  assets/world/
  docs/index.html
  docs/game-help.md
  docs/specification.md
  tests/
  approval/                 # detached signed approval/inventory identity
  LICENSE
  NOTICE
```

Logical asset IDs resolve inside declared typed inventory, not arbitrary file paths. Canonical relative archive paths, immutable source hash, exact byte lengths/digests, allowed codecs, licenses and asset provenance. Never permit scripts/native/WASM executable/shaders from cartridge, absolute paths, traversal, symlinks, hardlinks, device entries, duplicate paths/IDs, archive bombs, undeclared/external resources. Canonical package identity covers exact manifest and all declared bytes under a documented detached signature scheme that excludes its own signature. Derived caches have separate authenticated identity or are recompiled; old cache cannot supersede source. Packages independently download/inspect/build/test/scan/rate/repair/export. Each official cartridge has a playable version/status only after matching evidence; source-only concept without playable behavior is labeled unimplemented. All official games and code AGPL-3.0-only, third-party open-source licenses and separately authorized asset rights must be verified; signature is not legal proof.

### 7.2 Manifest schema (draft core, machine-parsable)

The embedded JSON Schema is the minimum closed top-level schema for the first HGL package prototype. Semantic validators additionally enforce exact SemVer, calendar dates, digest/size, canonical paths, uniqueness, references, bounded resource types, review status and compatibility. Schema is not the sole security gate. Full versioned resource schemas described in section 4.6 must be expanded with their own conformance fixtures before each mechanic is implemented; unrecognized kinds remain unsupported, not permissively accepted.

```json
{
  "$schema": "https://json-schema.org/draft/2020-12/schema",
  "$id": "urn:tzniut-ham:manifest:0.1.0-draft.1",
  "type": "object",
  "additionalProperties": false,
  "required": ["schemaVersion","id","title","created","version","status","license","copyright","language","engineApi","capabilities","genres","views","world","files","ratings","limits"],
  "properties": {
    "schemaVersion":{"const":"0.1.0-draft.1"},
    "id":{"type":"string","pattern":"^[a-z0-9][a-z0-9._-]{0,127}$"},
    "title":{"type":"string","minLength":1,"maxLength":100},
    "created":{"type":"string","format":"date"},
    "version":{"type":"string","minLength":5,"maxLength":80},
    "status":{"enum":["concept","draft","alpha","beta","rc","stable"]},
    "license":{"type":"string","minLength":1,"maxLength":200},
    "copyright":{"type":"string","minLength":1,"maxLength":240},
    "language":{"type":"object","additionalProperties":false,"required":["version","entry"],"properties":{"version":{"type":"string"},"entry":{"$ref":"#/$defs/id"}}},
    "engineApi":{"type":"string","minLength":1,"maxLength":128},
    "capabilities":{"type":"array","maxItems":256,"uniqueItems":true,"items":{"type":"string","maxLength":160}},
    "genres":{"type":"array","minItems":1,"maxItems":16,"uniqueItems":true,"items":{"type":"string","minLength":1,"maxLength":40}},
    "views":{"type":"object","additionalProperties":false,"required":["default","supported"],"properties":{"default":{"enum":["2D","2.5D","3D"]},"supported":{"type":"array","minItems":1,"maxItems":3,"uniqueItems":true,"items":{"enum":["2D","2.5D","3D"]}}}},
    "world":{"enum":["planar","spatial","board","graph","abstract"]},
    "files":{"type":"array","minItems":1,"maxItems":4096,"items":{"$ref":"#/$defs/file"}},
    "ratings":{"type":"object","additionalProperties":false,"required":["schemaVersion","status","degrees"],"properties":{
      "schemaVersion":{"type":"string"},
      "status":{"enum":["unrated","pending","reviewed","rejected"]},
      "degrees":{"type":"object","additionalProperties":false,
        "required":["violence","bloodGore","nudityDress","sexual","language","fear","substances","gambling","hateHarassment"],
        "properties":{"violence":{"$ref":"#/$defs/degree"},"bloodGore":{"$ref":"#/$defs/degree"},"nudityDress":{"$ref":"#/$defs/degree"},"sexual":{"$ref":"#/$defs/degree"},"language":{"$ref":"#/$defs/degree"},"fear":{"$ref":"#/$defs/degree"},"substances":{"$ref":"#/$defs/degree"},"gambling":{"$ref":"#/$defs/degree"},"hateHarassment":{"$ref":"#/$defs/degree"}}
      },
      "interactive":{"type":"array","maxItems":16,"uniqueItems":true,"items":{"enum":["chat","ugc","network","locationsharing","payments","randomized-purchases"]}},
      "policyVersion":{"type":"string"},
      "approvalRef":{"type":"string"}
    }},
    "limits":{"type":"object","additionalProperties":false,"required":["entities","fuelPerTick","maxDecodedBytes"],"properties":{"entities":{"type":"integer","minimum":1,"maximum":2048},"fuelPerTick":{"type":"integer","minimum":1,"maximum":50000},"maxDecodedBytes":{"type":"integer","minimum":1,"maximum":134217728}}}
  },
  "$defs":{
    "id":{"type":"string","pattern":"^[A-Za-z0-9][A-Za-z0-9._-]{0,127}$"},
    "sha256":{"type":"string","pattern":"^[0-9a-f]{64}$"},
    "degree":{"anyOf":[{"type":"integer","minimum":0,"maximum":4},{"const":"unknown"}]},
    "file":{"type":"object","additionalProperties":false,"required":["id","path","kind","bytes","sha256","license","provenance"],"properties":{
      "id":{"$ref":"#/$defs/id"},
      "path":{"type":"string","minLength":1,"maxLength":240},
      "kind":{"enum":["hgl","hbc-cache","hmap","sprite","mesh","texture","scene","world","wave","mp3","midi","tone","help","document","test","license","notice","approval"]},
      "bytes":{"type":"integer","minimum":0,"maximum":134217728},
      "sha256":{"$ref":"#/$defs/sha256"},
      "license":{"type":"string","minLength":1},
      "provenance":{"type":"string","minLength":1}
    }}
  }
}
```

Reject duplicate JSON keys before schema validation. `language.entry` must refer to one hgl entry. Default view contained in supported; qualification of three official modes per game or declared exception, actual world dimension distinct. No unknown category may be reviewed/admitted; approval evidence must be independently verified. Extension capability flags signed and exact, future typed fields explicit version change; no unknown extensions accepted automatically. Payload cap cannot exceed device/admin hard policy. Numbers in this schema are conservative provisional caps for investigation, not measured hardware limits.

### 7.3 No central cartridge repository  -  approved

Each native installation or self-hosted browser website ships its own immutable approved baseline of official game cartridges and runtime libraries. No Internet cartridge catalog, global account, central registry, external dependency download, cloud classifier or marketplace required. Additional cartridges arrive through explicit local file import, drag/drop, supplied archive, CLI, or authoring studio. Users can share packages via any external means they control, not a cabinet-mandated service. Optional remote multiplayer is explicitly separate and cannot become a dependency of catalog/play.

The earlier question about sharing meant native vs browser on the same machine, **not** pulling from the Internet. For standard native installs, use OS-standard per-user directories, allow explicit portable root (--data-dir) and report exact effective paths through CLI, without requiring administrator rights. Never place authoritative new cartridges or high scores in a disposable cache. Proposed default Linux XDG layout (honor valid environment overrides):

| Data | Linux default | Windows default (Known Folders) |
|---|---|---|
| Installed user cartridges / assets / saves / scores | ~/.local/share/tzniut-ham/ | %LOCALAPPDATA%\Tzniut-HAM\data\ |
| Config / policy / trust | ~/.config/tzniut-ham/ | %LOCALAPPDATA%\Tzniut-HAM\config\ |
| Durable logs/state | ~/.local/state/tzniut-ham/ | %LOCALAPPDATA%\Tzniut-HAM\state\ |
| Regenerable bytecode / thumbnail / decode cache | ~/.cache/tzniut-ham/ | %LOCALAPPDATA%\Tzniut-HAM\cache\ |

Native base built-ins are read-only embedded in release; local registry overlays approved exact versions and records origin and digest. Use atomic staging and transaction to avoid half-install. Registry may use index files/SQLite native and equivalent typed storage adapter in browser. Browser uses origin-scoped IndexedDB (user-installed carts, saves, profiles and reviews) and service-worker CacheStorage or IndexedDB derived caches. Storage may be cleared or evicted; request persistence when available, warn on quota/storage failure, export user data locally; no browser direct access to native home directory. Distinct static websites (different origins) have distinct collections. A local browser served by native may opt in to a narrowly scoped, authenticated loopback registry bridge later; not required, not enabled by default, no network exposure. Default transport is explicit file import/export; the native and browser versions use identical registry contracts rather than one shared Internet database.

Install workflow: select safe local archive -> stage untrusted -> check schema, files, rights/security/admission -> compile-time filter and HGL compiler -> independently verify -> load-time exact evidence check -> persist approved version in local registry -> show approved ratings and play. Update/cancel/fault preserves old version and user progress; side-by-side incompatible versions and explicit migration. Unrated, missing/uncertain evidence stays staged or rejected, not in playable gallery or demo. Remove user-installed only with confirmation; don't silently delete saves, allow separate export/deletion. List title, creation date, SemVer, status, categories, ratings/degree and review identity, graphics/world/control/multiplayer capability and size. Use documented filters and inspect details for each installed cartridge. Ratings not guessed from title.

### 7.4 Content, technical scan and Tzniut policy: fail closed

```mermaid
flowchart TD
    A[Untrusted source or package] --> B[Restricted staging and archive validation]
    B --> C[Technical and rights/content review]
    C --> D[Compile-time gate: exact input evidence]
    D --> E[Compiler and independent bytecode verifier]
    E --> F[Load-time gate: exact source+asset+code+policy identity]
    F --> G{Content and household policy satisfied?}
    G -->|Yes| H[Atomic admitted game start]
    G -->|No or unknown| X[No preview or play]
    B -->|Fail| X
    C -->|Fail| X
    D -->|Fail| X
    F -->|Fail| X
    I[Batch scan and fsck] --> C
    J[Changed source asset cache or policy] --> D
```

Compile and load gates are **mandatory shared library calls** for every path: browser, native, command line, VS Code full runtime, hot reload, demo, replay, load from cache; batch scanner invokes same policy engine and cannot substitute for inline enforcement. API receives a typed validated staging/compile permit and issues an independent version-bound admitted load token only after both gate outcomes match exact resource and policy digests. Syntax/type diagnostics can operate without rendering unapproved content; no execution/asset preview, bytecode publication or bypass of control due to Studio or CLI. Checked allowlisted formats, bounded decoder/decompressor, limits and signatures; no unauthorized network/OS access; resource budgets and HGL verifier independent of semantic moderation. A hash/malware scan does not detect all semantic content. Review every asset, text/audio, hidden modes, procedural reachable outputs and attract replays; if uncertain, fail closed rather than claim perfect safety. Only appropriately authorized reviewers can sign evidence, exact artifact and policy snapshot; external official ratings only when verified and issuer identified. Updated source/assets/rules/ratings invalidate relevant approval; use pre-approved asset catalogs and scoped change review to support rapid offline authoring without hard-gate bypass. Revocations imported as signed offline trust bundles; disconnected hosts cannot know unseen revocations. Do not display, publish or unnecessarily copy suspected illegal material; designated lawful restricted incident process, qualified counsel for regional obligations. Use benign synthetic markers in tests, never actual illicit content as fixtures.

Ratings: independent RSACi-like 0 absent, 1 mild, 2 moderate, 3 strong, 4 extreme; unknown not zero. Degree + frequency, realism, context and explicit policy version. HAM ratings independent; no invented ESRB/PEGI/IARC certification. Required categories violence, blood/gore, nudity/dress, sexual content, language, fear/horror, substance use, gambling, hate/harassment; capability flags chat/UGC/location/external links/purchases. Tzniut () household policy addresses modesty, dignity, privacy, appearance, respectful speech and behavior for all characters; documented owner-approved criteria, not universal religious certification. Proposed default family profile: mild abstract fictional action and mild fear, zero gore/sexual/nudity/immodest presentation/profanity/gambling/drugs/hate promotion, restricted chat and outside content. Actual thresholds need owner approval. Universal hard rejection of known unlawful material, exploitation, nonconsensual intimate media, malware, rights violations; official product additionally excludes explicit sexual material, gratuitous graphic cruelty, promotion of hatred/violent extremism, real-money gambling and declared prohibited themes. Educational/historical content is evaluated in context, not presumed unlawful. Household thresholds never override hard admission. Filter before thumbnails, catalog demo and help display; changing profile interrupts ineligible demo, does not silently preempt or expose rejected content.

## 8. Playable cartridge portfolio, chess and generic-engine proof

Original game concepts: Asteroid Belt (classic/deluxe/modern), Beacon Siege (formation defense), Chorus Courier (squadron escort), Prism Relay (light-trail racing), Vector Helix (branching spatial tunnels), Borelight Expedition (digging and pressure), Harbor Shields (defense), Nimbus Circuit (racing), Gravity Grand Prix (hover racing), Sentinel Arena (vehicle combat), Armored Command (tactics), Rotor Rescue (rotorcraft flight/rescue), Vault Runner (platform/puzzle), Fortress Escape (stealth), Signal Labyrinth (maze), Skyloom (gravity adventure), Fluxforge (roguelite), Rift Garden (survival), Lattice Shift (puzzles), Signal Deck (tactics), Orbital Ricochet (physics), Quiz Expedition and Tzniut HAM Chess. Date proposed 2026-12-29, independent version 0.1.0-concept.1 only when scoped playable. Do not claim all implemented. Initial concept goal one small independently testable mechanic per genre, original palette/assets and mechanics, not recreating commercial games. Catalog design templates to enable many genres as generic engine capabilities emerge.

| Feasibility cartridge | Distinct proof | Deliberately staged |
|---|---|---|
| Beacon Press | Tiny closed HGL source->compile->verify->tick->display/debug | First micro-delivery; no huge graphics |
| Asteroid Belt | XYZ sphere dynamics; XY depth, 2D/2.5D/3D and rule migration | Simple sweeps first |
| Sentinel Arena | Vehicle steer, ray/line-of-sight, cover and rotated shapes | Advanced vehicle dynamics later |
| Vault Runner | Gravity, moving platforms and precise collision | Robust contacts and one-way platforms qualify individually |
| Nimbus Circuit | Directed route gates, lap timing, high-speed crossing | Complex suspension later |
| Quiz Expedition | Turn-based choices, deterministic selection, timers/scoring and ratings | No physics required |
| Tzniut HAM Chess | Generic legal action/state-transition/evaluation/search | Prove toy board first, then full rules |

Final cabinet proof: independently authored six reference cartridges against the same frozen engine/core, compiler and capability digest (native and WASM naturally different target binaries from same source); no per-title host branch, no cartridge executable code, deterministic checkpoint/event parity on equivalent actions. No need to finish six full-scale production games to qualify scoped vertical slices. User-facing concepts must honestly state supported features.

Chess defaults human vs local computer (candidate human White), supports human vs human and computer vs computer attract/test, selectable side, legal move hints/clock/notation/options, score/outcome/history save/resume, runtime difficulty and three graphics modes preserving board rules. Full standard chess move/king safety, castling, en passant, promotion, check/checkmate, stalemate, repetition and move-count draw distinctions, dead position and clock profile. Rule reference https://handbook.fide.com/chapter/e012023 ; not all tournament procedures needed for casual profile. Board rules in HGL/data, reusable bounded action generation/filter/atomic application/undo or snapshot, terminal/evaluation descriptors and history. Trusted generic search (minimax/negamax, alpha-beta pruning, iterative deepening, deterministic move ordering, bounded transposition table optionally) with node/depth/time/memory budget; returns best completed verified legal move or safe legal fallback; cancel stale result on state changes; no LLM, Internet or model. Stronger levels increase qualified budget, no fabricated Elo; profile/seed/move/version recorded. Test legal generator through independently checked known positions, starting-position perft depths 1,2,3 = 20,400,8902 only after confirming independent fixture; special moves, draws, terminal, budget/cancel, deterministic replay. If poor throughput, improve reusable board primitives after benchmark rather than hardcode chess executable.
