# HAM-MOTI-10 - distribution compatibility

Class: moti
Version: 0.0.1
Status: recovered draft; tests NOT RUN.

## Contract

Declare and verify the browser capabilities and offline installation path for each supported target.

## Recovery scope

Current product: Arcade Machine, browser application. Native, CLI and VS Code delivery are deferred historical options. This suite qualifies the web release. Physical ownership is proposed because the source supplies cross-cutting relationships.

## Embedded acceptance suite

Fixture requirements: a candidate browser build identified by digest, the supported-browser matrix, exact cartridge manifest/source, an initial saved-state snapshot and a recorded logical input stream. This suite owns its acceptance decision at the moti level.

| Case | Input and action | Expected output | Verification | Validation | Status |
|---|---|---|---|---|---|
| HAM-MOTI-10-POS | Complete fixture. Run installation and offline launch through each entry in the supported-browser matrix. | Each advertised entry completes its installation and offline-play checks with a recorded browser version. | Capture actual output, build/browser identities and checkpoint or diagnostic comparisons. | Observe the player or maintainer completing this stated goal without undocumented intervention. | NOT RUN |
| HAM-MOTI-10-NEG | Controlled failure fixture. Exercise an unsupported platform capability or storage-quota failure. | Present an explicit unsupported or storage-recovery result and preserve existing installations and saves. | Check exact affected resource, failure status, state preservation and failed parent acceptance where required. | The intended user understands the failure and can choose the documented recovery path. | NOT RUN |

## Regression and evidence

Run this node's own suite and the suites of its children and explicit dependencies. Deduplicate by execution identity. Missing required evidence leaves the node unqualified. Record actual output, exact build, browser, fixture digest and evidence link. Verification and validation are separate results.

## Trace links

Parent: [HAM-STRAT-05](../../ContentRightsSoftwareAndGameStateIntegrity.strat-0.0.1.md).

- [HAM-DRIV-10](drivers/HAM-DRIV-10-PlatformRestrictions/PlatformRestrictions.driv-0.0.1.md)

Source: recovered spec/engineering.md, sections 1, 2 and 16. Existing IDs retained.
