# HAM-SPEC-INT-001 - Native and browser replay have equal canonical hashes

Copyright 2026 Frederick Bloom. AGPL-3.0-only.

Class: spec
Version: 0.0.2
Status: active 0.0.2 design contract; qualification NOT RUN.
Scope: Alpha.

## Contract

From same approved reference seed/ticks/logical inputs, native/browser canonical state hash at each checkpoint and normalized effect sequence MUST match, independently of render cadence or worker scheduling. Exercise Zenoh-backed private host messaging in approved target adapters; no external service or networking required for offline game.

Design trace seeds: REC-T03 REC-T15a. Exact limits, fixture values and feature enrollment not yet approved remain explicit prerequisites, not invented results.

Reconciles existing 0.0.1 ID and its two existing case IDs. Prior title: HAM-SPEC-INT-001 - Same browser replay matches canonical state hashes across repeated runs; historical native parity remains deferred. Historical path retained in Git history; 0.0.2 supersedes active revision.

## Engineering contract and deterministic replay vectors

**Preconditions.** G4 adapters, exact approved original reference revision, same game/profile/configuration, canonical serialization/version, simulation tick rule, fixture/seed, ordered logical inputs and independent expected-state oracle are fixed in a fixture manifest before run. Native and browser binaries have separate identity hashes; only their normalized simulation artifacts are compared. The serialization schema and exact fixture game values are driver decisions at discovery, not a prematurely frozen HGL ABI.

**State and events.** One simulation owner commits each tick. Normalize control inputs and accepted settings against logical tick and declared stable ordering key; renderer/frame rate, physical timestamp, hardware completion order and Zenoh scheduling cannot advance simulation or affect game random stream. Tag asynchronous replies with request/tick/revision and reject stale or duplicate results; bounded queue overflow has explicit backpressure or fault. Stage state and effects before commit, emit each permitted effect once after commit. Serialize gameplay state (entity IDs/positions/velocities, score, lives, player/skill settings affecting simulation, random state, tick and declared rule state), with stable version/order and unambiguous numeric representation. Exclude presentation-only color, physical timestamp, device IDs and logging order. Any exclusion must be justified against actual game effects. No hash-only test: compare independently expected fields and logical effects, then compare normalized serialized bytes/hash.

| Illustrative fixture, not frozen gameplay values | Observable oracle |
|---|---|
| Fix seed S, initial state S0, a manifest of expected states at ticks 0..N and ordered start, movement, action, release, collision and score events declared by the original reference. Run A and B schedules with different frame/worker cadence. | Independent game-rule oracle supplies exact expected positions, collision/score/life transitions and serialized states per tick; compare A/B native/browser state bytes and digest at every checkpoint and exact normalized effect sequence. Same-tick ordering uses the same declared key, not wall time. |
| Synthetic queue fixture capacity B=2; admit events e1/e2, then e3, duplicate e1 and late reply for prior revision. B=2 is a test boundary, not release limit. | Defined bounded backpressure/denial/fault for e3; duplicate/stale cannot commit twice or change unrelated state. Record queue occupancy, rejection and canonical state before/after; cancellation leaves last committed tick. |
| Change seed/profile or alter one expected event while preserving other input metadata. | Replay identity mismatch or exact first divergent checkpoint diagnosed. No assertion of parity based only on two identically wrong hashes; preserve artifacts for requalification. |

Measurement evidence: exact seed and input file bytes/digest; independent expected-state table, per-target build/OS/driver/browser/profile/serialization identity, tick/effect traces, queue high-water, divergent first tick, actual operation/attempt and independent observer receipts. Record performance/resource samples separately; approved thresholds and target matrix must be resolved before claiming qualification. Product tests NOT RUN.

**Illustrative oracle for fixture authors (synthetic; not a reference game's rules or G5 evidence).** Seed 42, tick 0 entity p=(0,0,0), score=7, lives=3, test rule "one normalized +X move advances one unit; marked hit adds 2; marked damaging collision removes one life". Tick 1 move -> p=(1,0,0), score=7,lives=3; tick 2 release + marked hit -> p=(1,0,0),score=9,lives=3; tick 3 marked damaging collision -> p=(1,0,0),score=9,lives=2. Synthetic duplicate damage event must not remove another life. Freeze actual serialized test bytes/version and independently calculated digest only once real field types and game-specific rules are approved; the above tuple trace only demonstrates precise expected field values, not a claim actual gameplay matched.

## Embedded acceptance suite

| Case | Input and action | Expected output | Verification | Validation | Status |
|---|---|---|---|---|---|
| HAM-SPEC-INT-001-POS | Replay fixed seed, tick count and ordered inputs on both targets twice with different frame cadence. | Per-tick canonical hashes and effect order equal; physical timing and binaries may differ. | Independent reviewer observes exact fixture/input, target/build, raw output/state/diagnostic and compares with expected; record run identity and evidence. | Independent player or maintainer exercises the stated positive use case and confirms actual outcome, not only a log. | NOT RUN |
| HAM-SPEC-INT-001-NEG | Alter logical event or inject invalid late worker result. | Different fixture rejected, late result cannot partially commit. | Independent reviewer observes exact fixture/input, target/build, raw output/state/diagnostic and compares with expected; record run identity and evidence. | Independent intended user observes safe denial or failure, preserved state/artifact as applicable and actionable recovery. | NOT RUN |
| HAM-SPEC-INT-001-EDGE | Queue saturation at defined bound. | Typed bounded backpressure/fault and no duplicate tick/effect. | Independent reviewer observes exact fixture/input, target/build, raw output/state/diagnostic and compares with expected; record run identity and evidence. | Independent intended user exercises the named boundary and observes documented result and limitation. | NOT RUN |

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
