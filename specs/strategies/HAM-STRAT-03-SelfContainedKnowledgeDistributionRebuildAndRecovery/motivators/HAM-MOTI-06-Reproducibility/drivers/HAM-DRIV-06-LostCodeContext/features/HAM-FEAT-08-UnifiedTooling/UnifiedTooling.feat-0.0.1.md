# HAM-FEAT-08 - unified tooling

Class: feat
Version: 0.0.1
Status: recovered draft; tests NOT RUN.

## Contract

unified tooling: one CLI 08.1, Studio 08.2, source debugging/VS Code 08.3, fsck/repair 08.4.

## Recovery scope

Current product: Arcade Machine, browser application. Native, CLI and VS Code requirements retained here are historical options pending scope resolution. Physical ownership is proposed because the source supplies cross-cutting relationships.

## Embedded acceptance suite

| Case | Input and action | Expected output | Verification | Validation | Status |
|---|---|---|---|---|---|
| HAM-FEAT-08-POS | Qualified browser game build, admitted original cartridge and saved replay; Exercise each owned atomic specification with its positive fixture: Every CLI command provides full help and schema; Debug current actual runtime across targets; fsck is read-only and repair writes separate candidate; Thin IDE package and compatible CLI start; Standalone target VSIX (if approved) boots offline. | Exercise each owned atomic specification with its positive fixture: Every CLI command provides full help and schema; Debug current actual runtime across targets; fsck is read-only and repair writes separate candidate; Thin IDE package and compatible CLI start; Standalone target VSIX (if approved) boots offline. | Retain build digest, actual outcome and comparison with this oracle. | Confirm the player or maintainer can complete this node's stated goal. | NOT RUN |
| HAM-FEAT-08-NEG | Same build and controlled failure fixture; Repeat with the recorded negative fixtures: Invalid options usage error; no writes; Wrong protocol/version cannot attach silently; Original unchanged on failure; Version mismatch reported; no implicit download; Wrong platform fails before execution. | Failure remains observable and the required acceptance condition does not pass. Preserve previous saved state. | Inspect expected diagnostic, denied action or failed suite and its evidence. | Intended user can identify the failure and available recovery action. | NOT RUN |

## Regression and evidence

Run this node's own suite and the suites of its children and explicit dependencies. Deduplicate by execution identity. Missing required evidence leaves the node unqualified. Record actual output, exact build, browser, fixture digest and evidence link. Verification and validation are separate results.

## Trace links

Parent: [HAM-DRIV-06](../../LostCodeContext.driv-0.0.1.md).

- [HAM-SPEC-INT-021](specifications/HAM-SPEC-INT-021-EveryCliCommandProvidesFullHelpAndSchema/EveryCliCommandProvidesFullHelpAndSchema.spec-0.0.1.md)
- [HAM-SPEC-INT-022](specifications/HAM-SPEC-INT-022-DebugCurrentActualRuntimeAcrossTargets/DebugCurrentActualRuntimeAcrossTargets.spec-0.0.1.md)
- [HAM-SPEC-INT-023](specifications/HAM-SPEC-INT-023-FsckIsReadOnlyAndRepairWritesSeparateCandidate/FsckIsReadOnlyAndRepairWritesSeparateCandidate.spec-0.0.1.md)
- [HAM-SPEC-INT-024](specifications/HAM-SPEC-INT-024-ThinIdePackageAndCompatibleCliStart/ThinIdePackageAndCompatibleCliStart.spec-0.0.1.md)
- [HAM-SPEC-INT-025](specifications/HAM-SPEC-INT-025-StandaloneTargetVsixIfApprovedBootsOffline/StandaloneTargetVsixIfApprovedBootsOffline.spec-0.0.1.md)

Source: recovered spec/engineering.md, sections 1, 2 and 16. Existing IDs retained.

## Feature integration acceptance

Install a pinned browser release with an admitted original cartridge. Execute each linked atomic scenario through the browser entry point, then reload and verify the resulting state and visible diagnostics. Combine one normal operation with one child failure to test recovery at the feature boundary. Pass only when this feature suite and every required child result have recorded verification and player/maintainer validation evidence. Historical editor/native child targets remain deferred. Record actual output, release/browser versions, fixtures, run ID and evidence URI.
