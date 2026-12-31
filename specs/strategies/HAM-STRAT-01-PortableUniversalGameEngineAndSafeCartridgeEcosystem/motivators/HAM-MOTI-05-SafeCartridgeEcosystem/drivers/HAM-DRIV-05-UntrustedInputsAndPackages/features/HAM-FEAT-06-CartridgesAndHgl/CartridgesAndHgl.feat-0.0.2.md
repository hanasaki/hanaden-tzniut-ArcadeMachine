# HAM-FEAT-06 - Source-only cartridges and HGL

Copyright 2026 Frederick Bloom. AGPL-3.0-only.

Class: feat
Version: 0.0.2
Status: active 0.0.2 design contract; qualification NOT RUN.
Scope: Alpha.

## Contract

HGL source/manifest/lawful nonexecutable assets, standard WASM compile at load, independent validator and bounded host-only cache; ABI after G5, no custom VM or distributed executable.

Design trace seeds: D-03 D-07 REC-T11 REC-T12 REC-T13 REC-T14 REC-T15a. Exact limits, fixture values and feature enrollment not yet approved remain explicit prerequisites, not invented results.

Reconciles existing 0.0.1 ID and its two existing case IDs. Prior title: HAM-FEAT-06 - cartridges and HGL. Historical path retained in Git history; 0.0.2 supersedes active revision.

## Embedded acceptance suite

| Case | Input and action | Expected output | Verification | Validation | Status |
|---|---|---|---|---|---|
| HAM-FEAT-06-POS | After G5/G6 admit HGL version and replay both targets. | Exact source-only archive and canonical replay. | Independent reviewer checks composed evidence and exact expected result, plus own case distinct from enrolled child/dependency runs. | Independent player or maintainer exercises the stated positive use case and confirms actual outcome, not only a log. | NOT RUN |
| HAM-FEAT-06-NEG | Supplied native/WASM member, unknown import, stale cache policy. | Deny before execution. | Independent reviewer checks composed evidence and exact expected result, plus own case distinct from enrolled child/dependency runs. | Independent intended user observes safe denial or failure, preserved state/artifact as applicable and actionable recovery. | NOT RUN |
| HAM-FEAT-06-EDGE | Cache expiry/compiler change. | Recompile/verify; no bypass. | Independent reviewer checks composed evidence and exact expected result, plus own case distinct from enrolled child/dependency runs. | Independent intended user exercises the named boundary and observes documented result and limitation. | NOT RUN |

## Trace links

Primary parent: [HAM-DRIV-05](../../UntrustedInputsAndPackages.driv-0.0.2.md).

Owned children:
- [HAM-SPEC-INT-014](specifications/HAM-SPEC-INT-014-HglSourceCompilesReproducibly/HglSourceCompilesReproducibly.spec-0.0.2.md)
- [HAM-SPEC-INT-015](specifications/HAM-SPEC-INT-015-StandardWasmModuleValidationAndSandbox/StandardWasmModuleValidationAndSandbox.spec-0.0.2.md)
- [HAM-SPEC-INT-016](specifications/HAM-SPEC-INT-016-CanonicalArchiveAndManifestRoundTrip/CanonicalArchiveAndManifestRoundTrip.spec-0.0.2.md)
- [HAM-SPEC-INT-017](specifications/HAM-SPEC-INT-017-NativePersistentInstallAndOfflineBrowserImport/NativePersistentInstallAndOfflineBrowserImport.spec-0.0.2.md)
- [HAM-SPEC-INT-036](specifications/HAM-SPEC-INT-036-RuntimeDerivedAbiAndCapabilityProfile/RuntimeDerivedAbiAndCapabilityProfile.spec-0.0.2.md)
- [HAM-SPEC-INT-048](specifications/HAM-SPEC-INT-048-FirstHglCartridgeMatchesDirectHost/FirstHglCartridgeMatchesDirectHost.spec-0.0.2.md)
- [HAM-SPEC-INT-049](specifications/HAM-SPEC-INT-049-BoundedHostDerivedWasmCache/BoundedHostDerivedWasmCache.spec-0.0.2.md)

Explicit execution prerequisites (in addition to approved wave and own scope):
- None additional.

Inherited cross-references (impact/trace, not primary ownership or execution order):
- None.

## Regression and evidence

Run this node own suite and enrolled child/dependency suites; unique expected case/vector/revision/build/target/fixture leaf per qualification run counted once; shared references deduplicate, repeated/unexpected executions block and retries remain separate work evidence (SPEC-029). Required missing/failed/blocked/NOT RUN evidence prevents acceptance. Record actual output, UTC, source/build/profile/policy/tool/fixture/target hashes, run/attempt, reviewer and raw evidence; verification and intended-use validation separate. Conditional/deferred scope is not required for alpha unless separately approved and enrolled. No test was executed; implementation remains BLOCKED pending tool and isolation qualification.
