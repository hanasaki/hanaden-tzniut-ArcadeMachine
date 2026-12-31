# Arcade Machine Rust module plan for 0.0.2-alpha

Copyright © 2026 Frederick Bloom. AGPL-3.0-only.

Design candidate for the original direct-host reference. W03 is blocked on this executor. PATH and conventional user paths contain no Cargo, rustc or mise. Bubblewrap is present at /usr/bin/bwrap. The read-only probe `bwrap --unshare-all --ro-bind /usr /usr --symlink usr/lib /lib --symlink usr/lib64 /lib64 -- /usr/bin/true` exited 1 with `loopback: Failed to create NETLINK_ROUTE socket: Operation not permitted`. Builds, product tests and report generation are NOT RUN.

## Initial workspace

Virtual Cargo workspace. Inherit workspace version 0.0.2-alpha, approved stable edition and AGPL-3.0-only. Verify and record exact stable and exact dated ZScript nightly with approved mise pins during W03 tooling qualification. Cargo generates the actual lockfile. The starter graph has zero external dependencies, optional features, build scripts, proc macros and registry downloads.

| Path and package | Normal dependency paths | Dev-only dependency paths |
|---|---|---|
| crates/ham-core-api | none | none |
| crates/ham-core | ham-core-api | ham-test-support |
| crates/ham-reference | ham-core-api | ham-test-support |
| crates/ham-headless | ham-core-api, ham-core, ham-reference | none |
| crates/ham-test-support | ham-core-api | none |

Normal transitive closure of ham-headless is exactly ham-core-api, ham-core and ham-reference. API owns shared data types and ports and has no edges to implementations or adapters. Core and reference depend on those public contracts independently. Composition owns the implementation selection. Core owns fixed-tick coordination, active session settings and bounded effects. Reference owns original trusted game rules and implements the API directly. Headless composes the real game and host for internal qualification. The broader plan adds native and browser composition roots over these same contracts. The release packages the single native product executable per target and excludes the headless harness. Fakes remain test dependencies. Add a separate first API consumer integration test to ham-headless that wires the actual implementation packages. Add per-port contract tests under each consuming crate so a consumer can run its contract against a fake before the corresponding implementation exists. Later admit native and browser composition roots with measured renderer, input, audio and storage adapters. Complete G5 on the original direct-host asteroid reference on both targets before deriving the runtime-bound cartridge ABI or freezing HGL semantics. Defer private InfoBus transport integration until required. Zenoh needs exact version, features, dependency/license closure and qualification before joining the graph.

## Proposed Rust-only interfaces

```rust
pub trait Game {
    type State;
    fn start(&self, seed: Seed, settings: &Settings)
        -> Result<Self::State, GameError>;
    fn step(&self, prior: &Self::State, tick: Tick, input: &[Action],
        settings: &Settings, effects: &mut Effects)
        -> Result<Self::State, GameError>;
    fn reconfigure(&self, prior: &Self::State, current: &Settings,
        change: &SettingsChange) -> Result<(Self::State, Settings), GameError>;
    fn project(&self, state: &Self::State, view: ViewSpec)
        -> Result<Frame, GameError>;
    fn encode_state(&self, state: &Self::State, out: &mut StateWriter)
        -> Result<(), GameError>;
}

pub trait InputSource {
    fn poll(&mut self, tick: Tick, out: &mut Actions) -> Result<(), InputError>;
}
pub trait FrameSink {
    fn present(&mut self, tick: Tick, frame: &Frame) -> Result<(), OutputError>;
}
pub trait AudioSink {
    fn submit(&mut self, tick: Tick, cues: &[Cue]) -> Result<(), OutputError>;
}
pub trait SettingsStore {
    fn read(&self, key: &SettingsKey)
        -> Result<Option<VersionedSettings>, StoreError>;
    fn compare_and_swap(&mut self, key: &SettingsKey, expected: Option<Revision>,
        next: &Settings) -> Result<Revision, StoreError>;
}
```

Use sequential integer ticks and bounded actions with logical seat and sequence. Reject malformed or duplicate actions before game invocation. Stage replacement state and effects and commit both only after a successful game step. Delivery after commit has typed error and tick identity. Define adapter retries only on explicitly idempotent operations. Stage settings/state at a tick boundary, commit durable settings with revision checking, then apply the prepared in-memory pair through an infallible operation. Implement scoped settings keys and reload the committed revision after restart. Use versioned fixed-width canonical replay encodings with explicit field order and byte limits. Projection must preserve canonical state bytes. Game calls receive no ambient clock, files, devices or network. Bounds and detailed error variants require review in the initial micro-task.

## Early consumer tests and fakes

Plan positive, negative and edge leaves under the relevant HAM suites. Start with an API consumer and a designated failing assertion, add the minimum implementation, then rerun its suite and impacted composition. Use Rust's built-in test harness with these support fixtures.

| Consumer and fake | Positive | Negative | Edge | Specification suffix |
|---|---|---|---|---|
| Core with DummyCounter and ScriptedInput | Seed 7 and a +1 action yields state 8 and one cue | Duplicate sequence returns typed error before game call | Empty actions advance tick without a cue | INT-001, INT-040 |
| Tick transaction with FailAfterCue and recording sinks | State and staged cue commit together | Game emits a staged cue then fails. State bytes and sink counters stay unchanged | Exact effect capacity succeeds. Overflow publishes no effects | INT-001, INT-040 |
| Frame adapter with RecordingFrameSink | 2D to 2.5D changes the projected frame and preserves state bytes | Invalid view dimensions fail before sink call | Minimum supported dimensions emit one frame | INT-003, INT-006 |
| Settings with revisioned MemorySettingsStore | Valid boundary change increments revision and survives read-back | Revision conflict or injected storage error preserves previous durable and active values | Identical update follows the declared revision rule | INT-009, INT-037 |
| Headless and actual core/reference packages | Sealed replay yields exact state and effect bytes | Out-of-order trace returns declared error and unsuccessful status | Empty trace yields initial state and zero effects | INT-001, INT-035, INT-040 |

ScriptedInput returns bounded ordered fixtures or an injected polling error. Recording sinks store ordered tick/payload pairs and can reject a specific call. MemorySettingsStore models conditional commits across scoped keys. Keep fake tests independent of native audio, GPU and browser acceptance. Add separate hardware and player validation for those gates. Suffixes above identify HAM-SPEC IDs and do not allocate new canonical test IDs.

## Evidence, benchmarks and integrated site

- After authorization and qualification, run `cargo test --workspace --locked --offline`. Freeze expected leaves by specification/vector, revision, build, target and fixture. Record actual command, environment, result, clocks, artifact/input digests and raw logs. Deduplicate shared references to the same physical evidence. Unexpected or repeated results and missing or nonpassing mandatory leaves block nested acceptance. Preserve attempts separately. Parent composition and independent verification and intended-use validation retain separate receipts. See HAM-SPEC-INT-028–030 and the pinned SDLC TDD and UTCRS qualification references.
- Report actual line and branch numerator/denominator and justified exclusions. Union eligible/covered IDs only across identical instrumentation, source and coordinate identity. Require greater than 90% for both, with 100% as aspiration. Unavailable branch instrumentation blocks the coverage gate. Use the documented [rustc instrumentation surface](https://doc.rust-lang.org/rustc/instrument-coverage.html) only with independently qualified, exact approved tools.
- Benchmark deterministic release-mode replays using the Rust standard library. Seal workload, sizes and seeds. Record elapsed samples, warm-up, repetitions, compiler/profile, machine and target. Report median, p95/p99 tick time, throughput and output counts. Add target-specific startup, frame latency, device and resource measurement after scoped qualification. Establish numeric budgets through the owner decision.
- Use qualified `cargo doc --workspace --no-deps --locked --offline` for Rustdoc. Stage its complete tree under a versioned relative API route. Link module contracts, dependency graph, requirements, suite status and machine-readable JSON/JSONL coverage/performance reports from the integrated site. Keep generated Rustdoc navigation and search assets intact. Check offline links, search, report-to-revision alignment and evidence access boundaries. Public reports contain approved summaries and artifact references. Private raw logs and Chronicle stay scoped.
- Candidate extensions requiring approval include [Mockall](https://docs.rs/mockall/latest/mockall/) if hand-written fakes become burdensome, [Criterion](https://docs.rs/criterion/latest/criterion/) if the standard-library benchmark harness cannot meet approved reporting needs, and the [VS Code extension API](https://code.visualstudio.com/api/get-started/your-first-extension) for future separately approved IDE workflow. Each introduces new tooling or dependency/license closure. Prefer the starter graph and use the links for later option appraisal.

## Execution decision

Prefer the small headless increment once agent-driven Codex Cloud, exact tools and independent bwrap evidence qualify. Its change blast covers game inputs/replay, settings, fake contracts and direct callers, with upward impact on G5 and later ABI decisions and lateral impact on adapters, site, evidence and distribution. An independently qualified owner-controlled Linux executor is an alternative with provisioning and audit costs. Deferral keeps implementation blocked and allows design review. Require an owner decision for any equivalent isolation approach. The controller verifies the exact current base, scopes the micro-task and records qualified W03 receipts before source/test work begins.

Source basis is the immutable Draft003, Arcade process AGENTS.md, execution qualification ADR, owned requirements and acceptance contracts, and the Arcade-harvested SDLC TDD and UTCRS qualification references.
