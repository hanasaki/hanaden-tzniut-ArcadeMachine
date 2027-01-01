# Asteroid Belt 0.0.1 → Hanaden Arcade Machine Draft003

**Decision for Frederick Bloom · 1 January 2027 · 0.0.2-alpha · Draft 001 · Pending human review**

**Recommendation — selectively port the original game rules into a direct-host Rust reference.** Keep the recovered browser build intact as historical evidence. Reuse small, inspectable checks from the other two crates. Replace the preview interface, browser-owned state and both superseded cartridge proposals. Complete the reference on native Linux and an existing browser before defining the cartridge application binary interface (ABI).

The strongest reason to reuse the simulation is in the collision code. It already includes the third coordinate in distance, contact and pulse calculations. The strongest reason to change its integration is equally concrete. The preview exposes positions and scores but hides velocities and random state. Two matching screens can lead to different next ticks.

| Human decision | Recommended disposition | Consequence |
|---|---|---|
| Engineering direction | Accept selective reuse as planning guidance | Preserves recoverable behavior while leaving API names, numerical bounds and target qualification open. |
| Fidelity | Keep historical behavior and proposed corrections in separate, versioned fixtures | A deliberate change requires a recorded decision. It cannot be reported as historical parity. |
| Current authority | Stop at review | No implementation, test creation, execution, checkout, commit, push, tag, publication or change to an original. No qualification gate passed by this document. |

[Evidence](#1-evidence-and-provenance) · [Code map](#2-code-disposition) · [Contracts](#3-api-contracts) · [Behavior](#4-behavior-and-gaps) · [Sequence](#5-micro-tdd-sequence) · [Impact](#6-alternatives-and-blast-radius) · [Review](#7-review-record)

## 1. Evidence and provenance

Repository [hanasaki/hanaden-tzniut-ArcadeMachine](https://github.com/hanasaki/hanaden-tzniut-ArcadeMachine), branch `recovery/0.0.2-alpha`. All source links below are pinned to the inspected commit unless labeled otherwise.

| Reference | Full Git identity |
|---|---|
| [Inspected branch tip][tip] · site catalog and versioned site move | `2afdfdfeda0a77edd16a22cf6094e7aebc0971ef6dd3d2ebc1cf3e0032164d1f` |
| [Original archive and witness commit][capture] | `e9bf11cdfe4661e843c22b651fb7b7b0a8c62ddc7923ce626e6d1e4fdbdcf8bf` |
| [Evidence anchor named in the reproduction procedure][anchor] | `20de1f1add71f0fc53227e78e4dc45f2424dd3af14e3106750336c872bbd9346` |

The [independent audit][audit] was the starting point. I compared the two archives, audit, [Chrome witness][chrome] and [Draft003 Markdown][design] at all three revisions. Each returned the same Git blob identity and content across those revisions. The [supersession note][sup] corrects older source-unavailable statements in the [handoff][hand] and [gap register][gaps]. It leaves the execution hold in force. The later site delivery exception is specific to that delivery. A path containing a tag name does not establish a remote tag or publication receipt.

### Static checks completed for this review

| Inspected object | Bytes | Raw SHA-256 |
|---|---:|---|
| [Original public source gzip][src] | 513,988 | `14bf1e9c310721c4555dfa35a74bc65845c670e0b45512604e1eb2f11ae20ac4` |
| [Sealed deployment capture][seal] | 795,809 | `d9f1cd58e80b66055fa7975d34245d61dd4e55fe34b8d27a6d42b402bc208a84` |
| Authored and captured `game.wasm` | 22,976 | `7512ef97004295b3b3907b04f4b44f872cb19d67885dc828ec6318f64a1f2b41` |
| [Draft003 Markdown][design] | 136,616 | `bb39c90010fc68fdf0781da4097a74462b81330932afa58bbff6a5844d280c5d` |
| [Chrome witness Markdown][chrome] | 5,881 | `c38781db7b89cf560ef84686e656b16cc4887e83c0366ab3e1690517e52493ec` |

- Read-only scratch copies and streamed members were used. Both archive SHA-512 values also match the [audit][audit]. The source has 71 files and 22 directories under `hanaden-arcade-machine/`, totaling 1,631,918 regular-file bytes. The sealed capture's `SHA256SUMS` covers all 23 other regular files. All matched. The standalone source, sealed `deployed/source.tar.gz` and [site download][gz] are byte-identical.
- **Two comparisons matter.** Twelve captured deployment files match their authored counterparts directly. Each captured HTML file has a 1,114-byte hosting-script insertion. Both match only after excluding that insertion in comparison streams. Preserve the raw responses, including `index.html.response`. Never run that injected script. Separately, all 14 expected authored files in the [versioned game directory][game] match the archive's `browser-dist/` members directly, including both clean HTML files. With the source gzip this accounts for 15 expected files. This comparison covers file content only. Live delivery and a fresh build remain unverified.
- Source `README.md` labels engineering snapshot 003 and also describes a 005 usability increment. The HGL proposal labels itself 004. All three Cargo packages are 0.0.1. Treat the archive digest as identity. The README cites `docs/HAM-003-QUALIFICATION.md` and `evidence/`, absent from this gzip. `docs/HAM-003-ENGINEERING-LESSONS.md` lines 66–72 reports a local rebuild and 11 WASM tests. The raw logs, independent builder attestation and source-to-deployed-binary proof remain unavailable here.
- The dated [Chrome report][chrome] concerns the historical [public site](https://hanaden-arcade-asteroid-belt-test.widepastry512.chatgpt.site/). No new visit or playback occurred. Its exact browser build, complete original observation transcript, time-aligned inputs and canonical state were unavailable for this comparison. The distinct provider v2 tar was reported as 1,280,000 bytes, SHA-256 `174f665f729913ee2013af891df2661999ab2e91d494a784738339fd72bb064b`. It was not recovered here. No tag peeling, ancestry certification, complete Chronicle audit or PDF equivalence analysis was performed.

### Rights and change control

The original source identifies Frederick Bloom © 2026. The manifests declare `AGPL-3.0-only` and `publish = false`. The Rust lock lists only the three workspace packages. That says nothing about browser tooling, platform libraries, asset ownership or future dependencies. Preserve headers, license, notice, corresponding source and attribution. Before moving any fragment, record archive digest, member path and digest, symbols, destination, edits, rights reviewer, decision, linked cases and approved differences. Review icons, cues, fonts, documents and target-resolved dependencies separately under 045/046. Keep private evidence out of exports. Rights declarations have not been independently certified.

## 2. Code disposition

Paths below are relative to `hanaden-arcade-machine/`. P, C and K identify the three `crates/<crate-name>/src/lib.rs` members. Numbers after a letter are source lines. Short requirement numbers expand to `HAM-SPEC-INT-NNN` in the [owned tree][owned]. The [integrated view][specs] is a reading aid. No source fragment is approved for import yet.

| Key and crate | Edition · role | SHA-256 of archived lib.rs |
|---|---|---|
| P · `ham-asteroid-preview` | 2024 · rlib/cdylib simulation and browser exports | `f014ff4699a9e052c6a9d39438a4992c0f3d465ea06a6ecbc3c91839cadee3e3` |
| C · `ham-core-api` | 2021 · Rust core contracts | `f61b10ac6dc3cef585634cd860a4ef4996d5600ebd0c404ac53c02ed1cd45f80` |
| K · `ham-cartridge-api` | 2021 · package checks and proposed wire contract | `c85114e8cba32753e780bba8ec2b2926c2b45bc01702cae600eb55a0b2bcc4c8` |

**The crates are independent.** The workspace manifests and lock show no dependency edges. The browser instantiates P with an empty import object and checks six functions. There is no demonstrated path through C's traits or K's provider. Treat the two API crates as candidate contracts and test material.

| Archived code | Disposition and destination | Acceptance consequence |
|---|---|---|
| P8–215, 266–378, 430–448 · `Game::new`, `Rng`, `spawn_position`, `populate`, `hazard_rate`, `step`, `damp`, `bounce` | **Reuse selectively** in the game-owned direct reference. Keep fixed-point motion, seeded draw order, bounded spawn retries, pulse, collection, damage and sector order. Extract generic math only when another consumer and its bounds are clear. | Pin rounding, seed-zero mapping, spawn fallback, saturation and iteration order. Widen before subtraction if geometry leaves the preview bounds. Keep title-specific constants out of shared libraries. 001/004/040. |
| P217–264, 380–480 · immediate commands, numeric accessors and thread-local `RefCell<Game>` | **Adapt** rules into per-session state. **Replace** the singleton interface with explicit ownership and a staged commit. Keep numeric exports for historical comparison only. | Freeze and replay isolated sessions. No partial effects, stale input, untracked mutation or hidden cross-session state. 001/009/010/037. |
| C9–137 · `Tick::next`, `FixedTickRate`, `Axis`, `Pressure`, IDs, `InputBatch::new` | **Reuse checked primitives** after boundary tests. Add bounded admission, authorized seats and cross-batch ordering. | Same tick and increasing sequence are already checked. Empty batches are possible. No proof of capacity, authority or replay protection. 001/007. |
| C139–371, 471–513 · `MovementMode`, `ViewPreference`, `GameplayChangeRequest`, `ScoreProvenance`, engine and presenter traits | **Adapt** movement versus presentation, last successful view, change receipts and overlapping flags. Replace two-view enumeration and title-specific shared profiles. | Test all six directions and preserve reasons behind a displayed score class. Apply changes only on commit. 003/009/010/038. |
| C373–450 · `SnapshotKey`, `CanonicalSnapshot::from_provider` | **Adapt** identity and size checks. Supply canonical encoding, integrity, verified restore and migration. | Opaque bytes and consistency checks cannot establish history or replay. Require next-tick equality after save and restore. 001/037/040. |
| K26–205 · `VersionRange`, `PackagePath`, `validate_inventory` | **Reuse narrowly** for numeric ranges and pre-parsed name checks. Keep duplicate, case, ancestor and link rejection vectors. | Numeric triplets are a SemVer subset. K enforces 240-byte paths and 4,096 entries. Alpha limits await review. Enforce compressed and expanded limits, content types and exact inventory independently. 011/016/020. |
| K207–553 · `Manifest`, `ResourceLimits`, `HostProfile`, `check_compatibility` | **Adapt** as eligibility checks. Move resolved library identities to the host registry. Remove network and external package assumptions. | The old official path can declare both views while granting only one. Check every required capability per target. Eligibility alone cannot admit content. 018/019/035/036. |
| K12–24, 434–448, 555–678 · runtime module, JSON envelope, spans and `CartridgeProvider::call` | **Replace** the wire profile and fixed exports. Retain lifecycle questions, malformed-span and disjointness cases if memory exchange survives discovery. | Valid UTF-8 does not establish typed JSON. Checked ranges do not establish ownership or lifetime. Derive every import and failure contract after G5. 014/015/036. |
| `browser-dist/{game.js,sound.js,styles.css,index.html,sw.js}` | **Reference only.** Preserve layout intent, control mappings, cue meanings and offline inventory. Rebuild target adapters around committed state. | No copied browser globals, archived scripts, service worker or prebuilt WASM in a cartridge. Revalidate every target. 002/006–008/032/038. |

### Execution model and supersession

1. **Old K proposal.** It requires `runtime/cartridge.wasm`, `ham.core-wasm32-json/v1` and exports `memory`, `ham_abi_version`, `ham_alloc`, `ham_free`, `ham_call`. Operations 1–8 describe, initialize, tick, snapshot, restore, configure, describe presentation and shut down. These differ from the actual preview entry points.
2. **Historical correction.** `docs/CABINET-CARTRIDGE-EXECUTION.md` and `docs/HGL-DESIGN-DRAFT.md` lines 6–11, 35–43 and 331–353 reject supplied game executables but propose shipping cabinet bytecode and a custom interpreter. Preserve typed rules, bounded work, source maps, diagnostics and independent checks. Retire HGL-BC, `.hbc`, opcode tables and custom VM. Do not inherit proposed Q16.16 arithmetic or 50,000 fuel units.
3. **Approved [Draft003 §§1.2, 2.1–2.8, 5][design].** Trusted host libraries use static Rust by preference. Justified embedded standard WASM cells require a verified dependency graph and build provenance. One native executable per qualified target carries the browser export, source cartridges, documentation and extractable editor extension. No bundled browser, external library packs or dynamic native game plug-ins. The direct reference calls shared libraries. Later, the host compiles source-only HGL to standard WASM and independently verifies it. A trusted engine's internal JIT does not authorize native cartridge code.

## 3. API contracts

### Historical observable interface · P380–480 and game.js 9–52, 445–455

| Entry point | Historical semantics | Migration constraint |
|---|---|---|
| `ham_reset(seed: u32)` | New run. Seed 0 maps to `0xA53C927D`. Browser uses `0x48414D`. | Bind seed width, generator version and draw order. Keep startup and restart distinct from restoring a save. |
| `ham_tick(ax, ay, az, pulse: i32)` | One 60 Hz step while active. Clamp axes to ±32,767. Only 1 requests a pulse. Pause or zero lives freezes the step. | Normalize device input first. Reject malformed logical events. Replace the saturating u32 tick with checked advancement and an explicit overflow fault. |
| `ham_command(op, value: i32) → i32` | Immediate 1 accepted or 0 rejected. Op 1 skill 0–3, op 2 profile 0–2, op 3 add 1–10 lives, op 4 pause 0/1. | Preserve v0 outcomes in history. Use distinct applied, unchanged and rejected results with revision and cause in the new host. |
| `ham_value(field: i32) → f64` | 0–16 in order are X, Y, Z, score, lives, energy, sector, collected, target, game over, paused, skill, profile, score class, tick, cooldown and grace. | Compare all fields at each legacy checkpoint. The visible tuple omits RNG, velocities and part of the change history. |
| `ham_entity_count() → i32` and `ham_entity(index, field: i32) → f64` | Snapshot order. Fields 0–4 are X, Y, Z, radius and kind (0 hazard, 1 energy). Invalid scalar, index or field returns −1. | −1 is also a valid Z value. Validate selectors separately. Collection shifts indices. Use stable entity identities and typed errors in the new model. |

### Provisional host responsibilities · no wire format frozen

| Owner and contract | Inputs and successful result | Failure rule |
|---|---|---|
| Input aggregator → simulation · [001][s001], 007 | Actor, authorized seat, session, logical tick, increasing sequence, mapped action. Normalize per-device ranges, release on blur/disconnect, form one bounded batch. | Reject duplicate, late, unauthorized, mixed-tick and oversized input before mutation. Report backpressure. Never reorder silently. |
| Single simulation owner · C `FixedTickEngine::step` | Apply one valid active batch to private candidate state. Commit once and publish ordered render, sound and score intents tagged by session, tick and ordinal. Separate paused control processing permits resume while motion is frozen. | Stale worker reply, cancellation, overflow or fault discards the candidate including random draws and pending effects. Renderer cadence, device clocks and audio callbacks cannot change outcomes. |
| Snapshot and restore · [001][s001], 037 | Bind content, schema, determinism profile, seed, RNG state, tick, player and entity IDs, positions, velocities, radii, kinds, timers, progress, rules, score flags and gameplay settings. Encode in stable order and units. Compare independent fields and effects before canonical bytes and digest. | Reject incompatible, truncated, unauthorized or inconsistent saves before replacing state. Exclude local palette, projection, timestamps and physical IDs. Compare those outputs separately. |
| Change coordinator · C `apply_change` and [037][s037] | Actor, scope, request ID, expected revision, target tick and declared value. Resolve defaults → machine → game → applicable player/device overrides → session. Approve overlapping field precedence. Persist durable changes by compare-and-swap before publishing the new revision and one receipt. | Stale revision, cancel, quota, crash, forbidden scope or capacity violation leaves prior state and score intact. A true no-op changes no provenance. Linux XDG for durable settings/data and separate cache. IndexedDB for browser authority. |
| Renderer · C `SnapshotPresenter`, [003][s003], [004][s004] | Prepare resources and any declared migration privately. Commit a mode and revision together at the safe boundary. Present an immutable snapshot. Preserve progress and last successful preference. | Deny unsupported adapter, invalid mapping or failed preparation. Keep old mode, controls, state, revision and effects. Expose a reason. A restart cannot satisfy a live transition. |
| Cartridge admission · [036][s036], 014–020, 035, 049 | After G5 derive typed capability/version ranges, exact resolution, lifecycle, units, ownership, costs, ordering, cancellation and error rules from observed calls. Admit bounded HGL source, manifest, local modules, authorized inert assets, rights, ratings, docs and fixtures. Compile locally, independently verify, recheck at load, then atomically activate. | Block binaries, scripts, undeclared files, traversal, excessive expansion, unknown approvals, ambient imports and resource violations. Enforce fuel or qualified equivalent, memory/table/stack, queues and cancellation on both targets. Reject partial effects. Preserve last authorized install and saves. |

Derived WASM belongs only in a bounded host cache. Bind inventory, compiler and flags, target, ABI/profile, policy, approvals and module/map digests. Revalidate every hit including debug and demo paths. Invalidation, corruption, expiry or revocation requires permitted recompilation or denial. Cache size, lifetime, worker limits and numeric fuel policy await measurements and approval.

## 4. Behavior and gaps

The [Chrome witness][chrome] records live observations on 31 December 2026. The table pairs them with static source findings. All new acceptance checks remain **NOT RUN**.

| Witness | What the evidence supports | Missing proof or proposed correction |
|---|---|---|
| CGW-01/02 | Ready → active, 3 lives, 100% energy, sector 1, 0/4. Movement and energy change, then 100 points and 1/4 with energy back at 100%. | The inputs do not isolate the pulse. Verify exact movement, pickup, cooldown, damage, completion, end, restart and save against pinned ticks. |
| CGW-03/08 | Classic perspective preserved displayed progress. Modern exposed depth controls. Observed Z values were 19, 30 and 58. P33–37 and 282–365 use real Z distance in pulse, pickup and damage. | Neither a display label nor those increasing readings demonstrate both directions, contact geometry or deterministic migration. Test camera and collision independently. |
| CGW-04/05 | Settings opened and closed. Add Life gave 3 → 4 with Assisted and retained progress. Normal → Easy was selectable. | The drawer zeroes input while active ticks can continue. Verify focus, cancel, safe-tick changes, persistence, score history, seat changes and offline recovery. |
| CGW-06 | Always-on joystick and Pulse controls rendered. `game.js` 160–213 handles keys, pointers and the first connected pad with a fixed dead zone. | Verify real IJKM, arrows, WASD, pointer, touch, touchpad, joystick, gamepad and trackball as enrolled. Test remap, calibration, handedness, hotplug, safe-area resize, rotation and color modes independently. |
| CGW-07 | Mute changed its label. Pause showed Resume, disabled Pulse and resumed. `sound.js` 7–29 defines six synthesized cues and infers effects by comparing samples. | No audible output or silence measured. `game.js` 432–439 can sample after five steps. Emit committed intents per tick, then apply cue priority. Verify volume, mute, gesture recovery and real device playback. Native audio callback must avoid locks, blocking, allocation and logging. |
| CGW-09 | Footer identifies a mechanics prototype with source links. `sw.js` caches a fixed set, including the original gzip. The UI reports service-worker readiness. | A cache miss can use the network. Verify a populated profile offline, a fresh profile denied access, missing asset failure, exact downloads and reload. Verify native GPU/driver, native offline operation and browser capability separately. |

### Six live transitions

The old shell switches cameras independently of the rule profile (`game.js` 89–97, 369–376, 431). Classic and Deluxe perspective are useful examples of **2.5D**. Modern can retain spatial physics even when drawn top-down. The View button selects presentation. The profile dropdown selects rules. Relabeling either one alone would conflate two different choices.

| Directions to test independently | Contract at a named safe tick |
|---|---|
| 2D → 2.5D and 2.5D → 2D | Change presentation only. Match canonical state, RNG, score and progress against the same tick without a view change. |
| 2D → 3D and 2.5D → 3D | Apply approved depth initialization and velocities. Verify independently varied X/Y/Z motion, camera, collision, controls and progress. |
| 3D → 2D and 3D → 2.5D | Apply approved spatial-to-planar mapping. Test projected overlap, retained progress, safe contact and deterministic re-entry. No implicit flattening rule. |

P227–249 zeroes player depth and Z velocity when crossing the spatial boundary, draws new entity depths and hazard Z velocities on entry, clears them on exit, raises grace to at least 45 ticks and records a profile change. This alters future play. **Recommend keeping that algorithm as a candidate fixture only.** Approve RNG consumption, overlap handling, grace and score classification together. For each direction test immediately before, at and after the boundary, then duplicate, stale, unsupported and failed-allocation requests. Denial must preserve even hidden state and pending effects.

### Two score decisions that affect compatibility

- **Life cap and revival.** P252–259 accepts +1…10, saturates at 99, marks Assisted and can revive a zero-life run with 120 grace ticks. P747–761 explicitly expects revival. The browser disables Add Life at zero and 99, submits only +1 and calls `commitScore` at flight end (`game.js` 81, 116–124, 153–155, 235). Zero scores are skipped and durable recording can fail. [010-EDGE][s010] requires denial at the declared maximum. Recommend atomic rejection of an over-cap request and closing a scored run. A separate assisted continuation could preserve revival, but needs a new run identity, save lineage and protection against double scoring. The historical cap is not an approved alpha limit.
- **Score history.** P126–134 collapses history into Standard, Changed or Assisted. C273–371 retains overlapping reasons and ranks sandbox, assisted, mixed profile/movement, mixed difficulty, adaptive and fixed. Recommend retaining the flags and deriving the displayed class by reviewed policy. An old summary cannot reconstruct lost flags. Keep legacy records versioned and separate until a migration rule is approved. Changing the classifier affects saves, leaderboards, replay, settings, export and both runtimes.

## 5. Micro-TDD sequence

This is a plan for later grants. **No product build, run, test, replay, tool installation or environment qualification occurred.** The historical reproduction and new implementation require separate decisions and evidence. Under 028/042 the controller supplies immutable inputs, each worker receives bounded private storage and no Git, credentials, sibling access or default network, and an independent party reconstructs the sealed candidate. Current tooling rules restrict work to Bash and standard utilities, Rust, Rust scripting/ZScript, JSON/JSONL, controller Git, mise and approved Zenoh in scope. Verify exact tool pins and target licenses first. Additional tools need approval.

### Historical comparison track

Follow the [reproduction handoff][tagdoc] only under a new grant. R0 verifies the actual starting ref, custody, safe members, manifests and reference bytes. R1 independently qualifies approved pinned tools, private filesystems, network denial, resource limits and sandboxed Chrome on isolated loopback. A prior Bubblewrap failure is historical. Current suitability is unknown. Do not bypass containment or invoke archived Node, Python, browser test runners or host-injected scripts.

After both gates, R2 uses two isolated fresh builds of the prescribed eight-file projection, with Rust 1.101.0 as the historical target pending qualification. Compare both sealed outputs with each other and the historical WASM by direct bytes and both digests. R3 independently assembles 11 matching static files, fresh WASM, two authored HTML files and the opaque original source gzip. R4 compares original and rebuilt v0 observations, then verifies real Chrome and offline behavior. A fresh pair agreeing with each other but differing from the original leaves historical reproduction unresolved. Do not edit the original to make a comparison pass.

### Draft003 track

Use the archived C `tests/contract.rs`, K `tests/contracts.rs`, P482 onward, `tests/wasm.test.mjs` under P and `browser-tests/` as sources of scenarios. Rewrite accepted cases in approved tooling only after authorization. A recorded test name or historical result has no current pass credit.

| Order and owner | Smallest useful increments and expected observations | Hold point |
|---|---|---|
| W00–03 · controller, rights reviewer, qualification auditor | Recheck grant, exact base and rights. Review owned cases and measurement plan. Qualify exact tools, target facilities, isolation and denied paths. Record unresolved historical deviations. | G0–G3 and W03 receipts plus a separately approved first card. No inferred grant from possession of files. |
| W04 · 401–404 · kernel, registry and source owners | Fix reset and one tick first. Add input rejection, bounded queue, clock-independent simulation, event correlation and two isolated sessions. Independently verify the host graph, failed activation rollback and generation checks. | Typed private interfaces and fixture review. ABI still open. |
| W05–06 · 411–424 · target adapters and game owner | Join native and browser runners to one game implementation. Verify launch, step, pause, resume, restart, rejected input, offline smoke and save faults. Compare different frame schedules and late replies. | G4 establishes an initial playable reference only. |
| W07 · 501–504 · game, controls and audio owners | Add one rule per card, then damage, grace, completion and score composition. Verify equivalent actions on actual devices, canceled input, audible cues, mute and recovery. | Independent gameplay and hardware witnesses. |
| W08 · 511–514 · UI and storage owners | Resize and rotate during play. Apply skill, player count, lives and audio independently. Test stale revisions, seat capacity, quota, crash, cancel and restoration. | No lost progress, unauthorized mutation or hidden persistence failure. |
| W09–10 · 521–534 · physics and integration owners | Prove all six transitions, spatial contacts and palette independence. Integrate full play, save, offline restart and replay on both targets. Record real GPU, device, audio and workload observations. | [G5 / 040][s040] requires complete evidence and independent player validation. Missing required target or mode holds the gate. |
| W11–12 · 601–614 · ABI and HGL owners | Extract actual call and cost traces from G5. Reject unsupported versions, unsafe effects and excessive costs. Obtain G6 before freezing ABI. Specify source-only packaging, language and diagnostics, then seek G7. | No invented ISA or inherited v0 signature. |
| W13–14 · 621–634 · compiler, verifier and cartridge owners | Compile, independently validate and load. Exercise revoked, corrupted and over-budget cases. Express the same reference in HGL without hidden Rust callbacks. Compare direct native, direct browser, HGL native and HGL browser. | [G8 / 048][s048] compares common scenarios, every canonical checkpoint and ordered effects. A distinct second game comes later. |

### First proposed oracles

The table combines hand-derived expectations from P and proposed host oracles. **All are unexecuted.** Fix the approved fixture bytes, independent expected fields and comparison rules before observing results. Use a controlled game-state fixture for internal contact tests. The six public calls cannot inject arbitrary positions.

| Case | Input or condition | Expected result from source or proposed contract |
|---|---|---|
| Reset and one movement tick · 001/040 | Browser seed, Classic/Normal, then `ham_tick(32767,0,0,0)` | At reset (500,360,0), 3 lives, 100 energy, score 0, six hazards and four cores. Velocity starts at 0. Integer division gives 390 ÷ 4 → 97 hundredths. Tick 1 gives (500.97,360,0), grace 119 and unchanged score. |
| Invalid input and freeze · 001/009 | Invalid skill 4, then pause and attempt a step | Old command returns 0 with no change. Accepted pause changes the pause flag. Compare the attempted step with that paused checkpoint. No clock, draw or effect advance. Reject wrong-tick or duplicate events at the new boundary. |
| Pulse · 001/040 | Fresh reset, first tick with pulse 1, second tick held | Energy 75 and cooldown 48, then 75 and 47. A request with insufficient energy after regeneration does nothing. Check exact recharge and cooldown boundary separately. |
| Spatial contact · 004 | Stationary Modern fixture, no grace, same XY, radii 12 and 16. Compare absolute Z separation 28.00 and 28.01. | Inclusive contact costs one life at 2,800 hundredths. At 2,801 it misses. Also put separated centers on the same camera ray to prove visible overlap without a false hit. Verify both signs and the ±180 historical movement bound. |
| Final pickup and terminal impact · 040 | Last core and damaging hazard overlap on one unprotected tick with one life | P346–377 awards +100 and up to +18 energy before damage. Zero lives prevents +250 and sector advance. With a surviving life, expect the bonus and repopulation. Use a score away from saturation. |
| Revision and failure · 003/010/037 | Submit valid +1 once, repeat stale revision, try at the cap and force a durable write failure | One successful assisted change. Each rejected attempt preserves counts, score reasons, revision and saved data. Record divergence from historical saturation explicitly. |
| Admission · 016/018/020/049 | Approved minimal source package, then add publisher WASM, duplicate path, excessive expansion or stale cache approval | Only the exact valid inventory may advance. Invalid content cannot activate. A cache miss requires fresh authorized verification or denial. Prior authorized installation stays usable. |

**Per card.** Freeze the [owned case][owned] and POS/NEG/EDGE vectors, expected outcomes, revision, target and fixture. Observe the intended assertion fail first. A build or infrastructure failure cannot satisfy RED. Make the smallest change, pass, refactor, rerun affected suites, then require an independent reviewer, clean reconstruction and intended-use validation. Preserve failed attempts and stop at the agreed retry bound. Owner acceptance and release are separate.

Under [029][s029] and the [test contract][tests], each parent adds composition tests and enrolls prerequisites and child suites. Count each case/vector/revision/build/target/fixture once per qualification run. Shared references deduplicate. Missing, repeated, unexpected, skipped, blocked or failed leaves prevent qualification. Keep raw inputs, expected versus observed state/effects, UTC, run/attempt IDs, policy, tool and build identities, witnesses, diagnostics and coverage by target. Union compatible coverage coordinates, never average child percentages. Under 030 compare same-target independent rebuilds directly and by two approved hashes. Cross-target comparisons use canonical gameplay and logical effects.

## 6. Alternatives and blast radius

| Option | Benefit | Cost, risk and affected scope |
|---|---|---|
| **Selective reuse · recommended** | Retains original feel and deterministic mechanics. Small pure checks can be reviewed separately. | Requires side-by-side fixtures, transaction design and adapter work. Affects gameplay, save schema, controls, scoring, audio, both runners and later HGL. Preserves historical evidence. |
| Defer implementation and reproduce only | Best next choice if historical fidelity must be resolved first. Low product-change risk. | Needs isolated rebuild and Chrome facilities. Leaves all native, migration, host and cartridge evidence open. No G5 progress from replay alone. |
| Clean reimplementation from approved rules | Useful for a fragment with incompatible semantics or unavailable rights. | Highest risk of unintended behavioral drift and lost edge cases. Requires independent rule reconstruction, replacement assets where needed and complete parity review. Does not resolve missing rights by itself. |
| Import the whole workspace or revive the VM | Reuses more surface code initially. | Incompatible with Draft003. Carries browser coupling or a second instruction set into packaging, compiler, debugging, security and every target. Would require explicit architecture reversal and requalification. Reject. |

### Impact by decision

The dependency paths below come from the owned specifications. Arrows indicate which evidence becomes suspect after a change. Lateral review does not grant scope or add a second owner.

| Change | Direct and downstream review | Upward or lateral consequences |
|---|---|---|
| Tick, RNG, motion, profile or collision | 001/003/004/009 → 040 → 036 → 014 → 015 → 018 → 048 | Reopen reference and graphics suites, saves, input normalization, cue order, derived modules, parity and benchmarks. Compare first differing tick before changing a fixture. |
| Life, score, player, persistence or drawer policy | 009/010/037 → 038 → 040 | Recheck score eligibility, accessibility, device bindings, crash recovery, export and help. 013 local multiplayer remains conditional. Network play stays deferred. |
| Archive, cell or admission policy | 016/020 and 015 feed 018. 035 feeds 040. 049 feeds 048. | Recheck install/import, cache invalidation, discovery 039, diagnostics, CLI/debugger and editor paths, licenses, manifests, source export and rollback. |
| First cartridge equivalence | 040, 014, 015, 018, 036 and 049 feed 048. | A changed G8 result reopens distinct-title independence 033 and onboarding 041. Neither is permission to broaden this increment. |

[040][s040] belongs to HAM-FEAT-12. Its explicit prerequisites are 001–010, 032, 035, 037 and 038. [036][s036] and [048][s048] belong to HAM-FEAT-06. Follow [043][s043] from a changed owner down to cases, up through feature, driver, motivator and strategy, then across reverse dependencies until no further impacted node appears. Mark stale evidence, reopen work and recheck versions, documentation, public claims and release gates. This is a planning map. A future actual diff requires renewed closure.

**Rollback.** Keep original archives, authored HTML, captured responses, prior scores and immutable Draft003 separate. Reject a failed candidate before activation. Revert to the last still-authorized host graph, executable and compatible save revision, or stop if none is valid. Preserve failure evidence. Any rollback involving public delivery, remote refs or data conversion requires distinct authority.

## 7. Review record

**Owner** · Frederick Bloom. **Disposition** · pending. **Confidence** · high in archive identity and static symbol mapping, limited for actual runtime parity and historical build origin.

The recommended review outcome is approval of the selective-reuse direction alone. Record separate decisions for terminal revival, cap and assistance policy, spatial migration and target/device budgets before the affected work. If deferred, preserve the evidence and keep the affected gate closed. The next candidate scope is read-only custody and a separately authorized qualification plan under the [execution decision][adr]. No implementation, scheduling, publication or release follows automatically.

A future coordinator should re-resolve the branch and compare it with this pin, inspect changes in the [authority record][agents], [handoff][hand], [owned requirements][owned] and [engineering references][apply], then recheck source digests and scope. Stop on an unexplained mismatch or missing approval. Retain history and append any future correction under separate authority.

**End of review document. No owner answer or execution receipt is implied.**

[tip]: https://github.com/hanasaki/hanaden-tzniut-ArcadeMachine/commit/2afdfdfeda0a77edd16a22cf6094e7aebc0971ef6dd3d2ebc1cf3e0032164d1f
[capture]: https://github.com/hanasaki/hanaden-tzniut-ArcadeMachine/commit/e9bf11cdfe4661e843c22b651fb7b7b0a8c62ddc7923ce626e6d1e4fdbdcf8bf
[anchor]: https://github.com/hanasaki/hanaden-tzniut-ArcadeMachine/commit/20de1f1add71f0fc53227e78e4dc45f2424dd3af14e3106750336c872bbd9346
[owned]: https://github.com/hanasaki/hanaden-tzniut-ArcadeMachine/tree/2afdfdfeda0a77edd16a22cf6094e7aebc0971ef6dd3d2ebc1cf3e0032164d1f/specs/strategies
[game]: https://github.com/hanasaki/hanaden-tzniut-ArcadeMachine/tree/2afdfdfeda0a77edd16a22cf6094e7aebc0971ef6dd3d2ebc1cf3e0032164d1f/site/tag-0.0.2-AttemptRecoveryBaselineStart-20261231/game
[audit]: https://github.com/hanasaki/hanaden-tzniut-ArcadeMachine/blob/2afdfdfeda0a77edd16a22cf6094e7aebc0971ef6dd3d2ebc1cf3e0032164d1f/docs/recovery/IndependentProductionArchiveAudit-0.0.2.md
[chrome]: https://github.com/hanasaki/hanaden-tzniut-ArcadeMachine/blob/2afdfdfeda0a77edd16a22cf6094e7aebc0971ef6dd3d2ebc1cf3e0032164d1f/docs/recovery/ChromeGameplayWitness-0.0.2.md
[design]: https://github.com/hanasaki/hanaden-tzniut-ArcadeMachine/blob/2afdfdfeda0a77edd16a22cf6094e7aebc0971ef6dd3d2ebc1cf3e0032164d1f/docs/arch-design/ArcadeMachine.arch.0.0.2-draft-003.md
[sup]: https://github.com/hanasaki/hanaden-tzniut-ArcadeMachine/blob/2afdfdfeda0a77edd16a22cf6094e7aebc0971ef6dd3d2ebc1cf3e0032164d1f/docs/recovery/ProductionRecovery-HandoffSupersession-0.0.2.md
[hand]: https://github.com/hanasaki/hanaden-tzniut-ArcadeMachine/blob/2afdfdfeda0a77edd16a22cf6094e7aebc0971ef6dd3d2ebc1cf3e0032164d1f/engineering/HANDOFF.md
[gaps]: https://github.com/hanasaki/hanaden-tzniut-ArcadeMachine/blob/2afdfdfeda0a77edd16a22cf6094e7aebc0971ef6dd3d2ebc1cf3e0032164d1f/engineering/recovery-gaps.md
[src]: https://github.com/hanasaki/hanaden-tzniut-ArcadeMachine/blob/2afdfdfeda0a77edd16a22cf6094e7aebc0971ef6dd3d2ebc1cf3e0032164d1f/archives/0.0.1/AsteroidBelt-PublicSource-0.0.1-20261231.tar.gz
[seal]: https://github.com/hanasaki/hanaden-tzniut-ArcadeMachine/blob/2afdfdfeda0a77edd16a22cf6094e7aebc0971ef6dd3d2ebc1cf3e0032164d1f/archives/0.0.1/AsteroidBelt-PublicDeploymentCapture-0.0.1-20261231.tar.gz
[gz]: https://github.com/hanasaki/hanaden-tzniut-ArcadeMachine/blob/2afdfdfeda0a77edd16a22cf6094e7aebc0971ef6dd3d2ebc1cf3e0032164d1f/site/tag-0.0.2-AttemptRecoveryBaselineStart-20261231/game/source.tar.gz
[specs]: https://github.com/hanasaki/hanaden-tzniut-ArcadeMachine/blob/2afdfdfeda0a77edd16a22cf6094e7aebc0971ef6dd3d2ebc1cf3e0032164d1f/specs/engineering.md
[tagdoc]: https://github.com/hanasaki/hanaden-tzniut-ArcadeMachine/blob/2afdfdfeda0a77edd16a22cf6094e7aebc0971ef6dd3d2ebc1cf3e0032164d1f/tag-0.0.2-AttemptRecoveryBaselineStart-20261231.md
[tests]: https://github.com/hanasaki/hanaden-tzniut-ArcadeMachine/blob/2afdfdfeda0a77edd16a22cf6094e7aebc0971ef6dd3d2ebc1cf3e0032164d1f/tests/README.md
[adr]: https://github.com/hanasaki/hanaden-tzniut-ArcadeMachine/blob/2afdfdfeda0a77edd16a22cf6094e7aebc0971ef6dd3d2ebc1cf3e0032164d1f/docs/adr/ArcadeMachineExecutionQualification.decis.0.0.2.md
[agents]: https://github.com/hanasaki/hanaden-tzniut-ArcadeMachine/blob/2afdfdfeda0a77edd16a22cf6094e7aebc0971ef6dd3d2ebc1cf3e0032164d1f/AGENTS.md
[apply]: https://github.com/hanasaki/hanaden-tzniut-ArcadeMachine/blob/2afdfdfeda0a77edd16a22cf6094e7aebc0971ef6dd3d2ebc1cf3e0032164d1f/docs/references/EngineeringReferenceApplicability-0.0.2.md
[s001]: https://github.com/hanasaki/hanaden-tzniut-ArcadeMachine/blob/2afdfdfeda0a77edd16a22cf6094e7aebc0971ef6dd3d2ebc1cf3e0032164d1f/specs/strategies/HAM-STRAT-01-PortableUniversalGameEngineAndSafeCartridgeEcosystem/motivators/HAM-MOTI-01-CommonPortableEngine/drivers/HAM-DRIV-01-FragmentedDevices/features/HAM-FEAT-01-UniversalCabinet/specifications/HAM-SPEC-INT-001-SameReplayMatchesNativeWasmCanonicalHashes/SameReplayMatchesNativeWasmCanonicalHashes.spec-0.0.2.md
[s003]: https://github.com/hanasaki/hanaden-tzniut-ArcadeMachine/blob/2afdfdfeda0a77edd16a22cf6094e7aebc0971ef6dd3d2ebc1cf3e0032164d1f/specs/strategies/HAM-STRAT-02-PlayerFreedomAdaptivePresentationAccessibilityOfflineAndLocalMult/motivators/HAM-MOTI-02-SeamlessTransitions/drivers/HAM-DRIV-02-SwitchesCorruptSessions/features/HAM-FEAT-02-Graphics/specifications/HAM-SPEC-INT-003-2d25dLiveSwitchPreservesState/2d25dLiveSwitchPreservesState.spec-0.0.2.md
[s004]: https://github.com/hanasaki/hanaden-tzniut-ArcadeMachine/blob/2afdfdfeda0a77edd16a22cf6094e7aebc0971ef6dd3d2ebc1cf3e0032164d1f/specs/strategies/HAM-STRAT-02-PlayerFreedomAdaptivePresentationAccessibilityOfflineAndLocalMult/motivators/HAM-MOTI-02-SeamlessTransitions/drivers/HAM-DRIV-02-SwitchesCorruptSessions/features/HAM-FEAT-02-Graphics/specifications/HAM-SPEC-INT-004-True3dEntityMovesInAllDeclaredAxes/True3dEntityMovesInAllDeclaredAxes.spec-0.0.2.md
[s010]: https://github.com/hanasaki/hanaden-tzniut-ArcadeMachine/blob/2afdfdfeda0a77edd16a22cf6094e7aebc0971ef6dd3d2ebc1cf3e0032164d1f/specs/strategies/HAM-STRAT-02-PlayerFreedomAdaptivePresentationAccessibilityOfflineAndLocalMult/motivators/HAM-MOTI-04-LocalResilience/drivers/HAM-DRIV-04-ServiceNetworkLoss/features/HAM-FEAT-04-CabinetSession/specifications/HAM-SPEC-INT-010-UserAddsLivesAndAssistedScoreIsDistinguished/UserAddsLivesAndAssistedScoreIsDistinguished.spec-0.0.2.md
[s029]: https://github.com/hanasaki/hanaden-tzniut-ArcadeMachine/blob/2afdfdfeda0a77edd16a22cf6094e7aebc0971ef6dd3d2ebc1cf3e0032164d1f/specs/strategies/HAM-STRAT-04-ContinuouslyVerifiedGameEngineering/motivators/HAM-MOTI-07-VerifyComposition/drivers/HAM-DRIV-07-PassingPartsMayFailTogether/features/HAM-FEAT-10-EngineeringProcess/specifications/HAM-SPEC-INT-029-NestedSuitesDeduplicateLeafIdsAndEvidence/NestedSuitesDeduplicateLeafIdsAndEvidence.spec-0.0.2.md
[s036]: https://github.com/hanasaki/hanaden-tzniut-ArcadeMachine/blob/2afdfdfeda0a77edd16a22cf6094e7aebc0971ef6dd3d2ebc1cf3e0032164d1f/specs/strategies/HAM-STRAT-01-PortableUniversalGameEngineAndSafeCartridgeEcosystem/motivators/HAM-MOTI-05-SafeCartridgeEcosystem/drivers/HAM-DRIV-05-UntrustedInputsAndPackages/features/HAM-FEAT-06-CartridgesAndHgl/specifications/HAM-SPEC-INT-036-RuntimeDerivedAbiAndCapabilityProfile/RuntimeDerivedAbiAndCapabilityProfile.spec-0.0.2.md
[s037]: https://github.com/hanasaki/hanaden-tzniut-ArcadeMachine/blob/2afdfdfeda0a77edd16a22cf6094e7aebc0971ef6dd3d2ebc1cf3e0032164d1f/specs/strategies/HAM-STRAT-02-PlayerFreedomAdaptivePresentationAccessibilityOfflineAndLocalMult/motivators/HAM-MOTI-04-LocalResilience/drivers/HAM-DRIV-04-ServiceNetworkLoss/features/HAM-FEAT-04-CabinetSession/specifications/HAM-SPEC-INT-037-DurableScopedSettings/DurableScopedSettings.spec-0.0.2.md
[s040]: https://github.com/hanasaki/hanaden-tzniut-ArcadeMachine/blob/2afdfdfeda0a77edd16a22cf6094e7aebc0971ef6dd3d2ebc1cf3e0032164d1f/specs/strategies/HAM-STRAT-02-PlayerFreedomAdaptivePresentationAccessibilityOfflineAndLocalMult/motivators/HAM-MOTI-02-SeamlessTransitions/drivers/HAM-DRIV-02-SwitchesCorruptSessions/features/HAM-FEAT-12-OriginalCartridgePortfolio/specifications/HAM-SPEC-INT-040-CompleteDirectHostReferenceBeforeAbi/CompleteDirectHostReferenceBeforeAbi.spec-0.0.2.md
[s043]: https://github.com/hanasaki/hanaden-tzniut-ArcadeMachine/blob/2afdfdfeda0a77edd16a22cf6094e7aebc0971ef6dd3d2ebc1cf3e0032164d1f/specs/strategies/HAM-STRAT-04-ContinuouslyVerifiedGameEngineering/motivators/HAM-MOTI-08-GovernedWorkforce/drivers/HAM-DRIV-08-UnmanagedDelegation/features/HAM-FEAT-13-GovernedWorkforceAndContinuity/specifications/HAM-SPEC-INT-043-RecursiveImpactAndHitlDecisions/RecursiveImpactAndHitlDecisions.spec-0.0.2.md
[s048]: https://github.com/hanasaki/hanaden-tzniut-ArcadeMachine/blob/2afdfdfeda0a77edd16a22cf6094e7aebc0971ef6dd3d2ebc1cf3e0032164d1f/specs/strategies/HAM-STRAT-01-PortableUniversalGameEngineAndSafeCartridgeEcosystem/motivators/HAM-MOTI-05-SafeCartridgeEcosystem/drivers/HAM-DRIV-05-UntrustedInputsAndPackages/features/HAM-FEAT-06-CartridgesAndHgl/specifications/HAM-SPEC-INT-048-FirstHglCartridgeMatchesDirectHost/FirstHglCartridgeMatchesDirectHost.spec-0.0.2.md
