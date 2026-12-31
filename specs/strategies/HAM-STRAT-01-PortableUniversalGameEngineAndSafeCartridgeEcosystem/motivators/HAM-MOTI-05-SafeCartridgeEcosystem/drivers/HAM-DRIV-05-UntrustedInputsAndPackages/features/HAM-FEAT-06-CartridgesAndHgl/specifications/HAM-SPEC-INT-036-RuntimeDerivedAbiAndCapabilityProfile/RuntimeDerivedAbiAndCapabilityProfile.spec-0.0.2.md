# HAM-SPEC-INT-036 - Runtime-derived ABI and capability profile

Copyright 2026 Frederick Bloom. AGPL-3.0-only.

Class: spec
Version: 0.0.2
Status: active 0.0.2 design contract; qualification NOT RUN.
Scope: Alpha.

## Contract

No final ABI/HGL before complete G5; then approve typed imports/lifecycle/cost/effect/failure and version profiles, independent standard WASM validation; no ambient file/network/clock/device or cross-game effects.

Design trace seeds: D-04 REC-T11. Exact limits, fixture values and feature enrollment not yet approved remain explicit prerequisites, not invented results.

New scoped ownership node from Draft003 acceptance/design gaps; no additional game/release scope.


## G5-to-G6 capability and interface deliverable

Freeze no ABI before full direct-host reference use passes G5. Construct the G6 interface matrix from actual observed calls in game tick/update, render modes, input actions, audio, settings/save and lifecycle/error paths. Each entry must name logical library/profile and compatible version range, typed arguments/result/errors and numeric encoding, ownership/memory limits, allowed caller and capability, explicit effects (including write/save authorization), bounded cost, ordering/async semantics and cancellation. Also define lifecycle/capability negotiation and unsupported-version behavior. Runtime facilities are mediated host abstractions, not ambient filesystem/network/device/clock access. IDs, wire encodings, actual profile names, WASM features and typed import signatures are owner-reviewed after discovery, not invented here.

Use the same qualified profile and guest logical action fixture on native and browser. Independent verifier maps every actual import/export and effect to an approved matrix entry and compares canonical state/actions/results, ignoring only separately approved target representation differences. Missing/unknown import, incompatible interface, call beyond grant, malformed pointer/length or limit exceed must deny/trap/cancel with no unauthorized effect or committed partial state. Profile compatibility requires a tested range and exact resolved version; no silently selected incompatible fallback. Record compiler, ABI/profile digest, host build, policy and module identities in the load receipt.

## Embedded acceptance suite

| Case | Input and action | Expected output | Verification | Validation | Status |
|---|---|---|---|---|---|
| HAM-SPEC-INT-036-POS | After G5 derive approved ABI from actual reference and run same profile on both targets. | Measured contract and equal logical behavior within limits. | Independent reviewer observes exact fixture/input, target/build, raw output/state/diagnostic and compares with expected; record run identity and evidence. | Independent player or maintainer exercises the stated positive use case and confirms actual outcome, not only a log. | NOT RUN |
| HAM-SPEC-INT-036-NEG | Freeze before G5 or unknown import/version. | Block freeze/admission; no unauthorized effect. | Independent reviewer observes exact fixture/input, target/build, raw output/state/diagnostic and compares with expected; record run identity and evidence. | Independent intended user observes safe denial or failure, preserved state/artifact as applicable and actionable recovery. | NOT RUN |
| HAM-SPEC-INT-036-EDGE | Requested cap above host hard limit. | Deny; no privilege expansion. | Independent reviewer observes exact fixture/input, target/build, raw output/state/diagnostic and compares with expected; record run identity and evidence. | Independent intended user exercises the named boundary and observes documented result and limitation. | NOT RUN |

## Trace links

Primary parent: [HAM-FEAT-06](../../CartridgesAndHgl.feat-0.0.2.md).

Owned children:
- None; atomic specification owns the suite above.

Explicit execution prerequisites (in addition to approved wave and own scope):
- [HAM-SPEC-INT-040](../../../../../../../../../HAM-STRAT-02-PlayerFreedomAdaptivePresentationAccessibilityOfflineAndLocalMult/motivators/HAM-MOTI-02-SeamlessTransitions/drivers/HAM-DRIV-02-SwitchesCorruptSessions/features/HAM-FEAT-12-OriginalCartridgePortfolio/specifications/HAM-SPEC-INT-040-CompleteDirectHostReferenceBeforeAbi/CompleteDirectHostReferenceBeforeAbi.spec-0.0.2.md)

Inherited cross-references (impact/trace, not primary ownership or execution order):
- None.

## Regression and evidence

Run this node own suite and enrolled child/dependency suites; unique expected case/vector/revision/build/target/fixture leaf per qualification run counted once; shared references deduplicate, repeated/unexpected executions block and retries remain separate work evidence (SPEC-029). Required missing/failed/blocked/NOT RUN evidence prevents acceptance. Record actual output, UTC, source/build/profile/policy/tool/fixture/target hashes, run/attempt, reviewer and raw evidence; verification and intended-use validation separate. Conditional/deferred scope is not required for alpha unless separately approved and enrolled. No test was executed; implementation remains BLOCKED pending tool and isolation qualification.
