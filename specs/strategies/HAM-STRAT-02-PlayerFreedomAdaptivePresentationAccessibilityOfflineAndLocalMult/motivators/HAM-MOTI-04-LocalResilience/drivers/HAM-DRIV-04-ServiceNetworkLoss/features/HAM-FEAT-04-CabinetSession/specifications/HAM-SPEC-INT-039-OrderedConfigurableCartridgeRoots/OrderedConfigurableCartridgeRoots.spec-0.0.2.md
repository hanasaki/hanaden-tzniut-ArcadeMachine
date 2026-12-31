# HAM-SPEC-INT-039 - Ordered configurable cartridge roots

Copyright 2026 Frederick Bloom. AGPL-3.0-only.

Class: spec
Version: 0.0.2
Status: active 0.0.2 design contract; qualification NOT RUN.
Scope: Alpha.

## Contract

Repeatable --cartridge-dir invocation override then persisted ordered authorized roots then defaults; protected embedded/installed visible, explicit pinned selection precedence, provenance reported, same identity/different digest conflict; no implicit CWD/network/run/install.

Design trace seeds: REC-T25 REC-T09a. Exact limits, fixture values and feature enrollment not yet approved remain explicit prerequisites, not invented results.

New scoped ownership node from Draft003 acceptance/design gaps; no additional game/release scope.


## Discovery, identity and precedence

Explicit exact authorized cartridge pin takes precedence over normal candidate resolution, not over trust validation. For native discovery, repeatable `--cartridge-dir` replaces the persisted ordered user search-root list for this invocation; absent override, use persisted order, then documented defaults. Embedded/installed entries are protected categories, still enumerated with provenance and not shadowed by filesystem search order. No implicit current-directory or network search. Browser cannot invent host paths; accept explicitly selected authorized import through its constrained storage boundary. Discovery/listing is not installation, loading or running.

Normalize the authorized root configuration, enforce count/size/depth and scan policy, and deterministically enumerate candidates with canonical root qualifier, cartridge ID/version, digest, source category and eligibility result. Open or stage exact bytes for verification and selection; reject changes between discovery identity and later staging/approval. Deny traversal, unauthorized links and root escapes. No directory priority can silently prefer conflicting bytes for the same ID/version. An exact duplicate (same ID/version/digest) may be deduplicated with all provenance retained; conflicting digests must be reported and not auto-resolved. Explicit authorized digest/root-qualified selection still requires complete admission. Preserve prior installed and active state on scan/selection failure.

Illustrative vector: persisted [R1,R2]; R1 holds A@1 digest D1, R2 holds A@1 D1 and B@1 D2. Show one selectable A with both provenance edges and B; override [R2,R1] reverses configured discovery order but not identity; exact approved A/D1 selection is identical. Change R2 A to D3 -> conflict for A, no automatic load; B and protected entries remain reported. Explicit pinned A/D1 is accepted only with authorization and matching actual bytes. Remove/deny R1 or replace its file between verified selection and read -> typed missing/denied/changed result, never fallback execution. Freeze default root paths and bounded partial-result behavior with platform and policy decisions; test exact cap and cap+1, inaccessible/missing roots and offline browser import.

## Embedded acceptance suite

| Case | Input and action | Expected output | Verification | Validation | Status |
|---|---|---|---|---|---|
| HAM-SPEC-INT-039-POS | Roots A/B + embedded/installed, identical digest, exact pin/override and persisted restart; browser explicit import. | Exact effective order/provenance, dedup identical, protected embedded and deterministic selection. | Independent reviewer observes exact fixture/input, target/build, raw output/state/diagnostic and compares with expected; record run identity and evidence. | Independent player or maintainer exercises the stated positive use case and confirms actual outcome, not only a log. | NOT RUN |
| HAM-SPEC-INT-039-NEG | Conflicting digest, denied/traversal/symlink root or swapped bytes. | Fail closed; no implicit install/execute, old revision intact. | Independent reviewer observes exact fixture/input, target/build, raw output/state/diagnostic and compares with expected; record run identity and evidence. | Independent intended user observes safe denial or failure, preserved state/artifact as applicable and actionable recovery. | NOT RUN |
| HAM-SPEC-INT-039-EDGE | Missing root or scan bound. | Typed diagnostic with safe permitted results, no ambient browser paths. | Independent reviewer observes exact fixture/input, target/build, raw output/state/diagnostic and compares with expected; record run identity and evidence. | Independent intended user exercises the named boundary and observes documented result and limitation. | NOT RUN |

## Trace links

Primary parent: [HAM-FEAT-04](../../CabinetSession.feat-0.0.2.md).

Owned children:
- None; atomic specification owns the suite above.

Explicit execution prerequisites (in addition to approved wave and own scope):
- [HAM-SPEC-INT-011](../HAM-SPEC-INT-011-CatalogFiltersByDateSemverTypeRating/CatalogFiltersByDateSemverTypeRating.spec-0.0.2.md)
- [HAM-SPEC-INT-017](../../../../../../../../../HAM-STRAT-01-PortableUniversalGameEngineAndSafeCartridgeEcosystem/motivators/HAM-MOTI-05-SafeCartridgeEcosystem/drivers/HAM-DRIV-05-UntrustedInputsAndPackages/features/HAM-FEAT-06-CartridgesAndHgl/specifications/HAM-SPEC-INT-017-NativePersistentInstallAndOfflineBrowserImport/NativePersistentInstallAndOfflineBrowserImport.spec-0.0.2.md)
- [HAM-SPEC-INT-018](../../../../../../../../../HAM-STRAT-01-PortableUniversalGameEngineAndSafeCartridgeEcosystem/motivators/HAM-MOTI-05-SafeCartridgeEcosystem/drivers/HAM-DRIV-05-UntrustedInputsAndPackages/features/HAM-FEAT-07-ContentAndTechnicalSecurity/specifications/HAM-SPEC-INT-018-CompileAndLoadIndependentlyGateReviewedExactAssets/CompileAndLoadIndependentlyGateReviewedExactAssets.spec-0.0.2.md)
- [HAM-SPEC-INT-020](../../../../../../../../../HAM-STRAT-01-PortableUniversalGameEngineAndSafeCartridgeEcosystem/motivators/HAM-MOTI-05-SafeCartridgeEcosystem/drivers/HAM-DRIV-05-UntrustedInputsAndPackages/features/HAM-FEAT-07-ContentAndTechnicalSecurity/specifications/HAM-SPEC-INT-020-BoundedExtractionDecompression/BoundedExtractionDecompression.spec-0.0.2.md)

Inherited cross-references (impact/trace, not primary ownership or execution order):
- None.

## Regression and evidence

Run this node own suite and enrolled child/dependency suites; unique expected case/vector/revision/build/target/fixture leaf per qualification run counted once; shared references deduplicate, repeated/unexpected executions block and retries remain separate work evidence (SPEC-029). Required missing/failed/blocked/NOT RUN evidence prevents acceptance. Record actual output, UTC, source/build/profile/policy/tool/fixture/target hashes, run/attempt, reviewer and raw evidence; verification and intended-use validation separate. Conditional/deferred scope is not required for alpha unless separately approved and enrolled. No test was executed; implementation remains BLOCKED pending tool and isolation qualification.
