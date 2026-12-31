# HAM-SPEC-INT-037 - Durable scoped settings

Copyright 2026 Frederick Bloom. AGPL-3.0-only.

Class: spec
Version: 0.0.2
Status: active 0.0.2 design contract; qualification NOT RUN.
Scope: Alpha.

## Contract

Machine/game/player/device/session authorized precedence, durable CAS at safe tick, XDG native and IndexedDB browser; no cookies/authoritative localStorage. Preserve replay and exact prior revision on denied or crashed write.

Design trace seeds: REC-T21. Exact limits, fixture values and feature enrollment not yet approved remain explicit prerequisites, not invented results.

New scoped ownership node from Draft003 acceptance/design gaps; no additional game/release scope.


## Settings model and transaction

Settings are host-scoped records with declared schema version, machine/game/player/device/session scope and identity, revision, field identity/type/value, source scope, admissibility policy, and persistence status. Determine effective settings only for authorized matching scopes: host defaults, persisted machine, game, matching player/device overrides, then explicit session override, with field-level applicability and hard safety limits checked on the final candidate. If player/device overlaps are applicable to one field, a documented deterministic precedence must be approved. Game-declared policy may restrict values or live mutability, never expand host capability. Report effective value/provenance and denial reasons. No hidden implicit reset, unauthorized global propagation or write to another user's scope.

Request includes expected revision and scope; stage candidate against approved schema and game bounds. At a safe simulation tick, atomically publish the effective settings and durable commit receipt only after successful persistence, with correlation to tick/state and old/new revision. Concurrent/stale request, unsupported change, permission/quota/write failure or migration error must retain previous committed revision, logical state and applicable effective settings, and emit typed denial. Session-only overlay is explicitly nondurable. Native XDG config and browser IndexedDB are authoritative per target; cookies or authoritative localStorage are not. No false saved state; restart recovers last confirmed revision, with incompatible version explicit rather than silent discard. Migration must preserve previous readable revision on failed change.

Fixture for one allowed field: machine default V0, game V1, matching player/device V2 and session V3. Effective=V3 while overlay active, underlying persistent value V2; session exit exposes V2. Persist change V2 -> V4 from revision r1, safe tick t, returns r2 with durable receipt, restart offline resolves V4. Another request using r1 is rejected without effects. Inject failure before durable commit, restart and compare old record/identity; verify no candidate leakage, false ack or cross-profile changes. Test invalid value, unknown field, absent device, exact approved bound and next value beyond boundary; numeric and player/device tie-break policies require G5/G6 decisions.

## Embedded acceptance suite

| Case | Input and action | Expected output | Verification | Validation | Status |
|---|---|---|---|---|---|
| HAM-SPEC-INT-037-POS | Apply r1 to r2 and restart offline with machine/game/player/device/session fixtures. | Exact effective settings/replay and one durable receipt. | Independent reviewer observes exact fixture/input, target/build, raw output/state/diagnostic and compares with expected; record run identity and evidence. | Independent player or maintainer exercises the stated positive use case and confirms actual outcome, not only a log. | NOT RUN |
| HAM-SPEC-INT-037-NEG | Stale revision, quota/write/crash failure or incompatible save. | Old durable state retained; typed diagnostic. | Independent reviewer observes exact fixture/input, target/build, raw output/state/diagnostic and compares with expected; record run identity and evidence. | Independent intended user observes safe denial or failure, preserved state/artifact as applicable and actionable recovery. | NOT RUN |
| HAM-SPEC-INT-037-EDGE | Approved storage bound or permission denial. | Explicit error and no false durable-save claim. | Independent reviewer observes exact fixture/input, target/build, raw output/state/diagnostic and compares with expected; record run identity and evidence. | Independent intended user exercises the named boundary and observes documented result and limitation. | NOT RUN |

## Trace links

Primary parent: [HAM-FEAT-04](../../CabinetSession.feat-0.0.2.md).

Owned children:
- None; atomic specification owns the suite above.

Explicit execution prerequisites (in addition to approved wave and own scope):
- None additional.

Inherited cross-references (impact/trace, not primary ownership or execution order):
- None.

## Regression and evidence

Run this node own suite and enrolled child/dependency suites; unique expected case/vector/revision/build/target/fixture leaf per qualification run counted once; shared references deduplicate, repeated/unexpected executions block and retries remain separate work evidence (SPEC-029). Required missing/failed/blocked/NOT RUN evidence prevents acceptance. Record actual output, UTC, source/build/profile/policy/tool/fixture/target hashes, run/attempt, reviewer and raw evidence; verification and intended-use validation separate. Conditional/deferred scope is not required for alpha unless separately approved and enrolled. No test was executed; implementation remains BLOCKED pending tool and isolation qualification.
