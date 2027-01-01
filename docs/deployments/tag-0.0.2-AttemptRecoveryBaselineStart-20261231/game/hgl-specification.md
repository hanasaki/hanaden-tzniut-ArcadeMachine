# Hanaden Arcade Machine — HGL meta-game architecture
## Engineering snapshot 004 · integrated contract-first design draft
Copyright © 2026 Frederick Bloom. Official HAM runtime, tools and cartridges: AGPL-3.0-only. 
Third-party cartridges must provide open-source license and verified asset provenance under the cabinet policy.

**Authority / scope:** This document records the user's corrected product architecture and the proposals returned by language, cabinet VM/security, and developer-tooling specialists. It supersedes the earlier assumption that cartridges supply executable WASM or native code. The earlier HAM specification is retained as historical evidence; all conflicting executable-cartridge statements are superseded. The existing privately deployed mechanics prototype remains a NON-HGL experiment. New HGL features and acceptance vectors are NOT_EXECUTED.

## A. User-authorized architecture
A universal trusted cabinet contains a meta-game engine and VM. Games are data defined in a game-domain language, compiled into canonical cabinet-interpreted bytecode, plus data assets. Cartridges are tar.gz packages with a versioned manifest describing all content and where it resides. No native binary, JS, WASM module, general-purpose script, DLL, executable shader or arbitrary host program is provided by a cartridge. Native and browser/WASM distributions of the trusted cabinet share semantics.

A separately validated cartridge describes gameplay, category, state, rules, collision, input, visuals, sound, profiles, difficulty, control mapping, scenes, levels and bounded game events. The cabinet provides generic services and high-level physics, including both 2D and 3D visual and spatial audio presentation. The cartridge has no direct device, network, disk, OS, clock, GPU, external program, or arbitrary host capability. A data VM reduces the executable attack surface, not all possible malicious inputs.

```mermaid
flowchart TD
 A[HGL source and original licensed assets] --> B[Trusted game compiler and source maps]
 B --> C[Canonical game bytecode plus manifest]
 C --> P[Portable cartridge tar.gz]
 P --> V{Archive scan and verify}
 V -->|Reject| Q[Quarantine and diagnostics]
 V -->|Pass| M[Cabinet meta-game VM]
 M --> S[Canonical simulation and bounded game operations]
 S --> R[2D and true 3D visual renderers]
 S --> U[2D and 3D sound renderer]
 S --> K[Input persistence scoring multiplayer]
 M --> D[Debugger replay and watch]
 C --> E[Decompiler and disassembler]
 E --> B
```

## B. Root integration and conflict reconciliation
The specialist chapters below preserve detailed proposals and trace IDs. Where proposals differ, the following recommended resolution is introduced by the root for owner review; these numerical or language details are not silently approved. The authority order is user decisions, this consensus proposal once approved, then specialist text. Unresolved details must be closed in a sealed grammar, opcode wire table, schema and golden conformance corpus before implementation release.

| Issue | Specialist proposals / concern | Root recommended resolution for HGL 0.1 |
|---|---|---|
| Game operation semantics | HGL DSL source vs VM internal functions | HGL 0.1 event-rule language has no author-defined function calls or recursion; VM may use strongly verified compiler-generated, acyclic helper functions and structured bounded loops. No general purpose execution. |
| Numeric arithmetic | Language proposes fault on overflow; VM proposes saturation | Canonical signed Q16.16 and checked i32/u32/fixed arithmetic. Overflow/divide-by-zero aborts transaction. Provide explicit named saturating primitives for game mechanics if desired, never implicit saturation. Freeze rounding and overflow golden vectors. |
| Tick and workload | 60 Hz only vs list of tick rates, 50k vs 65,536 budgets | Start with 60 fixed simulated ticks/sec, decoupled rendering; 50,000 weighted fuel per tick as conservative candidate, static and runtime enforcement; lower qualified device profiles allowed. Measure, do not assume mobile performance. |
| Source and bytecode | Language file naming and interpreter names vary | Working name HGL, provisional .hgl source, .hbc canonical bytecode, .hasm disassembly, .hmap source map, cartridge .ham.tar.gz. Examples with .ham source in specialist draft are illustrative, not final conventions. |
| Canonical decompilation | Disassembly vs semantic decompile and original text | Every accepted canonical bytecode must disassemble and reassemble byte-identically. Compiler-generated canonical high-level HGL must decompile/recompile to identical canonical bytes under same compiler/semantics. Preserve original source separately, including formatting, comments and licenses; cannot reconstruct missing original text from code alone. Require source-bytecode correspondence for official release. No code execution in decompiler. |
| Grammar freeze | Proposed EBNF expression grammar is illustrative and left-recursive | Replace with an unambiguous precedence grammar or documented Pratt parser table and golden parse fixtures. Freeze exact tokenization, keyword table, diagnostics and primitive signatures before declaring language conformance. |
| Audio | WAV/MP3, MIDI, tone declarations, spatial mix | Maintain codec allowlist and decode resource caps. MIDI and synthesized tones are game/audio data; disallow SysEx and external-device commands; cabinet owns playback and sound bank. Licensed or original content only; no external retrieval or reconstruction. Sound/graphics outputs never determine game simulation timing. |
| Collision | Generic collider operations with multiple shape types | Agree phase ordering, canonical axes and fixed math; 2D/3D appearance cannot change collision. Planar and spatial rule profiles may differ only as declared explicit game rules. Sensor/solid/layer response and pair budget must be testable. |
| Manifest and package | JSON manifest and separate asset schema | Preserve baseline manifest.json approach; exact canonical JSON/JSON Schema and semantic validation, immutable member IDs/paths/type/size/digests/license/provenance/entrypoints. No source or asset type guesses. |
| Quality gates | Draft coverage and mutation targets vs standing engineering standards | Preserve all previously approved gates, apply strongest applicable threshold, freeze before execution; no numeric result claims for HGL. Separate specification completeness, actual tests, coverage, fuzz, mutations and platform validation. |

## C. Cabinet SDK and data-only cartridge organization
Illustrative layout; exact schema normative only after freeze.

```text
original-space-adventure.ham.tar.gz
  manifest.json                  # identity, category, attributes, limits, typed file inventory
  source/
    game.hgl                       # original editable game source
  bytecode/
    game.hbc                       # validated cabinet-specific bytecode data
    game.hmap                      # source-to-instruction map
  assets/
    visual/2d/                     # original data textures/sprites/UI
    visual/3d/                     # original bounded meshes/material data
    audio/wave/                    # WAV/other explicitly allowlisted waveform
    audio/music/                   # lawfully distributable MP3/MIDI data
    audio/tone/                    # typed cue parameters, not scripts
    levels/                        # bounded maps/world data
  tests/                           # declarative fixtures and replay expectations
  docs/                            # rules, controls, versioned specs and credits
  LICENSE
  NOTICE
```

The manifest lists each resource by safe package-relative path and unique typed ID, exact size, SHA-256 digest, format/profile, license/provenance and schema version, plus game mode/control/collision/audio reference and resource limits. Use IDs rather than exposing filesystem calls. Package verification identifies actual bytes rather than trusting claimed extensions. Source, bytecode and manifest must have a defined correspondence check; signatures authenticate publisher/content, not safety or licensing adequacy.

Tools: compiler, type checker, verifier, pack/unpack, scanner, inspector, disassembler, assembler, decompiler, deterministic replay, interactive debugger with breakpoints/watch/step, test harness, fsck, non-destructive repair, and complete self-export. POSIX CLI help and manpages; GUI development studio later uses the same tool APIs. Debug modifications mark a sandbox score lane and cannot bypass hard limits.

## D. Specialist team and acceptance status
Three real separate assignments returned independent proposals; parent read and reconciled differences. The agents were on the same managed filesystem, not physically isolated worktrees. No HGL implementation, compiler build, native release, bytecode loader, or HGL game was tested. The 003 browser mechanics test is separately qualified only for its specified scope.

- Language: grammar/types/genre examples, collision/audio, 19 planned specification/acceptance pairs.
- VM/runtime security: instruction data, verifier and transactional deterministic game engine, 17 planned specification/acceptance pairs.
- Developer tooling: compiler/decompiler/debugger/archive/scan/fsck/repair/self-export and hostile fixtures, 26 planned specification/acceptance pairs.
- 62 proposed atomic pairs across specialist namespaces. Some overlap in intent intentionally; a sealed trace index must map and disambiguate them. Count is requirements/vectors proposed, not tests passed.

## E. Delivery sequence
1. Seal lexical grammar, semantics, opcode byte table, manifest and resource profile with independent reviews. Explicitly reconcile pre-existing spec and test IDs rather than replacing history.
2. Implement minimal parser/type checker and independently authored decoder/verifier. Real red/green negative and positive fixtures, mutation checks for validation and metering.
3. Implement deterministic headless meta-game VM, canonical checkpoint, collision and spatial sound intent handling. Golden deterministic replay; no renderer-specific simulation change.
4. Compile original space adventure into the first genuinely data-only cartridge. Test with same cabinet on native and WASM host. Add original maze/racing/quiz cartridges as genre-coverage proofs.
5. Implement all SDK/debugging/non-destructive package tooling and self-export before broad catalogue distribution; additional mobile/desktop and browser certification.
6. Recursive suite rollup, evidence IDs, exact candidate artifact fingerprints, independent build and positive/negative/hostile testing, root promotion only. No arbitrary third-party code.

---

# Specialist A — language and authoring
# Hanaden Game Language (HGL) — contract-first language design

**Status:** proposed HGL 0.1 and cabinet instruction-set 0.1, HAM milestone 004 design increment. Specification and acceptance vectors only; no compiler, interpreter, cartridge, or language qualification is claimed by this document. Copyright © 2026 Frederick Bloom. Official implementation and official cartridges: AGPL-3.0-only; admitted third-party cartridges use their declared open-source license subject to cabinet policy and legal/asset provenance review.

## 1. Design decision and trace

A cartridge contains inert, bounded content: a manifest, human-readable HGL source, cabinet-owned instruction format (HGL-BC), declarative visual/audio/text/level assets, exact source/build data, documentation, licenses and evidence. It contains **no cartridge-supplied native executable, WASM module, JavaScript, shader program, dynamic library, plugin, shell script, foreign callback or executable build hook**. Bytecode encodes the bounded HGL rule language, not an alternative general-purpose execution mechanism. The arcade cabinet owns the compiler, validator, interpreter, physics primitives, renderers, input adapters, storage, score classification, network/session authority and all system capabilities. The browser implementation may compile that trusted cabinet to WASM; this does not mean cartridges are WASM. Native/mobile cabinets run the same trusted language implementation, not separate per-cartridge binaries.

This design revises the executable WASM cartridge assumption in the earlier HAM 0.0.1 specification, particularly ARCH-06/07, cartridge manifest/runtime profile, package layout and related tests. It preserves existing strategy, session, catalog, security, reconstruction, licensing and device qualification obligations. The existing Rust/WASM Asteroid Belt preview is a prototype, **not an HGL-conforming cartridge**; port it by reexpressing its original rules as HGL, qualifying the replay and views, and labeling any behavior changes.

| Canonical strategy and driver → motivator | Architecture and feature | HGL SPEC family |
|---|---|---|
| HAM-STRAT-01; HAM-DRIV-01 → HAM-MOTI-01; HAM-DRIV-10 → HAM-MOTI-10 | HAM-ARCH-01/06/11; HAM-FEAT-01/06/11 | HGL-001/002/003/004/005/017 |
| HAM-STRAT-02; HAM-DRIV-02 → HAM-MOTI-02; HAM-DRIV-03 → HAM-MOTI-03 | HAM-ARCH-02/03/04/05/12; HAM-FEAT-02/03/04/05/12 | HGL-006–012/018/019 |
| HAM-STRAT-03; HAM-DRIV-04 → HAM-MOTI-04; HAM-DRIV-06 → HAM-MOTI-06 | HAM-ARCH-08/09; HAM-FEAT-08/09 | HGL-013/014/016 |
| HAM-STRAT-04; HAM-DRIV-07 → HAM-MOTI-07; HAM-DRIV-08 → HAM-MOTI-08 | HAM-ARCH-08/10; HAM-FEAT-08/10 | HGL-013–017 |
| HAM-STRAT-05; HAM-DRIV-05 → HAM-MOTI-05 | HAM-ARCH-06/07; HAM-FEAT-06/07 | HGL-001–005/012/015/017–019 |
| HAM-STRAT-06; HAM-DRIV-09 → HAM-MOTI-09 | HAM-ARCH-06/07/09; HAM-FEAT-06/07/09 | HGL-001/013/014/015 |

All HGL-nnn shorthand in this table refers to HAM-SPEC-HGL-nnn below. Use full IDs in machine-readable trace registry. Root reconciles proposal with package/security and CLI contracts before approval.

```mermaid
flowchart LR
    S[HGL source + structured data] --> C[Cabinet compiler]
    C --> B[Canonical HGL-BC]
    B --> V[Independent validator]
    A[Bounded assets] --> V
    V --> Q{Exact package passes gates?}
    Q -->|No| R[Quarantine + diagnostics]
    Q -->|Yes| I[Cabinet interpreter]
    U[Normalized participant inputs] --> I
    I --> H[Canonical state + events]
    H --> P2[2D renderer]
    H --> P3[3D perspective renderer]
    H --> K[Cabinet score, replay, checkpoint]
    B --> D[Disassembler and semantic decompiler]
    D --> S2[Rebuildable diagnostic source]
```

## 2. Language surface: bounded but expressive

HGL is a small statically typed, event/rule-driven DSL rather than a general-purpose programming language. Design goal: readable to a game author; structurally bounded enough for independent validation and deterministic replay. A game is a versioned definition with metadata, world layout, component schemas, declared initial state, input map, rule profiles, difficulty parameters, event handlers and separate presentation bindings. No recursion, arbitrary loops, reflection, import of code, runtime evaluation of strings, shared memory, dynamic allocation, external access, or unrestricted function pointers. No user-defined functions in HGL 0.1. Future syntax or instruction additions require a new cabinet language/bytecode version and explicit installation compatibility; no silent reinterpretation.

### 2.1 Proposed lexical and concrete grammar (EBNF)

ASCII identifiers match `[A-Za-z_][A-Za-z0-9_]*`; case sensitive. Source UTF-8 NFC; identifiers remain ASCII, descriptive strings may contain Unicode. Decimal integers, fixed literals with suffix `q` (e.g. `3.25q`), double-quoted JSON-style escaped strings, `true`/`false`, line comments `//`. No implicit semicolon insertion. Reserved tokens cannot be identifiers. Operators have conventional fixed precedence (unary, multiplicative, additive, comparisons, equality, AND, OR), left-associative except unary. Full grammar and lexer fixtures delivered with compiler.

```ebnf
game       = "game", ident, "version", string, "{", { decl }, "}" ;
decl       = world | enumDecl | stateDecl | poolDecl | inputDecl
           | profileDecl | skillDecl | collisionDecl | audioDecl
           | initialDecl | ruleDecl | viewDecl ;
world      = "world", "{", { ident, ":", literal, ";" }, "}" ;
enumDecl   = "enum", ident, "{", ident, { ",", ident }, "}", ";" ;
stateDecl  = "state", ident, ":", type, "=", literal, ";" ;
poolDecl   = "pool", ident, "[", int, "]", "{", { stateDecl }, "}" ;
type       = "bool" | "i32" | "u32" | "fixed" | "vec2" | "vec3"
           | "color" | "string_id" | "asset_id" | "player_id"
           | "entity_id" | ident ;
inputDecl  = "input", ident, ":", ("axis" | "vector2" | "button"
           | "choice"), ";" ;
profileDecl= "profile", ident, "{", { ident, ":", literal, ";" }, "}" ;
skillDecl  = "skill", ident, "{", { ident, ":", literal, ";" }, "}" ;
collisionDecl = "layer", ident, ";"
           | "collider", ident, "for", ident, "{", { ident, ":", literal, ";" }, "}"
           | "contact", ident, ",", ident, "{", { ident, ":", literal, ";" }, "}" ;
audioDecl  = "audio", "{", { soundDecl }, "}" ;
soundDecl  = ( "cue" | "emitter" | "listener" | "bus" ), ident,
             "{", { ident, ":", literal, ";" }, "}" ;
initialDecl= "initial", block ;
ruleDecl   = "on", event, [ "when", expr ], block ;
event      = ("tick" | "start" | "profile_changed" | "difficulty_changed"
           | "player_join" | "player_leave") | "press", "(", ident, ")"
           | "collision", "(", ident, ",", ident, ")" ;
block      = "{", { stmt }, "}" ;
stmt       = path, "=", expr, ";" | "emit", ident, "(", [ args ], ")", ";"
           | "if", expr, block, [ "else", block ]
           | "each", ident, "in", ident, block ;
viewDecl   = "view", ("two_d" | "three_d"), "{",
             { "bind", ident, "to", string, ";"
             | ident, ":", literal, ";" }, "}" ;
args       = expr, { ",", expr } ;
expr       = literal | path | ident, "(", [ args ], ")" | "(", expr, ")"
           | unary, expr | expr, binary, expr ;
path       = ident, { ".", ident } ;
literal    = int | fixed | string | "true" | "false" | ident
           | "[", literal, { ",", literal }, "]" ;
```

Grammar permits only closed, typed intrinsics in call position; functions do not execute user-defined code. An unqualified identifier is resolved against lexical bindings, declared state and enum discriminants; dotted paths access declared components or reserved read-only records (`input`, `param`, `event`, `participant`, `host`). No host object traversal. Scope and field schema are validated statically. Duplicate definitions, unused reserved fields, unknown assets, illegal literals, invalid bounds and undeclared event types are hard errors. Top-level declaration order is canonical except handler declaration order, which determines same-event rule ordering. No game-defined events in 0.1; `emit` means a typed command to a closed cabinet primitive, not dispatch of arbitrary names.

### 2.2 Type system and numeric behavior

| Type | Contract |
|---|---|
| bool, enum | Explicit boolean, declared finite enumerations. No truthiness conversion. |
| i32/u32 | Exact signed/unsigned 32-bit integers; checked operations; invalid overflow/underflow is deterministic rule fault. |
| fixed | Signed Q16.16, two's complement i32 representation, unit range −32768 to 32767.9999847. Multiply/divide use widened i64 intermediate, round toward zero, reject division by zero and out-of-range result. Literal conversion exact where representable, otherwise nearest ties-to-even with compiler warning. World resolution and limits declared accordingly. |
| vec2/vec3 | Fixed-point coordinates; component-wise arithmetic only where signatures permit; x/y/z axes canonical. |
| color, string_id, asset_id | Closed compiler-resolved indices to bounded immutable palette, localized text and asset tables. Raw strings permitted only at declaration/build-time; no runtime string concatenation or markup interpolation. |
| player_id/entity_id | Opaque bounded identities; entity with generation counter prevents stale handles from naming a new occupant. Invalid identities fail action before side effects. |
| pool | Fixed maximum capacity, structure-of-arrays or equivalent with declared fields and typed default. Stable slot order and active flag maintained by cabinet; no resizing or arbitrary indexing. |

No number-to-bool or string-to-identity coercion. All conversion is typed intrinsic with checked result. Simulation uses no floats, wall-clock, unseeded randomness, host locale or floating GPU results. Seeded cabinet PRNG algorithm and version are encoded in replay contract. Renderers may use floating-point solely to present canonical state, not drive rules or authority. Fault behavior: reject impossible operation, abort the entire tick transaction, leave last committed state intact, pause session with diagnostic, record fault in replay; do not substitute an undocumented value or award failed score. Whole-state rollback also covers random state, event queues and pending score deltas.

### 2.3 Cabinet runtime and rule semantics

The world declares dimension, units, bounds, tick rate (60 Hz only for 0.1), maximum local players (1–4), and finite pools. Minimum safe configured ceilings proposed for qualification: 64 pools, 4,096 active entities total, 65,536 instructions per tick per cartridge, 8,192 queued effects/events, at most 64 nested expressions, 16 event handlers per event. These are upper caps, not promises of 60 Hz on all devices; cabinet MUST enforce stricter qualified profiles and record effective limits. Static expansion of nested `each` loops uses declared pool capacity/branch costs; reject programs exceeding cabinet limit before install. Runtime independent counters still enforce budget. No unbounded iteration, indirect jump, recursion or spontaneous entity creation; `each row in pool` iterates active slots captured at event start, ascending ID. Spawn/despawn requests commit at deterministic phase boundary; never modify iterator membership mid-handler.

One tick has a documented sequence: (1) snapshot normalized inputs, queued cabinet commands and sorted players; (2) validate and apply profile/difficulty/assist commands, dispatch changes; (3) dispatch button-press and committed-choice edges in player/action order; (4) execute tick rules; (5) cabinet physics and collision detection in bounded world; (6) dispatch collision rules ordered by pool/entity IDs; (7) stage bounded resulting effects, resolve and atomically commit; (8) emit immutable state snapshot, sequence, events and score class to presentation/replay. No reentrant events in same phase. Concurrent collision requests that target an already reserved/deleted entity are deterministically resolved in order; a repeated score/collect command cannot double-award the same entity. Phase ordering, primitive signatures and physics (integration, shapes, collisions, topology, movement, path following, hit tests, scoring, seeded generation) are versioned contracts. Physics contact and scoring depend on state not renderer. A rule body may write only declared game state and fields of a current `each` binding; entity ownership/protection/score effects use cabinet commands.

Initial state starts only once per game session; restart explicitly constructs new state and seed. Checkpoint stores game ID/version, bytecode digest, language and cabinet ABI version, tick, ordered state, participant map, random state, profile/skill, assistance and score class. Save/load uses cabinet format and version-specific migration; HGL cannot access filesystem, database, time, process, device, microphone, camera, network, clipboard, dynamic module or shell. Debugger observes or steps interpreter through trusted developer tooling against an isolated copy; debug mutation disqualifies score and cannot mutate original release.

## 3. Authoring for games rather than one game engine

The cabinet supplies typed primitive families, not per-title executable game templates:

| Cabinet primitive | Example behavior | Authority |
|---|---|---|
| motion, bounds, collider, grid, route | Fixed-step movement, bounce/wrap/clamp, blocked tiles, path following, route progress | Simulation capability; deterministic and bounded |
| spawn, despawn, collect, health, lives, checkpoints | Entity lifecycle, award exactly once, damage/invulnerability, progress/resume | Host validates and commits commands |
| seeded_pick, timer, schedule | Repeatable variation, fixed tick timers, bounded delayed commands | Host PRNG and fixed tick scheduler |
| quiz_choice, answer, round, scoreboard | Local structured question bank, selected options, result/timing policy | State and score host-checked; text as asset |
| bind_camera, bind_mesh, bind_sprite, bind_hud, style, cue | Geometry/sprite, colors, lighting presets, animations, camera, pulse feedback, audio | Presentation-only declarations, no custom shader/code |
| input.axis/vector2/button/choice | Intent after device mapping; full ranges, deadzone, threshold, remappable roles | Cabinet adapts device; no raw device access |

These name families are design scope, not a claim a finished API exists; each callable operation requires exact signature, bounded cost, allowed phases, invalid-input behavior, tests and versioning before implementation. The initial four examples demonstrate distinct data layouts and general primitive combinations (not recreations of any existing game). Multiple different games should use the same language without adding a game-specific special case to the cabinet. User-created games may define their own mechanics from existing primitives; materially missing operations become independently specified, tested cabinet capabilities.

### 3.1 Illustrative HGL source fragments (not compiled; proposed signatures)

```hgl
game orbital_courier version "0.1.0" {
  world { ticks: 60; players: 2; width: 1000q; height: 720q; depth: 180q; }
  input steer: vector2;
  input rise: axis;
  input pulse: button;
  pool beacon[24] { state position: vec3 = [0q, 0q, 0q]; }
  state deliveries: u32 = 0;
  profile surface { spatial: false; }
  profile volume { spatial: true; }
  skill normal { speed: 3q; drift: 2q; }
  initial { emit spawn_field(beacon, 12); }
  on tick { emit move_participants(input.steer, input.rise, param.speed); }
  on collision(participant, beacon) { emit collect_and_score(event.entity, event.player, 100); }
  on press(pulse) { emit repel(event.player, 100q); }
  view two_d { bind beacon to "beacon_icon"; camera: overhead; }
  view three_d { bind beacon to "beacon_mesh"; camera: orbit; }
}
```

The source below is a *fragment* of a maze runner, where pool schemas, assets, stage metadata and starting positions would also be declared. A maze cell graph is declarative constrained data (bounded rectangular grid, portals validated in pairs); a 2D tile map and 3D floor/wall mesh both reflect the same traversability graph.

```hgl
input direction: vector2;
state keys: u32 = 0;
on tick { emit grid_step(input.direction); }
on collision(participant, key_token) { emit collect_and_score(event.entity, event.player, 50); }
view two_d { bind corridor to "map_tiles"; camera: overhead; }
view three_d { bind corridor to "wall_mesh"; camera: chase; }
```

A racing cartridge defines route/checkpoint topology, vehicle envelopes, handling parameters and optional ghost replay (no host network). A 3D route model and 2D route map bind the same checkpoint positions. Example:

```hgl
input steer: axis;
input accelerate: axis;
input brake: button;
on tick { emit drive(input.steer, input.accelerate, input.brake); }
on collision(participant, checkpoint) { emit route_checkpoint(event.player, event.entity); }
view two_d { bind vehicle to "vehicle_icon"; camera: overhead; }
view three_d { bind vehicle to "vehicle_mesh"; camera: chase; }
```

An original quiz cartridge has local schema-validated question bank, authored question/answer strings, option list, localization and correctness fields. Question data is visible in source by design; no claim of anti-cheat in local competition. Both representations are accessible; 2D panel presentation and genuine 3D spatial stage with geometrically presented answers, shared selected answer and remaining ticks.

```hgl
input answer: choice;
state correct: u32 = 0;
on press(answer) { emit quiz_submit(event.player, input.answer); }
view two_d { bind question_panel to "quiz_card"; camera: overhead; }
view three_d { bind question_panel to "stage_panel_mesh"; camera: stage; }
```

No HGL snippet is a complete compile fixture until full intrinsic and event binding signatures are frozen. Example assets must be original or lawfully licensed; no cloned game layouts, character/art/music, hooks or protected source.

## 4. Game feel, input, presentation, live state and multiplayer

### 4.1 Declarative collision schema and responses

The cabinet exposes collision at the game-design level, not raw physics internals. Every collider binds to a declared pool or participant schema: shape, fixed local offset, extents, layer, collision profile, and whether it is solid or a sensor. Supported initial forms are circle / axis-aligned box in planar simulation and sphere / axis-aligned box / capsule in spatial simulation (capsule axis declared); any compound or oriented shape is a future separately specified bounded primitive. A renderer never infers collider boundaries from untrusted mesh or visual pixels. Game profile declares planar versus spatial detection; visual projection switches do not change collision dimensions. Multiple colliders per entity have fixed bound and stable ID. Shape extents are positive bounded fixed values and inside world coordinate contract; zero, negative, NaN-like, out-of-range, dangling references, duplicate layer/contact definitions and unsupported shapes are rejected.

Layer matrix uses explicit unordered layer pairs with modes `none`, `sensor`, `solid`. Missing pairs default none. `sensor` emits contact without physical response; `solid` performs bounded deterministic response `stop`, `slide`, `bounce` or a separately defined cabinet collision primitive (fixed restitution parameter range [0,1]). Contact events enter/stay/exit derive from previous committed contact set and current collision phase, ordered by stable participant/entity and collider IDs. A game can select detection policy `discrete` or qualified swept primitive for fast objects; tunneling boundaries and exact overlap contact tests are versioned. Event action can cause damage, collect, checkpoint, spawn an effect or trigger a cue. Event handling cannot alter the physics algorithm, bypass collision rules or mutate host score. Interaction between repeated contacts, simultaneous collection, despawn and cooldown is deterministic; only one authoritative award per reserved collectible. A bounded collision-pair budget limits broad/narrow-phase work independent of authored handler instruction counts; overflow faults the transaction rather than silently dropping contacts.

Illustrative declaration, matching the original space-navigation example (additional event binding/primitive signature freeze required):

```hgl
layer pilots;
layer rocks;
layer beacons;
collider pilot_body for participant { shape: sphere; radius: 12q; layer: pilots; sensor: false; }
collider rock_body for rock { shape: sphere; radius: 24q; layer: rocks; sensor: false; }
collider beacon_sensor for beacon { shape: sphere; radius: 18q; layer: beacons; sensor: true; }
contact pilots, rocks { mode: solid; response: bounce; restitution: 0.5q; event: enter; }
contact pilots, beacons { mode: sensor; event: enter; }
on collision(participant, rock) { emit damage(event.player, 1); emit cue_for("hull_tap", event.player); }
```

Future planar versions use explicit circle/box colliders, not implied renderer-specific geometry. Maze walls may stop/slide using box collisions or the cabinet grid collision graph; racing checkpoints can be non-solid sensors with ordered route progression; quiz choice panels use cabinet-defined hit regions, focus navigation and answer actions rather than relying on 3D mesh hit-testing as score authority.

### 4.2 Declarative audio schema: 2D, 3D and accessibility

Audio is a presentation binding to immutable simulation state and committed events, not game authority. Cabinet audio system owns all decoding, mixing, timing, haptics and device access. Audio declarations select a manifest-referenced cue ID, bus (music/effects/ui), gain in [0,1], pitch preset or bounded playback rate, start policy, sequential/concurrent limits, and finite/repeat loop policy. The cabinet manages target view: 2D may use mono/stereo pan derived from canonical x and listener positions; in 3D spatial sound projects the same canonical source and listener geometry into cabinet-owned panning/attenuation. Emitter binding includes stable entity ID or fixed world position, orientation preset, min/max distance, rolloff model (linear or inverse-clamped), optional qualified occlusion preset, priority and maximum simultaneous voices. Listener binds to participant/declared camera in presentation space. For split-screen, choose local listener mix or shared listener explicitly, not multiple unbounded output streams. Audio viewpoint change is seamless where possible and never changes game tick, event, score or profile. Muted/silent or audio unavailable game continues and has accessible visual cues for all material information; user volume, reduced motion, mute and captions/visual alternatives are cabinet preferences.

Allowed audio asset types in proposed 0.1 profile: PCM WAV, MP3 as decoded bounded audio, MIDI as bounded inert Standard MIDI File note/controller event data interpreted by cabinet-owned instrument bank (no SysEx or external MIDI device command), and declarative simple oscillator/short tone envelope data for original SFX (no cartridge synth program, custom DSP, or executable instrument plugin). Validate format magic, channels/sample rates/duration, decoded byte cap, event counts, track lengths, tempo ranges, note ranges, supported messages and voice limits before loading. Decode only via trusted bounded cabinet decoders; malformed media or unsupported format is rejected or marked unavailable per explicit policy, not invoked. All included audio must be original, lawfully licensed or user-provided with documented rights; never recreate protected music or use protected score/recording data without authorization. No remote audio streams.

```hgl
audio {
  bus effects { gain: 0.7q; voices: 12; }
  cue hull_tap { asset: "sfx_hull_tap"; bus: effects; gain: 0.5q; loop: false; }
  emitter pilot_contact { cue: "hull_tap"; source: participant; min_distance: 15q; max_distance: 400q; rolloff: linear; }
  listener pilot_listener { source: participant; mode: spatial_in_three_d; }
}
```

The asset manifest, not a filesystem API, resolves game references. Proposed record: `{"id":"sfx_hull_tap","path":"assets/audio/hull-tap.wav","media_type":"audio/wav","bytes":1234,"sha256":"<64-hex digest>","sha512":"<128-hex digest>","license":"CC0-1.0","license_path":"LICENSES/CC0-1.0.txt","provenance":"assets/audio/provenance.json"}`. The numbers/digests are placeholders for actual build-generated records. IDs use lower-case ASCII stable identifiers and are unique under portable case-folding; path is normalized relative to cartridge root, canonical byte encoding, no absolute path/separator ambiguity/traversal/symlink/duplicate/case collision. Every record binds exact declared type, size, checksums, license and provenance to bytes. Host checks decoded format against declared media type, independent of filename. Every sound, mesh, texture, level, palette, font/text bank and other asset used by HGL is manifest-resolved with exact identity; no runtime filesystem, arbitrary URL, or external service lookup.

### 4.3 Presentation and player controls

Author controls color palettes, visual scale, timing, acceleration, drag, turn envelopes, deadzones (preferred default only; cabinet remapping authoritative), camera zoom and presets, motion smoothing, named animation/cue transitions, accessible HUD fields, controller haptics presets (user opt-in), and data-only music/sound cue references; no embedded scripts, shaders, synth programs or network-driven effects. Assets are bounded declarative sprites, texture images, mesh arrays/materials, animation keyframes, map/tile graphs, static text tables and decoded audio formats admitted by cabinet profile. No URL or path traversal, remote asset, active document, arbitrary HTML/XML/SVG scripts, system font loading, external shader/material reference or executable codec plugins. Cabinet validates topology, index ranges, dimensions, colors, animation times, total decoded size and audio duration before use; use original or licensed assets. Optional audio should not be required for gameplay; cabinet always supplies non-audio equivalent cues.

View `two_d` presents parallel projection/sprites and map. View `three_d` presents geometry with perspective camera and depth ordering/occlusion, 3D animation/mesh/extrusion from eligible structured data. A perspective warp of a screenshot is not full 3D. Both consume the same exact immutable snapshot, state IDs and assets. View change draws successful new mode before persistence; initial 2D or last successful mode, per cartridge. On 3D capability failure, remain in old view, report reason. Changes neither reset tick/seed/positions/scores nor silently switch rules. In spatial profiles 2D must communicate depth (layer marker/cue); a separate explicit gameplay-profile switch may alter dimensional movement, difficulty, life policy or behavior. A modern profile is not merely the 3D camera.

Skill and gameplay profile switches are queued at tick boundary and validated with existing state; supported profile pairs declare migration schema and exact deterministic transformation using bounded state mapping. Refuse an unsafe transition atomically. Preserve identity/progress unless an explicit migration rule specifies a visible effect; require player confirmation for a lossful transition. Effective skill and gameplay variants appear in session HUD. Adaptive skill is a deterministic cabinet policy operating on declared progress measurements with clamped parameters and cooldown; never depends on the host/device. Initial selected skill/profile before start define the standard category. Subsequent material change flags Changed, assist (e.g. extra lives) flags Assisted, debugger/mutation flags Sandbox; sticky classifications and clear separation in local records. Custom game state cannot clear/forge host classification. Cosmetic settings are not assists.

Normalize actions `axis` signed fixed [-1,1], `vector2` direction with clamped magnitude, `button` down/edge with explicit semantics, `choice` bounded index with a committed selection edge. Cabinet maps physical joystick/gamepad, touch virtual stick/trackball/swipes/buttons, keyboard arrows/WASD/IJKM, relative trackball and cursor. Distinguish continuous axes, relative deltas, button edges and repeats; cabinet provides calibration, accessibility alternatives and identity mapping. Games specify available controls and preferred bindings but cannot make a physical brand or raw OS device mandatory. Each binding reports capability constraints.

Same-device multiplayer with 1–4 local participants: cabinet assigns stable player IDs and device mappings; HGL sees sorted per-player normalized actions, not device identifiers. Rule metadata declares simultaneous, turn-based or shared-cooperative play and portrait/landscape layouts; choose split-screen or single camera via view declaration. Multiplayer profile/skill/assistance changes require declared authority policy (host or all participants confirmation) before atomic tick commit. Pause is cabinet-owned; disconnect/remap cannot duplicate action or create a player automatically. For turn-based play, cabinet exposes current participant. No networking intrinsic; future LAN/online transport is cabinet-owned and session log deterministic, not HGL authority. Qualification of local multiplayer is independent from network claims.

## 5. Compilation, bytecode and reverse engineering

Compiler and independent verifier belong to trusted cabinet tooling. Pipeline: UTF-8 parse → name/type check → semantic manifest/profile/asset link → bounded typed IR → cost analysis → canonical relocatable-free HGL-BC → independent bytecode validation → package staged → source-to-bytecode reproducibility check → security/acceptance policy gate. Human-readable source is mandatory, not replaced by decompilation. Reject code retrieved from remote URLs and all arbitrary source/build scripts; HGL tests themselves are declarative vectors. Source archive must hold all inputs and cabinet version/toolchain/dependency locks per broader reproducibility specification.

HGL-BC is a closed cabinet-specific stack/typed-register instruction set with magic, version, canonical content/section lengths, bounded resources, state schema, type table, constant pool, asset IDs, event entries, instructions, deterministic phase metadata and source map. Choose exact little-endian instruction encoding in separate byte-spec freeze; no absolute addresses, host-call identifiers, import/export linking, extension opcodes, raw pointers, data-as-code conversion, computed branch, self-modification, external code or unchecked indexes. Branches use validated forward target offsets except compiler-structured bounded iteration op with static bound and single entry/exit. No unrestricted backward branch. Validator verifies section layout, canonical encoding, all reachable/unreachable instructions, control-flow target and structured iteration, stack/register types/height, exact primitive signatures and phase capabilities, declared table references, maximum static cost and resource limits; unknown data/opcodes invalid. Bytecode is not general-purpose WASM or any VM bytecode supplied by author outside HGL compiler outputs.

Release identity hashes exact source, assets, BC, manifest and tests; same HGL and compiler version generates byte-identical BC with canonical ordering independent of host locale, path, timestamps and randomized hash iteration. Package format/security uses revised HAM contract. Compiler bytecode generated at trusted build time; install verifies it independently; source recompilation comparison is required for official and qualified third-party distribution. For platforms where integrated compilation is not admitted, admit only exact bytecode verified and source correspondence evidenced by trusted build gate; report that creation/rebuild unavailable on device and export complete offline kit for desktop. Install/scan cannot trust the cartridge's own report or signature alone. Distinguish integrity, validation, qualification, signature and policy decision.

Proposed existing command-family additions (design only):

```text
ham-sdk check GAME.hgl
ham-sdk build -o GAME.hgb GAME.hgl
ham-sdk disassemble GAME.hgb
ham-sdk decompile -o GAME.normalized.hgl GAME.hgb
ham-sdk debug --seed 42 --ticks 240 GAME.hgb
ham-sdk test --vectors FILE GAME.hgb
ham-cartridge inspect PACKAGE.tar.gz
ham-cartridge fsck PACKAGE.tar.gz
ham-cartridge repair -o NEW.tar.gz PACKAGE.tar.gz
```

Disassemble outputs stable canonical opcode, typed arguments, event entry, control flow, cost and optional source map. Decompile reconstructs semantically equivalent normalized valid HGL for supported compiler-produced BC; cannot promise original names/comments/format where lost, must not invent missing assets or source. Exact original source is exported separately. Round trip compiler(build(decompile(BC))) equals canonical normalized bytecode excluding source map/editor metadata; canonical replays match exact authoritative state, events and score. Unknown future versions and corrupted bytecode are diagnosed; no arbitrary execution. Debugging and fsck operate on staged copy, no destructive mutation; repair never auto-installs, never restores invalid signature, never silently changes gameplay. Each command has POSIX-style help/man page/offline platform docs per HAM-SPEC-CLI-001–008; exact argument/exit-status semantics freeze separately with tests. No command names presented as currently working.

## 6. Atomic normative requirements and acceptance

All SHALL clauses are proposed gate requirements. Test IDs below are minimum independent acceptance vectors; they are not test execution results. Each positive test verifies exact expected behavior and each negative requires intact prior registry/state and actionable diagnostics. Independent test implementation must not merely call compiler validator as its oracle. Expand vectors to property, mutation, fault injection, fuzz, integration and physical device qualification. Bytecode version/asset schema test vectors shipped as canonical fixtures. Every release reports pass/fail/not-run separately.

| SPEC ID / SHALL | Test ID and concrete input | Expected result |
|---|---|---|
| HAM-SPEC-HGL-001: admit only HGL/BC and allowed bounded data assets; no executable or active content. | HAM-TEST-HGL-001-A valid HGL archive, then add ELF, JS, WASM, shader or active SVG file disguised as texture. | Valid staged candidate eligible; each mutation quarantined before any interpreter/renderer invocation even if correctly signed; original unaffected. |
| HAM-SPEC-HGL-002: parse and statically type-check source against versioned grammar, scope, literals and signatures. | HAM-TEST-HGL-002-A compile valid typed fixed movement; change fixed to bool, unknown action, duplicate state, overflowing integer. | First deterministic BC; all invalid rejected with source location and error code, no executable output. |
| HAM-SPEC-HGL-003: guarantee closed instruction set, bounded static control flow and independent validation. | HAM-TEST-HGL-003-A mutate valid BC opcode to unknown, jump into operand, stack underflow, unbounded backward jump, illegal phase command or oversized pool. | Compiler-independent verifier rejects each candidate before runtime, registry intact. |
| HAM-SPEC-HGL-004: bound memory, events and tick work; runtime independent limits enforce atomic deterministic fault. | HAM-TEST-HGL-004-A boundary pool/work fixture; nested each that exceeds cap; test-only VM fixture forces budget exhaustion. | Boundary accepted; static oversize rejects; runtime exhaustion pauses with prior state hash, PC/phase/error and no score. |
| HAM-SPEC-HGL-005: identical deterministic canonical simulation on qualified hosts. | HAM-TEST-HGL-005-A seed 42 + recorded 600 input ticks on native and cabinet WASM host; replay movement, collision, profile and pause. | Per-tick canonical hashes/events/score equal; rendering pixels not equality oracle. |
| HAM-SPEC-HGL-006: both render contracts represent same canonical state, real 3D geometry and perspective. | HAM-TEST-HGL-006-A paused spatial scene with near/far geometry, occlusion, depth marker; toggle 2D→3D→2D and inject 3D initialization fault. | Expected geometric depth differences and 2D depth cues, identical canonical state; failed mode retains prior mode/preference. |
| HAM-SPEC-HGL-007: normalize/remap device actions independently of gameplay. | HAM-TEST-HGL-007-A keyboard arrow/IJKM, touch stick, physical joystick/gamepad and trackball equivalents; cancellation/disconnect. | Same intended normalized vectors and release/no-stuck input; physical-device qualification separate; unavailable controls accurately reported. |
| HAM-SPEC-HGL-008: apply profile and skill changes at tick boundary, validate migration without reset. | HAM-TEST-HGL-008-A states zero/positive depth, profile surface→volume→surface and adaptive changes at tick 180; invalid pair. | Explicit migration preserves declared identity/progress, class flags; invalid transition refuses atomically; deterministic adaptive outcome. |
| HAM-SPEC-HGL-009: keep score authority and sticky classification cabinet-owned. | HAM-TEST-HGL-009-A standard play, visual-only mode change, then difficulty change, add life, resume baseline, debugger mutation; attempt state path host.scoreClass write. | Standard→Changed→Assisted→Sandbox only as defined; visual unchanged; reject write; no mixed-class standard score. |
| HAM-SPEC-HGL-010: support bounded local multiplayer participant identity and normalized per-player action scheduling. | HAM-TEST-HGL-010-A two devices join, simultaneous collision with one token, remap/disconnect, turn-based second player's input outside turn, unauthorized pause/profile edit. | One exact collection/award, deterministic ownership/order, no unintended participant, no out-of-turn effect, policy denies unauthorized change. |
| HAM-SPEC-HGL-011: make genre variety achievable through general primitive contracts and data. | HAM-TEST-HGL-011-A separate original space navigation, maze, racing, quiz cartridges using same compiler/runtime version, each playable in both modes. | Distinct intended mechanics and original assets; no dedicated host per-title execution or fallback; human playability review and recorded qualification. |
| HAM-SPEC-HGL-012: validate data assets, deny all direct system capability and hostile media. | HAM-TEST-HGL-012-A valid image, mesh and bank; inject huge decoded texture, out-of-bounds mesh, external URL, active text, path traversal, forbidden host command. | Valid assets eligible; malformed/active/external inputs rejected at stage; zero unauthorized calls; no partial install. |
| HAM-SPEC-HGL-013: retain reproducible source/compiler/BC and deterministic package build, no arbitrary hooks. | HAM-TEST-HGL-013-A build same source twice from extracted offline kit different dirs/locales; inject build hook or source mismatch. | Canonical BC/package hashes equal under normalized metadata; source mismatch or hook rejected. |
| HAM-SPEC-HGL-014: support independent disassembly and semantic decompilation of valid supported BC with honest source limitations. | HAM-TEST-HGL-014-A disassemble/decompile→recompile supported canonical BC containing control flow; corrupt or change major version. | Normalized BC semantics and replay hashes match; original source separately preserved; corrupt/unknown version diagnosed without execution. |
| HAM-SPEC-HGL-015: immutable archive integrity, quarantine, signed-policy distinction, non-destructive fsck/repair. | HAM-TEST-HGL-015-A flip byte, repair from exact known source into new file; present forged compiler report and valid signature over malicious BC. | Original untouched, candidate distinct identity/qualification needed; no auto-install; malicious BC rejected independently. |
| HAM-SPEC-HGL-016: provide exportable offline language spec, bytecode spec, SDK docs/help, conformance vectors and rebuild kit. | HAM-TEST-HGL-016-A disconnect provisioned cabinet; extract docs/source/manifest/vectors; reconstruct on clean qualified desktop. | Complete accessible local bytes, reproducible verified output or precise missing prerequisite; mobile restriction reported honestly; POSIX help/man test separately passes. |
| HAM-SPEC-HGL-017: differentiate implementation, unit checks, adversarial tests, cross-platform tests and real playability acceptance. | HAM-TEST-HGL-017-A inject parser, verifier, instruction limit, score class and 3D depth mutations separately; compare ordinary/friendly/unfriendly vectors and release gate. | Each relevant negative test detects its mutation; any failed/not-run required gate prevents qualification; raw reproducible traces stored. |
| HAM-SPEC-HGL-018: declare validated collider shapes, layer matrix, sensor/solid response and contact events independent of renderer. | HAM-TEST-HGL-018-A two circles overlap and separate exactly once, sphere depth prevents collision, sensor pairs generate no displacement, solid bounce obeys fixed restitution; toggle render during contact; invalid extent/layer/matrix and pair-budget exhaustion. | Exact ordered enter/stay/exit and deterministic response per profile; view leaves collision state unchanged; malformed declares reject; budget overflow rolls back tick. |
| HAM-SPEC-HGL-019: declare 2D/3D audio emitters, listeners, attenuation, media and bounded cue policy using manifest asset IDs. | HAM-TEST-HGL-019-A play original lawful WAV/MP3/MIDI/short-tone fixtures, test near/far listener and 2D/3D switch, visual fallback while muted; malicious MIDI SysEx, invalid rate, oversized decode, wrong checksum/type/ID. | Qualified decodes and expected attenuation/mix without canonical state change; mute retains game cues/behavior; hostile assets rejected without device/system action. |

## 7. Next gates and unresolved design choices

1. Freeze 0.1 lexical grammar, type/environment bindings, primitive signatures/event phases, canonical numeric and resource conventions with representative author feedback. Choose exact instruction format and limits against actual low-end mobile devices; do not treat proposed numbers as benchmarks.
2. Implement minimal dependency-conscious Rust parser/type checker and separately implemented bytecode reader/validator; pin mise/RTK/toolchain and retain raw build/test output. First qualify hostile lexer/parser/decoder/budget conditions before accepting packages. No unreviewed interpreter opcode shortcuts.
3. Implement interpreter transaction, deterministic checkpoint/replay, headless test fixtures and native/WASM parity. No cartridge-supplied WASM; WASM is cabinet distribution.
4. Port original Asteroid Belt gameplay to HGL; compare against declared/approved new behavior rather than pretending source WASM can simply be decompiled into a compliant cartridge. Build maze/racing/quiz fixtures and local multiplayer control proof.
5. Integrate shared render/input adapters, assets, archive manager, immutable score integrity, SDK/CLI/man/export, repair, studio editor and UI documentation links. Test positive/negative/mutation and actual touch/controller/mobile/native/browser pathways. Mobile store admissibility and code/data definitions require platform-specific current review at release; data-only format reduces risk but does not guarantee approval.
6. Review language extensibility after initial games: explicit spatial semantics, animation schema, advanced puzzle rule patterns, AI pathing primitives, boss/event phase scheduling, multiple local controllers, accessibility and deterministic adaptive policies. Add only versioned independently testable language features. Avoid turning expressive growth into unrestricted execution or per-game cabinet hardcoding.

**Open decisions:** final HGL naming; whether one canonical skill vocabulary plus author parameters vs additional skill definitions; exact stack/register encoding, IR and signed bytecode package revision; release-specific budgets and maximum decoded asset sizes; exact data media allowlist and decoder ownership; handling offline correspondence verification in constrained mobile stores; stable semantic decompiler treatment of debug-only metadata. These are design choices for approval/freeze, not gaps to paper over with claims of successful build. 


---

# Specialist B — VM, execution and security

# HAM-004 — Cabinet-interpreted cartridge VM: contract-first proposal

**Status:** design draft for parent review; not implemented, tested, qualified, or authorized for prototype changes.  
**Copyright © 2026 Frederick Bloom. Official implementation and cartridges: AGPL-3.0-only.**

## 1. Strategic change and traceability

This contract supersedes, for **user-supplied cartridges**, proposals for WASM modules, native libraries, subprocess plugins, or scripting engines. The cabinet implementation can itself still be compiled to WASM for browsers or to native machine code for desktop/mobile. The cabinet never loads cartridge-provided WASM, native/JS bytecode, JavaScript, DLLs, dynamic libraries, or shell scripts. Authoring tools compile a domain-specific game language to an explicitly specified, architecture-independent instruction data format. A trusted cabinet interpreter consumes these instructions. The cartridge is untrusted data, not a trusted executable extension.

| Strategy | Driver | Motivation | Architecture / feature |
|---|---|---|---|
| STRAT-VM-01: A cabinet, many games, portable offline | DRIV-VM-01: desktop/mobile/browser runtime divergence | MOTI-VM-01: identical game semantics with cabinet-owned execution | ARCH-VM-01 cabinet/scheduler/verifier/interpreter; FEAT-VM-01 portable deterministic instruction data |
| STRAT-VM-02: Trust must fail closed | DRIV-VM-02: third-party cartridge hostility, resource exhaustion, arbitrary execution | MOTI-VM-02: enforce a constrained semantic boundary, not promise that data is harmless | ARCH-VM-02 admission/resource monitor/capability broker; FEAT-VM-02 bounded verification and abort |
| STRAT-VM-03: Same game, many modes/devices | DRIV-VM-03: duplicated rules and divergent control/render implementations | MOTI-VM-03: one authoritative state with live visual and approved rule changes | ARCH-VM-03 canonical state, scene bridge, input/network broker; FEAT-VM-03 2D/3D and multiplayer |
| STRAT-VM-04: Independently implementable, debuggable, recoverable | DRIV-VM-04: opaque binaries and vendor dependence | MOTI-VM-04: publish specs, source, compiler and verifier and reconstruct offline | ARCH-VM-04 versioned format, source maps, replay and debugger; FEAT-VM-04 authoring and reproducibility |

The identifier namespace is proposed; parent integration must link it to existing HAM driver/feature IDs and mark older executable-cartridge contracts as superseded, never silently delete provenance.

```mermaid
flowchart TD
 A[Game DSL source plus data assets] --> B[Offline compiler]
 B --> C[Canonical instruction data plus manifest, tests, debug map]
 C --> D[Archive integrity and asset validation]
 D --> E[Typed instruction and resource verifier]
 E -->|Reject or unknown| Q[Quarantine with diagnostic]
 E -->|Qualified exact content| F[Cabinet scheduler]
 I[Input broker and multiplayer frames] --> F
 F --> G[Bounded interpreter transaction]
 G -->|Validated intents| H[Capability broker]
 H --> J[Commit canonical state]
 G -->|Fault or fuel exhaustion| X[Rollback tick and fault record]
 J --> K[2D view]
 J --> L[3D view]
 J --> M[Saves, replay and score policy]
```

## 2. Portable instruction data: proposed VM v0.1

**HAM-SPEC-VM-001** (ARCH-VM-01, FEAT-VM-01): A cartridge contains a manifest, DSL source, canonical instruction stream, typed schema, declarative scene/assets, compiler/verifier version and hashes, optional source maps, and contract tests. It declares formats, requested capabilities/quotas, render support, multiplayer limit and compatible semantics versions. The cabinet admits only the exact supported bytecode encoding, known opcodes, types, host capability IDs and validated referenced content. Unknown mandatory items reject, with no fallback to an external code executor. Source is authoring/documentation data; the cabinet interpreter never evaluates source text.

**HAM-SPEC-VM-002**: Recommended first format: small structured typed stack VM, rather than arbitrary jump/register ISA or embedding an existing general-purpose language runtime. The normative wire encoding must assign immutable opcode numbers, canonical little-endian fixed-width fields and length-delimited sections; no platform pointer size, padding, executable machine instruction, self-modifying data, dynamic code load or machine-dependent byte order. Proposed section order: header magic/version/flags/total length, type+state declarations, typed constants, bounded function descriptors, code blocks, capability/import declarations, scene and asset references. Each section has explicit declared sizes bounded and checked before allocation; exact structural lengths, no overlapping or duplicate sections, no trailing unparsed bytes. The final encoding table and test corpus are a required next design gate; this draft deliberately does not assert that a loader exists.

**HAM-SPEC-VM-003**: A finite initial instruction family is proposed:

| Family | Candidate instructions / semantics |
|---|---|
| Constants and typed values | CONST_I32, CONST_U32, CONST_Q16, CONST_BOOL, CONST_ID; DUP/DROP where statically typed |
| Arithmetic/comparison | IADD/ISUB/IMUL/IDIV, U* and Q* typed equivalents, MIN/MAX/CLAMP, EQ/LT/LE, bool AND/OR/NOT; no implicit conversion |
| Logical/canonical storage | LOAD_LOCAL, STORE_LOCAL, LOAD_STATE, STORE_STATE, ARRAY_GET/SET; explicit declared element type, index checked; no raw addresses or casts |
| Structured deterministic flow | IF/ELSE/END, fixed bounded REPEAT_N block; CALL direct validated function ID; RETURN, no indirect calls or unstructured jumps, no recursive calls |
| World/game | ENTITY_CREATE, ENTITY_REMOVE, COMPONENT_GET/SET, COLLISION_QUERY through bounded deterministic primitives on typed component tables |
| Input and seeded randomness | INPUT_AXIS, INPUT_BUTTON, INPUT_ACTION, RNG_NEXT; player and action IDs predeclared; state-owned PRNG, no time/random OS call |
| Cabinet intent | Emit typed score/sound/scene/save/announcement intent through predeclared capability IDs; no I/O side effects in an interpreter instruction |

Structured control flow must have a valid stack effect at every instruction and merge; IF consumes BOOL; every reachable function exit matches declared output types. No dynamic jumps, arbitrary reflection, callbacks registered from cartridge instruction data, exceptions or implicit host-language execution. CALL graph is acyclic and call depth bounded; loops have a compile-time count or validated bounded count <= declared iteration cap. The interpreter executes only immutable, verified instructions.

**HAM-SPEC-VM-004**: Canonical types: BOOL (one canonical representation), I32, U32, Q16.16 signed fixed point, ID (typed domain-specific index), bounded fixed-length arrays, and finite typed structured records/component tables; no raw pointers, unbounded strings, floats/NaN, native objects, variable-length heap graphs or unsigned/signed coercion. Arithmetic behavior is explicit: integer and fixed-point addition/multiplication saturate at destination bounds, multiplication and division use widened intermediates and division rounds toward zero; modulo semantics defined consistently with signed truncating division; division by zero faults. Q16.16 has scale 65536; conversion explicit and checked or saturating as specified. IDs cannot change domain through arithmetic. A reference must resolve to a live, matching typed object; stale or unknown references fault before mutation. Counter saturation and identifier exhaustion must be specified; IDs never silently wrap or alias. Large persistent scores may use a separately specified U64 type added compatibly; v0.1 cabinet score ledger need not use cartridge cells.

## 3. Deterministic fixed-step execution and state

**HAM-SPEC-VM-005**: The cabinet initializes the game with an explicit seed, signed exact cartridge identity, game/rules/skill profile, player/session parameters and bounded input action declarations. Cabinet invokes fixed lifecycle entry points, e.g. `init(seed, config)`, `step(input_frame, command_frame)`, `resume(save)` (exact typed signatures normative after review). There is no private loop or timer in the cartridge. The run has a fixed declared tick rate from the supported list; default 60 Hz, no interpolation or frame timing supplied to rules. Input and administrative commands are canonicalized into a deterministic order at tick boundaries. Render frequency, wall clock, device, refresh rate, file enumeration and thread scheduling never affect VM state. A pause consumes no simulation tick; visual changes do not consume RNG or alter state.

**HAM-SPEC-VM-006**: A tick is transactional. Start from the last committed canonical game state (including RNG, tick counter, input frame identity and deterministic scheduled events); stage mutations and typed side-effect intents in bounded scratch. Commit only if all instruction/resource/capability checks and post-state validation pass; otherwise discard the complete candidate state and all intents, preserving the last committed state and recording deterministic fault code, tick, function and instruction offset. Stop or quarantine the run under cabinet policy; never continue a partly updated game. Host effects occur only after commit, with deduplicated, bounded intent IDs; failure to persist a score or save is a separate host fault, not a silently successful save. The host-owned score ledger and save store have their own atomicity and integrity contract. Recovering from a fault requires explicit user/debug policy, not implicit endless retry.

**HAM-SPEC-VM-007**: Canonical state serialization is field-order and endian specified, with no padding, allocation addresses, hash-map iteration, local clock, floating data or renderer cache. PRNG has specified algorithm, seed-zero treatment, integer range mapping, and test vectors. Entities have stable ordered typed IDs; collision and spatial queries return a specified sorted order and bounded count. Every accepted replay records cartridge identity, semantics version, seed, configuration, canonical per-tick input/admin frames, and checkpoints/digests of committed canonical state. Equal validated cartridge+version+seed+frames SHALL produce equal state/score digests on each qualified platform; a cross-platform mismatch blocks qualification.

## 4. Resource and security boundary

**HAM-SPEC-VM-008**: The verifier parses the entire instruction data into a typed immutable validated representation, rejects before activation on structural, type, control-flow, reference, required capability or resource failure, and verifies entry points and function signatures. Verify every instruction including unreachable code (or reject unreachable blocks outright). Compute maximum operand stack, frame/local use, call graph depth, static declarations, declared loop counts and conservative instruction/primitive work bounds. No assumption that compiler output is honest; independently validate arbitrary bytes. Check all arithmetic on lengths/offsets/size products for overflow. Never allocate based solely on an untrusted declared size. The loader must reject sections that are truncated, duplicate, overlapping, unsupported, out of range or inconsistent. Validate source maps and metadata as separate untrusted bounded data.

**HAM-SPEC-VM-009**: Fuel and memory ceilings are cabinet-owned, not cartridge-granted. Manifest requests cannot raise cabinet or distribution-profile hard limits. Candidate v0.1 admission/runtime limits, explicitly provisional to be measured:

| Resource | Baseline proposed hard limit per game session |
|---|---:|
| Instruction data | 256 KiB |
| Functions and call nesting | 128 functions; depth 16 |
| Value stack and locals | 256 values per invocation; aggregate call-frame values 1024 |
| Scalar/array/component state | 1 MiB canonical mutable state |
| Tick candidate state/scratch | 2 MiB beyond committed state; cap actual allocated capacity |
| Entity capacity | 1024 live entities |
| Loop count | <= 1024 per structured loop; static and fuel checks prevent nesting amplification |
| Instruction fuel | 50,000 weighted units per tick; bounded init/migration profiles specified separately |
| Intent queue | 256 intents and 64 KiB total payload per tick |
| Scene geometry/asset command data | profile-dependent size/count budgets enforced by cabinet renderer; no trust of shader/code payloads |

Fuel is charged before every instruction, including branches and calls, and before all cabinet primitives by a worst-case cost formula (e.g., 1 + bounded query candidates + output cost). Composite primitives must expose chargeable bounded work or not exist in v0.1; no unmetered host calls. Validation and asset loading have distinct quotas (compressed/decompressed sizes, dimensions, counts, processing steps, nesting). Allocation must use checked accounting across actual capacity, not logical length alone; no unbounded allocation or GC by cartridge instruction. The scheduler reserves aggregate work across sessions and sets platform profile limits. A wall-time watchdog protects host availability but must not be treated as part of deterministic game semantics; timeout aborts/disables the session with a distinct platform fault, never partial commit. Real-time guarantees and device fitness require measurements; instruction limits alone do not prove them.

**HAM-SPEC-VM-010**: Capabilities deny by default; manifest declarations are requests, not authorization. Authorized intent surface contains only typed bounded game abstractions: input snapshots, deterministic world queries, declared asset/scene IDs, score events, bounded save/replay checkpoints, cabinet-authorized multiplayer frame data, audio/haptic cues and UI announcements. Cabinet owns access to disk, network, score store, platform permissions, renderer GPU, clocks, secrets and identity. No filesystem path/OS handle, shell execution, HTTP, arbitrary URL, DOM access, executable shader, arbitrary SQL, unmanaged native callbacks, dynamic code load, plugin import, external service credential or unrestricted storage is exposed to instruction data. Capability IDs are versioned and resolved at validation/session grant; policy rejection is explicit. Validate type, scope, quotas, identity, asset reference and authorization both at load and at use, fail closed. Use deterministic return values for rules; avoid nondeterministic host I/O responses entering canonical game state. Cabinet-level user network choices do not give cartridge raw network access.

Data-only significantly reduces arbitrary executable-code surface but does not prove harmlessness: interpreter/asset decoder/parser bugs, malicious logic/content, denial of service, deceptive scoring and resource abuse remain. Archive security, type verification, asset sanitization, invariant checks, runtime metering, access mediation, provenance/signature and independent security testing are defense-in-depth. A malware scan or valid signature cannot replace these gates. No platform-specific native-process isolation or certification is claimed.

## 5. Presentation, controls, multiplayer and scoring

**HAM-SPEC-VM-011**: Single canonical simulation schema includes world position/orientation and game attributes; render bridge consumes a validated, bounded immutable scene snapshot (not arbitrary drawing code), typed geometry/mesh/material/texture asset IDs, transforms, camera hints and HUD/status intents. The cabinet renders actual orthographic 2D and perspective 3D views over the same state; depth-enabled gameplay variants may have different rules in the canonical state, but toggling 2D/3D presentation alone cannot change rules, player positions, collision, RNG, scores, time or network frames. For an official game declaration, both render modes must have usable controls and equivalent required information (e.g. depth indicator and navigable cues in 2D if the game uses z); 3D requires world geometry/camera/projection and depth, not merely a tilted 2D canvas. Renderer interpolation, GPU availability, visual effects and animation are presentation-only. A missing qualified 3D path cannot be advertised as supported.

**HAM-SPEC-VM-012**: Cabinet maps keyboard (including cursor/IJKM), physical controllers/trackballs/joysticks and multi-touch virtual controls to declared abstract axes/actions. Touch/landscape/portrait layout respects cabinet UI safe areas; cartridge cannot directly capture OS input or block emergency controls. Skill/rules adjustments and assist/add-lives commands are validated, time-stamped canonical admin inputs. Score classification and high-score lanes are cabinet-owned; nonstandard/mixed or assisted status is sticky per run according to existing approved scoring policy. Cartridge score intents are validated against declared score schema and qualified rules, but an untrusted interpreter cannot prove a malicious author's game is fair. Only qualified game identities may compete in trusted leaderboards; local sandbox/unaudited games separate.

**HAM-SPEC-VM-013**: Each game declares player count, simultaneous/shared/split-view capability and supported session modes. Cabinet builds bounded canonical input frames by player slot, sequence and simulation tick. Local multiplayer (including multiple devices attached to the same cabinet) needs no network. For LAN/online future modes, cabinet host alone owns sockets, peers, authentication/session permissions, input limits and transport. Choose authoritative cabinet simulation with state hashes and replay/checkpoint reconciliation as default; any deterministic lockstep optimization must have verified input ordering, late/missing input policy, resync and cheat policy. Version/content mismatch blocks joining. Duplicated/out-of-order/replayed packets and unauthorized admin commands cannot create extra state changes. Network conditions must never be a source of hidden state timing; missing/late player input becomes explicitly defined actions/pauses recorded in canonical replay. No public remote network exposure implied by implementation. Multiplayer browser/native interoperability is an independent qualification claim.

## 6. Debugging, rebuild, evolution

**HAM-SPEC-VM-014**: The offline SDK exposes compile, inspect/disassemble, verify, test, replay, debug, scan, package, repair and self-export workflows; the DSL grammar/type system, exact opcode/wire format, host capability schema, resource profile, canonical math/serialization and scenario fixtures ship with the runtime. Debug hooks: structured diagnostic code, source span (if valid map), section/function/PC, opcode, tick, canonical snapshot/digest, bounded stack/local summaries, fuel charged/remaining, call depth, memory and intent counters, and transaction commit/abort event. Authorized dev mode supports deterministic step/step-over/breakpoint/watch/read-only state inspection and replay; debug writes/assist/mutations tag run sandbox and never qualify for trusted scores. Debug data must not contain host secrets/private player data by default; trace limits and redaction; failure to log must not silently bypass runtime checks. Debug mode does not bypass verification, capabilities, or hard resource quotas. Verification is possible offline without executing the game.

**HAM-SPEC-VM-015**: Compatibility locks exact interpreter semantic profile, wire version, compiler/verifier versions, cartridge content hash and schema version. Stable semantics for accepted older opcode/version identities; incompatible opcode meaning changes require a new major/semantics version, unknown mandatory elements reject. Explicit optional sections may only be ignored under a normative compatibility rule (cannot hide executable data). Migration is bounded pure typed transformation under a separately verified migration entry point or cabinet-defined declarative migration data; never external script. Create a backup, validate target schema, commit atomically and preserve original save on any failure. Rebuild from sealed source using pinned offline tools and compare canonical instruction artifact bytes; separately compare cross-platform behavior digests. Compatibility and exact package identity are distinct checks.

## 7. Acceptance matrix (planned, not run)

The following is a minimum proposed oracle set. Each test ID references one specification; parent should compose into admission, VM safety, deterministic replay, presentation and multiplayer qualification suites without counting duplicate executed leaves.

| Test ID / spec | Friendly or adversarial fixture | Exact acceptance oracle |
|---|---|---|
| TEST-VM-001 / SPEC-VM-001 | DSL source compiled to known valid artifact; package instead supplies JS/WASM/native payload as game logic | Valid canonical artifact verified; prohibited executable payload rejected before activation; no executable loading attempt |
| TEST-VM-002 / SPEC-VM-002 | Valid golden bytes; truncated/overlapping sections, oversized size products, byte-swapped, trailing junk, duplicate/unknown opcode | Valid golden decodes exactly; malformed fixtures give stable diagnostics, no activation, no out-of-bounds allocation/I/O |
| TEST-VM-003 / SPEC-VM-003 | Structured functions and branch joins; invalid jump/call, stack underflow, typed branch mismatch, recursion, loop abuse, unreachable malformed opcode | Valid type/control graph accepted; all hostile graphs fail verification or exact deterministic fuel gate; no execution of unreachable malformed code |
| TEST-VM-004 / SPEC-VM-004 | Golden arithmetic extremes, fixed-point negative division, zero divisor, bad BOOL/type, stale entity ID, bad index | Cross-target exact values; invalid operand/type/index/ref faults with no committed mutation |
| TEST-VM-005 / SPEC-VM-005 | Same seed and input/admin sequence across repeated ticks and varying render rates, pauses, input ordering | Same canonical states; pause freezes tick and RNG; render-only events cannot alter game state |
| TEST-VM-006 / SPEC-VM-006 | Program stages score+save then faults on final instruction or fuel exhaustion; restart | Prior state/digest, RNG and score ledger unchanged, no save/audio/etc intent committed, stable fault diagnostic; no automatic retry |
| TEST-VM-007 / SPEC-VM-007 | Replay same sealed cartridge on reference native Linux and browser cabinet; eventually Windows/macOS/iOS/Android | Exact per-checkpoint state/score digest agreement; mismatch blocks that target (unexecuted targets unqualified) |
| TEST-VM-008 / SPEC-VM-008 | Fuzz malformed bytes, count bombs, invalid host IDs, invalid source ranges; verifier and decoder coverage | No panic/crash/hang or trusted activation; bounded parse; documented specific rejection class, reproducible minimized corpus |
| TEST-VM-009 / SPEC-VM-009 | Nested loops, max entity/memory, intent/geometry overflow, composite query, concurrent sessions | Exact boundary accepted under profile; limit+1 or insufficient fuel rejected/aborted before effect; budget counters and aggregate ceiling measured |
| TEST-VM-010 / SPEC-VM-010 | Valid permitted scene intent, malformed/ungranted asset/storage/capability requests, attempted arbitrary URL/shell/import | Only authorized typed operation commits; no filesystem/network/OS execution attributable to cartridge; policy denial diagnostic |
| TEST-VM-011 / SPEC-VM-011 | Toggle 2D/3D repeatedly during navigation/paused/damage; test real depth geometry and equivalent cues | Rendering changes live; canonical state/score/replay digest unchanged; visual evidence and mobile usability qualification separate |
| TEST-VM-012 / SPEC-VM-012 | Controller/trackball/IJKM/touch mapping; runtime difficulty/rules and add-lives then revert | Canonical equivalent actions; score class sticky; abuse/reversion does not move assisted run to trusted standard lane |
| TEST-VM-013 / SPEC-VM-013 | Two local players; LAN peers with exact vs wrong artifact identities; duplicated/reordered/unauthorized commands, late/disconnected input | Local offline session works; invalid peers/actions denied; canonical frames ordered/deduped; documented deterministic missing-input behavior |
| TEST-VM-014 / SPEC-VM-014 | Breakpoint/step/trace a reproducible fault, malformed source map, debugger write, trace flood | Correct tick/function/offset and stable diagnostics; map rejected/safely ignored per policy; dev mutation class sandbox; bounded redacted trace; no guard bypass |
| TEST-VM-015 / SPEC-VM-015 | Offline compile/rebuild canonical bytes; unknown semantic major, required field, altered hash; interrupted migration | Exact bytes for sealed toolchain; unsupported/tampered blocked; interrupted migration preserves original; only qualified semantic version allowed |

**Targeted mutation proof plan:** deliberately disable invalid-opcode rejection, stack/type merge check, fuel charge, entity index check, transaction rollback, capability denial, and canonical sort. Each mutation should fail the corresponding named test through a meaningful oracle rather than compilation failure. Record surviving mutations and qualification blockers. Fuzzing, limit testing and independent Gate B rebuild must run against exact candidate bytes. Until then all rows remain **not run**.

## 8. Decisions and implementation sequence

1. Adopt typed structured VM and canonical field-level semantics; settle grammar, exact wire table, instruction cost formulas, limits and fault policy with product authority. Freeze version/trace IDs and golden vectors.
2. Implement offline compiler+verifier in trusted tooling (stable Rust via project mise); independent verifier must accept/reject fixtures before interpreter runs. Build a reference interpreter separately from optimizers.
3. Implement one original game in DSL, migrate existing original Asteroid Belt behavior by explicitly mapping rules and preserving provenance—not by admitting its current standalone WASM as a cartridge. Compare replays and observable behavior to the approved versioned oracle; any intended rule changes documented.
4. Integrate validated scene and cabinet capability broker; test live visual toggle and input mapping. Qualify hostile tests, resource profiling, determinism, archive scan and offline rebuild before adding game library, network, mobile packaging.
5. Keep the current HAM-003 browser preview as an independently scoped known cabinet prototype; this proposal does not modify it or claim cartridge VM implementation. Production cabinet may be Rust native or Rust compiled to WASM; no change to cartridge exclusion rule.

**Open design gates:** exact DSL grammar and type system; definitive opcode/wire format and error code table; deterministic PRNG and collision/query reference semantics; resource cap and fuel costs measured on qualified low-end targets; compatibility/persistence rules; multiplayer transport and late-input policy; complete renderer scene/geometry proof; authority-approved score lanes. These are not optional hidden implementation choices.

## 9. High-level collision and 2D/3D audio supplement

Trace addition: DRIV-VM-03 and MOTI-VM-03 also lead to ARCH-VM-03, **FEAT-VM-05** shared high-level collision primitives and **FEAT-VM-06** cabinet-managed spatial audio. These abstractions extend the typed instruction boundary, not the catalogue of executable cartridge extensions.

**HAM-SPEC-VM-016 — Portable high-level collision service (FEAT-VM-05).** The cabinet exposes typed collision/body declarations and metered deterministic primitive calls. Cartridges define colliders as bounded typed components (initial proposed supported shapes: sphere/circle, AABB, trigger zone; further shapes versioned). Body IDs and collider IDs are stable, layers/masks explicit, fixed-point position/velocity/extents validated, and contact events distinguish begin/stay/end from direct overlap-query results. DSL uses high-level declarations and event consumption—for example, `on contact begin(player, energy) -> collect`—rather than supplying native physics callbacks, arbitrary code, or a replacement engine.

- Normative operation families: create/update/remove declared collider, query overlap/sweep/ray (each shape and coordinate interval validated), fetch bounded contacts, request explicit response intent such as stop, reflect/bounce, slide, trigger-only or cartridge-defined typed velocity/damage/collect intent.
- A fixed simulation tick has documented phases: consume input/admin frames; update canonical movement; run bounded collision broad/narrow phase using deterministic math; produce a sorted, deduplicated contact list; process game-defined contact rules and explicit response primitives; validate and commit. Exact phase rules, tie-breaks, shape equations, continuous sweep/tunnelling guarantees, overlap-at-start and touching-boundary semantics require normative fixtures. No unordered hash iteration, floating-point solver, renderer raycast, frame-rate timing or thread race determines game outcomes.
- Contact list is canonical, ordered by (lowest entity ID, highest entity ID, collider IDs, event type). One contact pair cannot emit duplicate begin events in a step. A deterministic pair/query budget charges candidates and narrow-phase operations before work; over-limit is an explicit resource fault/transaction rollback, **not** silent truncation or uncapped N² iteration. The v0.1 candidate supports at most 1024 live colliders, 4096 candidate checks and 512 contact events per session per tick, subject to measurement and static admission. Late collision responses do not recursively dispatch unmetered callbacks or create a hidden physics substep.
- Trigger contacts report but need not displace bodies; solid responses use specified fixed-point math and ordered merge/constraint policy. Layers/masks prevent unwanted contacts. The cartridge declares what contact means to its own game (e.g. collection, damage, trigger); the service returns data, the verified game instruction stream applies canonical typed effects. Collision primitive and response invalid IDs/types/layers/extents/operations fault before mutation.
- A 2D/3D **visual** switch does not alter the collision space or active collision profile; spatial rule variants may change shape/depth semantics only through explicit recorded game commands. Units and predicates are identical across cabinet implementations. Camera and renderer occlusion never decide collision.

**HAM-SPEC-VM-017 — Portable 2D/3D sound service (FEAT-VM-06).** The cartridge declares bounded data assets and logical sound cues; cabinet owns decode, mixer, speaker/output policy, synthesis, spatialization and resource budgets. Manifest references use internal canonical asset IDs and exact content hashes, media type/codec profile, duration/size/rate/channel metadata and license/provenance. No remote media URLs, executable DSP/shaders, dynamic library, script synthesis, custom decoder, external MIDI device messages or raw audio buffer pointers. Asset types under consideration: allowlisted WAV/PCM profiles, MP3, bounded Standard MIDI Files interpreted by cabinet-owned approved synth/instrument data, and declarative tones/envelopes. Container/codec identification must come from bounded parsing as well as manifest, not extension alone. Reject corrupt, inconsistent, unbounded, unsupported or policy-prohibited data; decode in a qualified bounded cabinet path. MIDI parser bounds tracks/events/timing/tempo/duration, accepts only the documented event subset, never forwards external SysEx or OS device commands; declarative tones constrain pitch, amplitude, envelope, length and simultaneous voices. Publish and qualify exact per-platform decoders/formats before advertising support. Cartridge authors must own or be authorized to distribute supplied audio assets; official release uses original or otherwise authorized sound/music, not existing protected game audio.

- Scene schema provides typed sound emitters (asset/cue ID, bound entity or fixed world position, gain, priority, loop request and approved spatial mode) and a cabinet-controlled listener at the camera/player according to qualified game policy. 2D provides appropriate nonspatial/UI cue or stereo pan from planar world coordinates; 3D uses listener-relative depth/distance/orientation/panning over the same committed entity state. Spatial behavior is presentation only and can be independently muted; gameplay cannot require a proprietary spatial codec. Important information has a visible/accessibility cue as applicable. No device/driver/mixer state enters rules or scores.
- DSL emits bounded typed intents e.g. `sound.play(cue, emitter)`, `sound.stop(emitter)`, `sound.set_gain(emitter,gain)` in the transaction; cabinet validates permission, identity, ranges and limits at commit. Failed/rolled-back ticks do not enqueue audio. Cabinet can deduplicate same intent and apply deterministic prioritization for logical events, with output resource adaptation presentation-only; audio fault or user mute never changes deterministic game state, score or simulation time. User owns master volume, mute and audio permission.
- Provisional audio profile budgets: <= 64 emitter declarations, <= 32 simultaneous voices, <= 32 new playback intents per tick, <= 10 minutes logical duration per finite asset, <= 16 MiB decoded cache per session and independently measured decode CPU/streaming quotas. Longer approved music may stream only through separately admitted bounded buffers and I/O; unbounded loops, decompression/voice bombs and oversized samples cannot bypass budgets. Audio presentation may drop/replace a voice under explicit cabinet priority/mute policy; simulation must not branch on whether sound was audible. Actual caps and decoder availability remain open measurements.

| Additional test / spec | Fixture | Exact acceptance oracle (planned) |
|---|---|---|
| TEST-VM-016 / SPEC-VM-016 | Golden touching/separated/overlap/sweep/trigger pairs, 2D vs 3D visual toggle, invalid extent/layer/ID, contact burst and candidate cap+1 | Exact fixed-point contact/query/response vectors on qualified targets; same contact ordering and state digest across render mode; no duplicate begin; malformed requests denied; excess budget rolls back tick without partial response or unbounded work |
| TEST-VM-017 / SPEC-VM-017 | Original test tones and synthetic authorized WAV/MP3/MIDI fixtures; stereo/spatial emitters; mute, invalid asset ID, malformed/oversize/tempo-event bomb, external MIDI SysEx, attempted executable DSP, 1000-voice flood, fault after queued sound | Valid permitted logical cue trace and verified planar/spatial presentation in supported targets; deterministic canonical gameplay digest unchanged by rendering/mute/decoder availability; invalid assets or requests denied; bounded resources; no external execution/device command; failed tick emits no sound |

Mutation additions: disable collision layer filtering or candidate charging; remove sound rollback, emitter authorization or voice quota. Named rejection/atomicity/budget tests must detect each mutation. Neither collision nor audio is implemented by this addendum.


---

# Specialist C — engineering tools and qualification

# HAM-004-C — cartridge engineering, diagnostic, security and verification addendum

Copyright © 2026 Frederick Bloom. AGPL-3.0-only. **Proposed design and acceptance vectors only; no implementation or test execution is claimed.** Preserve the sealed HAM-003 prototype and prior immutable specification snapshots as historical evidence; they are not evidence for this new cartridge architecture.

## Trace reconciliation and ownership

| Strategy → Driver → Motivator | Architecture → Feature | New specification family |
|---|---|---|
| HAM-STRAT-01/05 → HAM-DRIV-01/05 → HAM-MOTI-01/05 | HAM-ARCH-01/06/07 → HAM-FEAT-01/06/07 | HAM-SPEC-DSL-001…005 |
| HAM-STRAT-03/06 → HAM-DRIV-06/09 → HAM-MOTI-06/09 | HAM-ARCH-08/09 → HAM-FEAT-08/09 | HAM-SPEC-DSL-006…010 |
| HAM-STRAT-05/06 → HAM-DRIV-05/09/10 → HAM-MOTI-05/09/10 | HAM-ARCH-06/07/11 → HAM-FEAT-06/07/11 | HAM-SPEC-DSL-011…017 |
| HAM-STRAT-03/04 → HAM-DRIV-06/07/08 → HAM-MOTI-06/07/08 | HAM-ARCH-08/09/10 → HAM-FEAT-08/09/10 | HAM-SPEC-DSL-018…022 |

IDs are proposed subordinate refinements for root integration (not a unilateral replacement of existing HAM-SPEC/TEST IDs). Reconcile previous ABI/SDK specifications wherever they described cartridge-supplied native code, WASM, JS or dynamic linking. Cabinet runtime itself may be Rust native or cabinet-compiled WASM. **Installed games only carry declarative assets, source and interpreted game-domain bytecode.** No player-uploaded executable, browser script, compiler plugin or arbitrary host-call escape hatch. Official cartridges use AGPL-3.0-only; third-party cartridges must document an accepted open-source license and source/asset provenance; do not infer legality from an extension or a signature.

## Source-to-play boundary

```mermaid
flowchart LR
    S[Original DSL source + assets] --> C[Trusted compiler]
    C --> N[Canonical IR + bytecode + source map]
    N --> P[Deterministic cartridge pack]
    P --> Q[Untrusted quarantine]
    Q --> V{Archive and bytecode validation}
    V -->|Reject| R[Diagnostic + original retained]
    V -->|Pass| I[Immutable installed data]
    I --> B[Cabinet-owned bounded interpreter]
    B --> G[Canonical simulation]
    B --> T[Trace / replay / debugger]
    G --> D[2D and 3D renderer adapters]
    N --> X[Disassemble / decompile canonical DSL]
    X --> C
    R --> F[Repair preview / new package only]
    F --> Q
```

Treat bytecode as data, but not inherently harmless: parser, rule VM, recursion, resource exhaustion, asset decoders and content provenance remain attack surfaces. Archive ingestion, source compilation, bytecode verification and runtime execution are separate gates. A validated installed artifact is an immutable content-addressed snapshot; runtime uses those exact verified bytes, not an untrusted path reopened later. Cabinet capabilities are explicit and finite; no filesystem, shell, network, dynamic imports, arbitrary reflection, clocks, pointers or direct host API calls from cartridge instructions. Game controls publish typed events to a bounded simulation; renderer/resources and any multiplayer transport remain cabinet-owned.

## Engineering and verification contract

Every row below has test identity **HAM-TEST-DSL-NNN-A** (matching the three-digit specification number); add named B/C/etc vectors where independent failure modes occur. Inputs are reproducible fixtures, not assertions that tests passed. Threshold numbers below are proposed defaults where explicitly labeled and must be sealed in versioned policy before qualification.

| SPEC | SHALL / contract | Test input and expected result |
|---|---|---|
| HAM-SPEC-DSL-001 | Accept a versioned, typed, game-domain DSL with deterministic canonical semantics. Static validation checks parse/type errors, integer bounds, declared capabilities, resource references and state schemas; source diagnostics include stable code, severity, file, source span, related spans, and hint (no untrusted terminal control sequences). | Compile a small original maze and a malformed/type-mismatched variant. First yields valid typed IR; second deterministically reports source span and emits no executable artifact. |
| HAM-SPEC-DSL-002 | Lower checked source to canonical bytecode with package format, instruction-set version, declared engine compatibility, resource ceilings, table bounds, canonical ordering and content IDs. Reject unknown instructions/versions, truncation, invalid operands/branches, duplicate definitions and undeclared resources. No permissive fallback to native/WASM/JS. | Deterministic known source→golden bytes; one-byte corrupt/truncated/unknown opcode, out-of-bound branch or asset ref rejected before any simulation tick. |
| HAM-SPEC-DSL-003 | Bound semantics: finite instruction set, typed values, bounded collections/entities, checked numeric arithmetic, defined overflow/division behavior, finite loops only or a statically bounded loop construct, no unbounded recursion. Verify program structure plus runtime budgets per tick, entity/resource allocation, events, state, scene/audio/render submissions and total session resource policy. | Compare exact budget-bound/one-over cases, loop/cyclic construct, memory/event flood and invalid arithmetic. Static denial or typed bounded runtime fault ends only the affected cartridge/session; cabinet and other game data remain intact. |
| HAM-SPEC-DSL-004 | Interpret using cabinet-owned capabilities and a versioned fixed-tick semantics. Input/seed/RNG and arithmetic semantics are specified; deterministic simulation state excludes clocks, rendering/animation timing and incidental hash-map iteration. Verify before play on native and cabinet-WASM hosts. | Same cartridge, seed, action stream, rules transitions and checkpoint schema; native/web logical checkpoint hashes agree; incompatible versions reject before tick. Rendering changes cannot change logical checkpoint. |
| HAM-SPEC-DSL-005 | Validate bounded instruction operands, stack/data flow or equivalent register typing, branch targets, initialized reads, all entry/exit points and limits independently of compiler (verifier cannot just trust a compiler success marker). Runtime still fails closed on fault. | Feed structurally well-formed but ill-typed bytecode with correct digests; independent verifier rejects, even if manifest claims previously compiled. |
| HAM-SPEC-DSL-006 | Compiler emits versioned source map binding original source digest, canonical bytecode digest, language/instruction schema versions, per-instruction IDs, source spans/related templates and diagnostics. Source paths are package-relative and normalized. | Map a statement lowered to multiple instructions and generated instructions with no direct span. Breakpoint resolves repeatably; tampered map/source-bytecode mismatch is diagnostic; no unsafe path access. |
| HAM-SPEC-DSL-007 | Disassembler is lossless over accepted canonical bytecode: deterministic assembly listing includes labels, operands, types, tables and resource IDs. Reassembly of canonical listing yields identical bytecode bytes; malformed input yields bounded diagnostics rather than speculative decoding. | Golden corpus of valid instructions/control flow/constants; disassemble→assemble sha256 equality; truncated opcode rejects safely. |
| HAM-SPEC-DSL-008 | Decompiler emits canonical equivalent DSL for all accepted canonical compiler-produced programs; compiler matrix shall establish compile(decompile(bytecode)) byte identity for canonical subset. If format permits noncanonical or hand-authored assembly not expressible in DSL, only lossless assembly is promised or reject it under canonical packaging policy. Never claim reverse engineering restores comments, formatting or names stripped by lowering. | Golden corpus: compile→decompile→compile identical canonical bytecode digest and simulation replay; preserve untouched original UTF-8 source+metadata as separate archive member and verify its exact digest. Counterexample blocks canonical roundtrip claim. |
| HAM-SPEC-DSL-009 | Provide local debugger with pause/resume, tick step and instruction step **within a sandboxed debug run**, deterministic replay, typed watch of state/symbols/entities, source/IR/bytecode breakpoint, stack/trace views and bounded trace buffer. Snapshot reads cannot mutate live competitive session; debug modifications explicit and mark run debug/unrestricted; no arbitrary expression language with host effects. | Run known replay, break at source instruction, inspect/step, resume to expected hash. Invalid span, exhausted trace and unsupported variable produce bounded diagnostics. Attempt debugger write to normal session refused; allowed debug write permanently disqualifies competitive classification. |
| HAM-SPEC-DSL-010 | Offline toolchain includes DSL grammar/schema, bytecode layout/opcodes/semantics, verifier policy, examples, asset specifications, manifests, version migration, debugger, compiler, disassembler/assembler, decompiler and test fixtures. Full cabinet self-export includes actual source, lockfiles, toolchain provenance, manuals, build scripts, raw qualification evidence, third-party notices and archive digests. Rebuild produces equivalent qualified artifacts on supported targets; claim byte identity only where independently demonstrated. | Extract export on clean supported offline target with provisioned toolchain and dependency cache; verify manifest digests, reconstruct sample game and cabinet, run real acceptance suite. Missing required compiler/cache/input blocks offline rebuild (not a pass). |
| HAM-SPEC-DSL-011 | Quarantine .tar.gz as bytes; never delegate extraction to an unconstrained shell tar or follow package paths. Enforce canonical relative portable path naming, no absolute/drive/root/backslash traversal, dot/dot-dot segments, Unicode/case-fold collisions, duplicate normalized paths, NUL, symlinks/hardlinks, device/fifo entries or dangerous metadata. Strict regular-file/directory-only archive grammar; reject unsupported global/extended metadata or resolve it through the same rules. | Archive corpus containing each hostile name/type, duplicate manifest, colliding case, inconsistent header and nested path. Observe refusal before install and no writes outside trusted staging. |
| HAM-SPEC-DSL-012 | Parse/decompress using streaming bounded counters; limits on compressed and uncompressed size, file count, individual member, path depth/length, asset dimensions/decoded bytes, compression expansion, parser nesting and processing time; reject trailing/concatenated gzip data unless explicitly supported under same cumulative limits; no implicit nested archive extraction. Proposed initial limits: 64 MiB compressed, 256 MiB uncompressed, 2,048 entries, 32 MiB/member, 16-level name depth, 1,024 bytes/path, 200:1 expansion plus absolute ceiling. Tune by measured target capacity; hard ceilings cannot be raised by cartridge metadata. | Size/ratio/entry/depth at threshold and one over; malformed/truncated gzip; corrupt checksums; huge decoded image or mesh; assert bounded process resource consumption and explicit quota event. |
| HAM-SPEC-DSL-013 | Validate authoritative manifest schema/version, unique cartridge ID, supported DSL/opcode/capability version, required files, content hashes, declared source and SPDX/open-source license provenance. Verify signatures over canonical manifest where policy requires with offline trust/pinned keys and revoked key snapshot; digest is integrity only, signature authenticates signer under trusted key, neither proves safety. | Good signed policy fixture passes; modified payload, wrong signer, unavailable mandatory revocation state, missing source/license or incompatible runtime rejects/quarantines according to explicit policy. |
| HAM-SPEC-DSL-014 | Scan data using layered file-format allowlists, forbidden executable formats/active content rejection independent of extension, bytecode verifier, canonical source rebuild/match where required, asset decoder constraints, policy and optional pinned malware/signature scanner definitions. Report exact scanner versions/rules/digest, timestamp/freshness, absent or inconclusive coverage. No "malware-free" guarantee or implicit network. | Test suspicious executable mislabeled image, script-bearing SVG, malformed model, embedded executable-like payload and offline stale definitions. Mandatory unavailable/inconclusive scan remains quarantined; report each layer and finding. For any approved active-format exclusion, forbid it rather than relying on browser sandbox. |
| HAM-SPEC-DSL-015 | Import transaction commits staged verified data atomically after validation, fsync/durable commit appropriate to platform, no overwrite of installed content by same ID with different hash absent explicit upgrade approval; rollback and no partial executable state after interruption. Browser uses cabinet-owned storage transaction. | Interrupt at staging, verification and commit; disk-full/storage-quota; concurrent same-package import; observe old version intact or complete new immutable version only. |
| HAM-SPEC-DSL-016 | `fsck` performs read-only archive/manifest/asset/bytecode/hash consistency check, emits structured severity, precise path/offset, classification: valid, repairable, non-repairable, unknown (missing mandatory validator). It distinguishes valid-but-incompatible, corrupted, forbidden-content and untrusted-signer. | Corrupt one byte, missing asset, bad index, dirty derived map, unsupported version, missing signature key. Report exact reason; original digests unchanged; no automatic install or quarantine escape. |
| HAM-SPEC-DSL-017 | Repair is explicit and non-destructive: dry-run plan; preserve exact original; write new package to distinct authorized destination only after validation. Regenerate deterministic derived artifacts from verified source; do not invent missing original assets/source or reconstruct lost signed meaning. Any changed signed manifest invalidates old signature and calls for authorized new signing; label recovered unsigned/unverified data quarantined until policy passes. Revalidate new archive; preserve before/after hashes/repair log. | Repair damaged derived source map or index from intact verified input; validate and replay new package. Missing original source/payload or forbidden code cannot be fixed by updating its digest; reject unsafe/irrecoverable case; no output overwrite; interruption preserves original. |
| HAM-SPEC-DSL-018 | Canonical packaging controls ordering, normalized modes/paths, timestamps (e.g. explicit SOURCE_DATE_EPOCH), gzip metadata/compression, byte encoding and deterministic compilation. Do not silently rewrite original DSL source bytes; normalize only the canonical derivative. Archive byte identity is defined for the pinned format/toolchain/configuration only. | Build twice with distinct working dirs/locale/timezone/environment and same source/toolchain; compare exact bytecode and tar.gz hashes. Cross-target semantic equivalence via checkpoint hashes separate from target binary parity. |
| HAM-SPEC-DSL-019 | All CLI families and public subcommands implement detailed offline POSIX-style help/man(1), version, deterministic machine output, no network for help, explicit diagnostics and exit statuses. Generate doc and parser from canonical schema; test option/help/license/version parity. | Enumerate command paths incl. invalid args, aliases, `--`, dash-leading operands, output collision and dry-run; docs present in cabinet export; no mutation by help/inspect/fsck. |
| HAM-SPEC-DSL-020 | Verification includes unit, generative/property, golden corpus, differential compiler/interpreter, parser/decoder fuzz, resource/isolation, archive/integrity/repair, CLI, browser/viewport/input/offline, native/multiplayer/replay where declared, and independent hostile and friendly composition tests. Require exact target evidence for target claims. | Run all mandatory accepted vectors on exact candidate. Record expected vs actual, skips/blocks, raw reports, tool identities; no test counts transferred from HAM-003. |
| HAM-SPEC-DSL-021 | Coverage and mutation gates measure test quality separately from feature coverage: trace all mandatory vectors, instrument branch/line/function coverage per component, review excluded generated/defensive code, isolated mutants with explicit targeted assertions (including negative security oracles). | Remove branch validation, disable budget check, suppress digest mismatch, change canonical ordering, bypass repair original-preserving check, alter debugger eligibility, break runtime tick. Relevant test fails for intended reason. Surviving/non-executed/equivalent/harness-error mutants tracked distinctly with review; harness failure not a kill. |
| HAM-SPEC-DSL-022 | Root evidence registry binds every attempt to exact sealed spec/index/candidate/fixture/toolchain/env/runner identity, argv, UTC, actual observed raw stdout/stderr/status/native reports/checksums; distinguish PASS/FAIL/BLOCKED/NOT_EXECUTED. Preserve all retries/failures, review supersession; independent test and security review before promotion. | Tamper report, mismatched fixture hash, skip mandatory case, fabricate positive from failed command, change candidate after test; verifier rejects evidence or blocks release. Registry structural validity does not prove oracle correctness or execution; compare independent raw results. |

## CLI contract (planned command examples)

Use existing command families; these commands are proposed, **not claimed available now**. Stable Rust implementation. Pin mise-managed RTK, stable Rust and approved dependencies; use dated nightly Cargo `-Zscript` for small trusted automation where useful, never cartridge-supplied scripts. Document unavoidable bootstrap/runtime-test exceptions. Playwright remains actual JS/TS browser tooling; neither browser tests nor gzip inspection requires fetching untrusted cartridge code from the network.

```sh
ham-sdk init --template maze --output ./my-game
ham-sdk build --source ./my-game --output ./build/game.hbc --source-map ./build/game.hmap --locked --offline
ham-sdk disassemble --input ./build/game.hbc --output ./build/game.hasm
ham-sdk assemble --input ./build/game.hasm --output ./build/game-roundtrip.hbc
ham-sdk decompile --input ./build/game.hbc --output ./build/canonical.ham
ham-sdk debug --input ./build/game.hbc --source-map ./build/game.hmap --seed 42 --replay ./fixtures/replay.json
ham-sdk test --source ./my-game --suite all --offline --format json --output ./results.json
ham-cartridge package --source ./my-game --output ./maze.ham.tar.gz --source-date-epoch 0
ham-cartridge scan --offline --format json -- ./maze.ham.tar.gz
ham-cartridge verify --offline -- ./maze.ham.tar.gz
ham-cartridge fsck --format json -- ./maze.ham.tar.gz
ham-cartridge repair --dry-run --output ./maze-recovered.ham.tar.gz -- ./maze.ham.tar.gz
ham-cartridge repair --output ./maze-recovered.ham.tar.gz -- ./maze.ham.tar.gz
ham-cartridge import --offline -- ./maze-recovered.ham.tar.gz
ham-test run --suite cartridge-qualification --format json --output ./qualification.json
ham-export create --include source,toolchain,manuals,specification,cartridges,evidence --output ./ham-offline-rebuild.tar.gz
```

Each command/subcommand manual: NAME, SYNOPSIS, DESCRIPTION, OPTIONS, OPERANDS, EXIT STATUS, ENVIRONMENT, FILES, EXAMPLES, SECURITY, SEE ALSO; include return formats, versions, bounds/units, effects, no-write promises and incompatibility statuses. Honor `-h/--help`, `--version`, `--`, long options explicit; no inferred abbreviated flags. Stdout JSON when requested; diagnostics stderr; exit 0 completed advertised operation, 1 operational/policy denial/inconclusive, 2 bad invocation, any other documented code machine-testable. `fsck` nonzero for non-valid result. Repair dry run returns 0 only if valid repair plan generated (not repaired or installed); explicit rejection/refusal remains 1. No implicit overwrite or destructive action. Versioned man(1), equivalent Markdown/HTML and generated offline cabinet docs.

## Quality gate and execution order (SDLC)

1. Owner approves DSL semantics and archive format revisions; freeze interface schema/grammar, VM verifier policy and test IDs with immutable digests; root reconciles prior spec conflicts.
2. Split tightly scoped assignments: A grammar/compiler/source-map; B bytecode verifier/interpreter invariants; C package archive/scan/fsck/repair; D independent tooling and test harness. Root integrates contracts and preserves read-only Praxis/agent-collaboration materials, own scope and no unauthorized Git publication. Each agent operates under mise manifest and records actual tool versions, issue/evidence and time; no separate sandbox claim without verification.
3. For each microincrement: test-first known valid input and concrete expected failure; record authentic red (assertion failure, not missing dependency), implement minimal behavior, green then refactor and regression. Add independent negative/hostile boundary tests and trace reverse links. Do not allow healthy-only component tests to qualify composition.
4. First vertical slice: one original game compiled into data-only cartridge with all asset/source provenance, canonical bytecode, same 2D/3D render state, verified import and offline play. Then full build/debug/disassemble/decompile/fsck/repair plus independent golden corpus replay on real native/browser, before widening catalog/mobile/multiplayer.
5. Candidate release: require every mandatory vector PASS for exact target; FAIL/BLOCKED/NOT_EXECUTED prevents claimed release scope or is explicitly removed only by owner-approved scope revision. Proposed quality targets (owner to approve): 100% mandatory requirement/vector coverage; 100% tested specified decoder/VM denial boundaries; ≥90% line and ≥85% branch for critical parser/verifier/interpreter/repair code with reviewed exclusions; ≥90% meaningful mutation kills, zero surviving non-equivalent high-risk policy mutants. Measure actual instrumentation; coverage never certifies vulnerability absence. Retain corpus seeds, failures, sanitizer/fuzz budgets, minimized reproducers, test logs and separate mutation reports. Benchmarks include elapsed and peak memory under hostile fixture limits on qualified target, plus budget handling behavior.
6. Reproducibility: reconstruct from exported source and pinned compiler/dependency/toolchain cache in clean supported environment; candidate exact hashes, audit actual runtime artifact and repeat qualification. Hermetic reproducibility applies only to recorded build target, toolchain, dependency cache, compression implementation and configuration; signing timestamps or store notarization and platform packaging can differ. If dependency provisioning still needs internet, distinguish preprovisioned offline play from offline rebuild.
7. Root reviews independent test/evidence/security and explicitly approves candidate promotion; publish only authorized artifacts; include engineering lessons with context: what worked (actual observed), poor friction or infra (distinct from feature failures), severe breakage and mitigation (only if observed), and promising proposals (not measured facts).

**Acceptance statement:** specification complete enough for decomposition; all new HAM-004 test vectors are NOT_EXECUTED. Existing HAM-003 preview uses historical cabinet-owned compiled Rust/WASM simulation and must not be represented as this new data-cartridge compiler/verifier/interpreter, security scanner, repair tool or qualified portable SDK before implementation and independent tests.

## Manifest, resource and audiovisual validation (supplement)

Additional trace: HAM-STRAT-01/05/06 → HAM-DRIV-01/05/09 → HAM-MOTI-01/05/09 → HAM-ARCH-02/03/06/07/08/12 and HAM-FEAT-02/03/06/07/08/12 → HAM-SPEC-DSL-023…026. JSON below is an **illustrative structural shape**, not an installable fixture: angle-bracketed digest/size placeholders, asset files, tests, signatures and legal provenance must be replaced by actual verified values. A normative JSON Schema plus cross-reference/semantic validators and canonical JSON serialization profile are compiler/version-controlled, with strict field types, finite array sizes and explicit extension namespace; reject duplicate JSON keys and unknown required features. Digest entries cover each package member except manifest/signature envelope, which has separately defined canonical identity. Cabinet scanner hashes actual bytes; never trusts metadata assertions.

```json
{
  "format": "ham-cartridge/1",
  "id": "org.example.original-maze",
  "version": "0.1.0",
  "title": "Original Maze",
  "genres": ["maze", "adventure"],
  "description": "An original maze game",
  "license": "AGPL-3.0-only",
  "copyright": "Copyright (c) 2026 Frederick Bloom",
  "engine": { "dsl": "1", "bytecode": "1", "requiredCapabilities": ["simulation.grid", "render.2d", "render.3d", "audio.events"] },
  "entry": { "source": "source.main", "bytecode": "logic.main", "sourceMap": "debug.main" },
  "views": {
    "default": "2d",
    "2d": { "scene": "scene.planar", "resources": ["sprite.player"] },
    "3d": { "scene": "scene.spatial", "resources": ["mesh.player"] }
  },
  "collision": {
    "definition": "collision.world",
    "space": "canonical-3d",
    "layers": ["player", "walls", "collectibles"],
    "interactions": [
      {"a": "player", "b": "walls", "response": "solid"},
      {"a": "player", "b": "collectibles", "response": "trigger"}
    ]
  },
  "audio": {
    "events": {"collect": "sound.collect", "alert": "sound.alert"},
    "music": ["music.background"],
    "maximumConcurrentVoices": 8
  },
  "files": [
    {"id":"source.main","path":"src/main.ham","kind":"dsl","bytes":"<actual byte count as integer>","sha256":"<actual 64 hex digits>","license":"AGPL-3.0-only","provenance":"original source"}
  ],
  "limits": {"maxEntities": 128, "maxEventsPerTick": 64, "maxVoices": 8}
}
```

Every referenced resource, including scene, collision data, sound and music, and individual license/notice, must have a unique corresponding files entry with exact canonical path, finite integer size (not the illustrative placeholder string), kind/codec identity, digest, declared license and trustworthy provenance; reject unresolved, duplicate, incompatible-kind and undeclared references. Split original source, bytecode/IR and source maps, 2D sprite/atlas, 3D mesh/material/texture, collision schema, audio, documentation and test assets into contract-defined logical classes. Directory names are organizational; IDs, not relative filesystem strings, resolve resource references against a verified immutable table. No absolute paths, URLs, network lookups, runtime file access, external mesh/material/texture links or script-bearing assets. Load known decoders through cabinet host; type signatures, structural parse and decoded-resource limits must corroborate declared format.

| SPEC | SHALL and concrete test (matching HAM-TEST-DSL-023…026-A) |
|---|---|
| HAM-SPEC-DSL-023 | Manifest is an exact versioned inventory, catalog metadata, entrypoint, capabilities, gameplay profile and rendering/view contracts, controller/multiplayer declarations, collision and sound mappings, source/licenses and immutable files, checksums and caps. All IDs unique; paths/type metadata and digests match real archive members; manifest cannot increase cabinet hard limits. Test a complete original fixture and duplicate key/ID/path, unknown field/version, unresolved/recursive or wrong-kind ref, missing asset/license, undeclared member, hash/size mismatch, malformed scene and URL/external ref. Valid inventory resolves; each invalid fixture fails before install. |
| HAM-SPEC-DSL-024 | Collision resources are explicitly typed, deterministic, unit/coordinate/version defined, finite shapes and transforms, interaction rules from an allowlisted finite enum. Authoritative collision is independent of 2D/3D camera/rendering; game declares actual gameplay depth or planar rule profile. Clamp or reject invalid ranges as specified; bound broad-phase pairs and shape complexity; no executable physics callbacks. Test valid overlapping/nonoverlapping/tangent/trigger and boundary behavior against exact fixed-tick replay, then mode switch. Reject reversed/infinite dimensions, negative radius, degenerate geometry, unknown layer/response, ambiguous duplicate/asymmetric pair definition, out-of-range transform, excessive collider count/mesh complexity. |
| HAM-SPEC-DSL-025 | Cabinet-owned WAV/MP3/MIDI decoding/playback and bounded tone-event synthesizer accept only precisely specified supported container/codec profiles and byte counts. Define per-asset decoded sample/frame/duration/rate/channel and PCM memory limits, active voice/concurrent decode and audio event budgets, bounded MIDI messages/tracks/notes/tempo/time signature and tick arithmetic; reject unapproved SysEx or external device commands, malformed VLQ and unsupported file/metadata constructs. Tone descriptions are typed oscillator/envelope/duration/volume data (not scripting). Volumes/rates/durations finite and policy-bounded; no remote or external MIDI output from game data; audio is replay-observable but does not affect authoritative simulation via device timing. Test original short test tones, valid PCM/WAV and licensed MP3/MIDI fixtures with exact parser/decode limits, empty/truncated WAV, huge declared chunk, invalid MP3 frames/metadata, malformed or oversized MIDI, unsupported SysEx, unbounded tone/voice flood and disguise by file extension. Decode safely or reject, cap resources and preserve cabinet control; no claim of protected-music rights from format validity. |
| HAM-SPEC-DSL-026 | Official assets and source must be original, public-domain, or licensed for the intended distribution under documented compatible terms. Manifest gives each asset/license attribution, source and modification provenance; license notices and accompanying source are exported. A scanner can detect missing/inconsistent declarations and known restrictions but cannot automatically guarantee copyright status. Test allowed original/verified-license fixtures with notices, unknown/commercial/protected music or visual assets without authorization, inconsistent asset provenance and malformed license metadata. Accept only established policy compliance; unknown rights block official publishing and unsafe/unsupported content remains quarantined. |

No specific commercial-game audio is assumed supplied or included. Do not reconstruct protected tracks or assets; original or verified authorized test fixtures suffice.
