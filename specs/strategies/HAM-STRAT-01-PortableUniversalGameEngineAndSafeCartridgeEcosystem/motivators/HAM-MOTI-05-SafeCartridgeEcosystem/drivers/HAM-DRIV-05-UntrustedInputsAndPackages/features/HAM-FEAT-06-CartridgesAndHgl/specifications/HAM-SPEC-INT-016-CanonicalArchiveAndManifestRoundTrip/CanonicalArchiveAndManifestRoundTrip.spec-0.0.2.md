# HAM-SPEC-INT-016 - Canonical source-only archive round trip

Copyright 2026 Frederick Bloom. AGPL-3.0-only.

Class: spec
Version: 0.0.2
Status: active 0.0.2 design contract; qualification NOT RUN.
Scope: Alpha.

## Contract

Archive MUST roundtrip HGL source, manifest and declared nonexecutable authorized assets deterministically; no supplied WASM/native/script executable or undeclared resources.

Design trace seeds: REC-T13. Exact limits, fixture values and feature enrollment not yet approved remain explicit prerequisites, not invented results.

Reconciles existing 0.0.1 ID and its two existing case IDs. Prior title: HAM-SPEC-INT-016 - Canonical archive and manifest round trip. Historical path retained in Git history; 0.0.2 supersedes active revision.


## Package admission and round-trip contract

A cartridge is an inert, bounded source-and-assets archive, not a binary distribution. Canonical tar/gzip packaging is the intended format; exact format version, canonical manifest serialization and archive profile must be approved before coding. The semantic manifest must provide unique cartridge ID and version, format/schema and HGL compatibility, source entry path, enumerated source/assets with canonical relative logical paths, kinds, lengths and cryptographic digests, profile/capability request, supported local-player/render/settings policy, source/provenance/rights/rating and review references. Specify digest/signature binding and canonical encoding (member order, text normalization policy, timestamp/ownership/mode/header metadata and compression header) as a versioned profile; no implied frozen schema yet.

Open once into private bounded staging. Validate compressed input bytes, expanded bytes, member length, count, path depth, compression ratio and declared inventory before admission. Reject absolute/traversal paths, unsafe path normalization, duplicate/case-colliding names, symlinks/hardlinks, special entries, unexpected/omitted members, invalid encoding/digests and unapproved executable content (including precompiled WASM, native executable or external scripts). Never execute content while classifying. Bounds and collision policy must be tested on native and browser before freezing. Source-only is invariant even for first-party/examples; host library cells are not cartridge members. No implicit retrieval of external code or dependencies.

Fixture: one HGL entry and optional image asset with declared size and digest. Pack twice under the same approved canonical profile; unpack into separate fresh private directories; compare full member inventory, order/canonical archive digests and exact source/asset bytes independently. Mutate one byte or add an unlisted member, a symlink, a duplicate logical path, a forbidden binary, or an expanded-size cap +1 member. Each must reject with the specified reason before review/compile/load; no target promotion, no overwrite and cleanup of staging. Empty optional inventory is accepted only when the approved manifest schema allows it. Test exact-bound and limit+1 vectors for each numeric cap; actual limits remain owner-approved decisions after evidence.

## Embedded acceptance suite

| Case | Input and action | Expected output | Verification | Validation | Status |
|---|---|---|---|---|---|
| HAM-SPEC-INT-016-POS | Pack and unpack clean exact source fixture twice. | Exact canonical manifest/inventory/rights and independent byte comparisons. | Independent reviewer observes exact fixture/input, target/build, raw output/state/diagnostic and compares with expected; record run identity and evidence. | Independent player or maintainer exercises the stated positive use case and confirms actual outcome, not only a log. | NOT RUN |
| HAM-SPEC-INT-016-NEG | Include forbidden executable, undeclared or tampered content. | Reject; original/target unchanged. | Independent reviewer observes exact fixture/input, target/build, raw output/state/diagnostic and compares with expected; record run identity and evidence. | Independent intended user observes safe denial or failure, preserved state/artifact as applicable and actionable recovery. | NOT RUN |
| HAM-SPEC-INT-016-EDGE | Empty optional resource list. | Valid only when manifest permits; canonical inventory exact. | Independent reviewer observes exact fixture/input, target/build, raw output/state/diagnostic and compares with expected; record run identity and evidence. | Independent intended user exercises the named boundary and observes documented result and limitation. | NOT RUN |

## Trace links

Primary parent: [HAM-FEAT-06](../../CartridgesAndHgl.feat-0.0.2.md).

Owned children:
- None; atomic specification owns the suite above.

Explicit execution prerequisites (in addition to approved wave and own scope):
- None additional.

Inherited cross-references (impact/trace, not primary ownership or execution order):
- None.

## Regression and evidence

Run this node own suite and enrolled child/dependency suites; unique expected case/vector/revision/build/target/fixture leaf per qualification run counted once; shared references deduplicate, repeated/unexpected executions block and retries remain separate work evidence (SPEC-029). Required missing/failed/blocked/NOT RUN evidence prevents acceptance. Record actual output, UTC, source/build/profile/policy/tool/fixture/target hashes, run/attempt, reviewer and raw evidence; verification and intended-use validation separate. Conditional/deferred scope is not required for alpha unless separately approved and enrolled. No test was executed; implementation remains BLOCKED pending tool and isolation qualification.
