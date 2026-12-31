# HAM-FEAT-01 - Universal cabinet

Copyright 2026 Frederick Bloom. AGPL-3.0-only.

Class: feat
Version: 0.0.2
Status: active 0.0.2 design contract; qualification NOT RUN.
Scope: Alpha.

## Contract

Deterministic common engine, host-local typed async InfoBus, verified host library registry, native/browser adapters and one deterministic tick owner. Use the owner-approved Rust Zenoh library for bounded typed private host messaging with minimal approved features; no external broker, ambient network or mandatory service for offline play. Exact versions and board limits require independent qualification.

Design trace seeds: REC-T03 REC-T04 REC-T20. Exact limits, fixture values and feature enrollment not yet approved remain explicit prerequisites, not invented results.

Reconciles existing 0.0.1 ID and its two existing case IDs. Prior title: HAM-FEAT-01 - universal cabinet. Historical path retained in Git history; 0.0.2 supersedes active revision.

## Embedded acceptance suite

| Case | Input and action | Expected output | Verification | Validation | Status |
|---|---|---|---|---|---|
| HAM-FEAT-01-POS | Run direct reference both targets under varied frame/worker delivery. | Equal canonical state/effects, native hardware witnessed. | Independent reviewer checks composed evidence and exact expected result, plus own case distinct from enrolled child/dependency runs. | Independent player or maintainer exercises the stated positive use case and confirms actual outcome, not only a log. | NOT RUN |
| HAM-FEAT-01-NEG | Late invalid event, bad cell or adapter failure. | Typed denial/fault; no partial commit. | Independent reviewer checks composed evidence and exact expected result, plus own case distinct from enrolled child/dependency runs. | Independent intended user observes safe denial or failure, preserved state/artifact as applicable and actionable recovery. | NOT RUN |
| HAM-FEAT-01-EDGE | Bounded queue saturated. | Backpressure/fault with stable replay. | Independent reviewer checks composed evidence and exact expected result, plus own case distinct from enrolled child/dependency runs. | Independent intended user exercises the named boundary and observes documented result and limitation. | NOT RUN |

## Trace links

Primary parent: [HAM-DRIV-01](../../FragmentedDevices.driv-0.0.2.md).

Owned children:
- [HAM-SPEC-INT-001](specifications/HAM-SPEC-INT-001-SameReplayMatchesNativeWasmCanonicalHashes/SameReplayMatchesNativeWasmCanonicalHashes.spec-0.0.2.md)
- [HAM-SPEC-INT-002](specifications/HAM-SPEC-INT-002-LaunchAndPlayOffline/LaunchAndPlayOffline.spec-0.0.2.md)
- [HAM-SPEC-INT-035](specifications/HAM-SPEC-INT-035-VerifiedEmbeddedHostLibraryGraph/VerifiedEmbeddedHostLibraryGraph.spec-0.0.2.md)

Explicit execution prerequisites (in addition to approved wave and own scope):
- None additional.

Inherited cross-references (impact/trace, not primary ownership or execution order):
- None.

## Regression and evidence

Run this node own suite and enrolled child/dependency suites; unique expected case/vector/revision/build/target/fixture leaf per qualification run counted once; shared references deduplicate, repeated/unexpected executions block and retries remain separate work evidence (SPEC-029). Required missing/failed/blocked/NOT RUN evidence prevents acceptance. Record actual output, UTC, source/build/profile/policy/tool/fixture/target hashes, run/attempt, reviewer and raw evidence; verification and intended-use validation separate. Conditional/deferred scope is not required for alpha unless separately approved and enrolled. No test was executed; implementation remains BLOCKED pending tool and isolation qualification.
