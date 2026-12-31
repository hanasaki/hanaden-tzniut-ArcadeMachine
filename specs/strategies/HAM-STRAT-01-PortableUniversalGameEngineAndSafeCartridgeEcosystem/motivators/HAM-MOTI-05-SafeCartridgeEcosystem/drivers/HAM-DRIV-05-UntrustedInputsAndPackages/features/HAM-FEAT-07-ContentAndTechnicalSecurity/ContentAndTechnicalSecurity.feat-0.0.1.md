# HAM-FEAT-07 - content and technical security

Class: feat
Version: 0.0.1
Status: recovered draft; tests NOT RUN.

## Contract

content and technical security: scan 07.1, rating/rights/Tzniut 07.2, trust/signature/review 07.3.

## Recovery scope

Current product: Arcade Machine, browser application. Native, CLI and VS Code requirements retained here are historical options pending scope resolution. Physical ownership is proposed because the source supplies cross-cutting relationships.

## Embedded acceptance suite

| Case | Input and action | Expected output | Verification | Validation | Status |
|---|---|---|---|---|---|
| HAM-FEAT-07-POS | Qualified browser game build, admitted original cartridge and saved replay; Exercise each owned atomic specification with its positive fixture: Compile and load independently gate reviewed exact assets; Ratings, provenance and license visible; Bounded extraction/decompression. | Exercise each owned atomic specification with its positive fixture: Compile and load independently gate reviewed exact assets; Ratings, provenance and license visible; Bounded extraction/decompression. | Retain build digest, actual outcome and comparison with this oracle. | Confirm the player or maintainer can complete this node's stated goal. | NOT RUN |
| HAM-FEAT-07-NEG | Same build and controlled failure fixture; Repeat with the recorded negative fixtures: Batch omission or altered hash cannot bypass; Unknown/unapproved content fails closed; Traversal, symlink, archive bombs rejected. | Failure remains observable and the required acceptance condition does not pass. Preserve previous saved state. | Inspect expected diagnostic, denied action or failed suite and its evidence. | Intended user can identify the failure and available recovery action. | NOT RUN |

## Regression and evidence

Run this node's own suite and the suites of its children and explicit dependencies. Deduplicate by execution identity. Missing required evidence leaves the node unqualified. Record actual output, exact build, browser, fixture digest and evidence link. Verification and validation are separate results.

## Trace links

Parent: [HAM-DRIV-05](../../UntrustedInputsAndPackages.driv-0.0.1.md).

- [HAM-SPEC-INT-018](specifications/HAM-SPEC-INT-018-CompileAndLoadIndependentlyGateReviewedExactAssets/CompileAndLoadIndependentlyGateReviewedExactAssets.spec-0.0.1.md)
- [HAM-SPEC-INT-019](specifications/HAM-SPEC-INT-019-RatingsProvenanceAndLicenseVisible/RatingsProvenanceAndLicenseVisible.spec-0.0.1.md)
- [HAM-SPEC-INT-020](specifications/HAM-SPEC-INT-020-BoundedExtractionDecompression/BoundedExtractionDecompression.spec-0.0.1.md)

Source: recovered spec/engineering.md, sections 1, 2 and 16. Existing IDs retained.

## Feature integration acceptance

Install a pinned browser release with an admitted original cartridge. Execute each linked atomic scenario through the browser entry point, then reload and verify the resulting state and visible diagnostics. Combine one normal operation with one child failure to test recovery at the feature boundary. Pass only when this feature suite and every required child result have recorded verification and player/maintainer validation evidence. Historical editor/native child targets remain deferred. Record actual output, release/browser versions, fixtures, run ID and evidence URI.
