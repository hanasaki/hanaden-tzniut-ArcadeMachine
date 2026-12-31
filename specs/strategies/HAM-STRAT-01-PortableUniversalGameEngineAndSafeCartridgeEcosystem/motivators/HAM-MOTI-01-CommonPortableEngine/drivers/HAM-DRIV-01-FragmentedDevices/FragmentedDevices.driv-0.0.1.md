# HAM-DRIV-01 - fragmented devices

Class: driv
Version: 0.0.1
Status: recovered draft; tests NOT RUN.

## Contract

Run one admitted cartridge consistently across supported browser and device combinations.

## Recovery scope

Current product: Arcade Machine, browser application. Native, CLI and VS Code delivery are deferred historical options. This suite qualifies the web release. Physical ownership is proposed because the source supplies cross-cutting relationships.

## Embedded acceptance suite

Fixture requirements: a candidate browser build identified by digest, the supported-browser matrix, exact cartridge manifest/source, an initial saved-state snapshot and a recorded logical input stream. This suite owns its acceptance decision at the driv level.

| Case | Input and action | Expected output | Verification | Validation | Status |
|---|---|---|---|---|---|
| HAM-DRIV-01-POS | Complete fixture. Replay the same seed and logical action stream on each qualified browser. | Canonical state digests match at every checkpoint and all required actions remain available. | Capture actual output, build/browser identities and checkpoint or diagnostic comparisons. | Observe the player or maintainer completing this stated goal without undocumented intervention. | NOT RUN |
| HAM-DRIV-01-NEG | Controlled failure fixture. Open the game in a browser missing a required capability. | Display the missing capability and block affected play before changing saved state. | Check exact affected resource, failure status, state preservation and failed parent acceptance where required. | The intended user understands the failure and can choose the documented recovery path. | NOT RUN |

## Regression and evidence

Run this node's own suite and the suites of its children and explicit dependencies. Deduplicate by execution identity. Missing required evidence leaves the node unqualified. Record actual output, exact build, browser, fixture digest and evidence link. Verification and validation are separate results.

## Trace links

Parent: [HAM-MOTI-01](../../CommonPortableEngine.moti-0.0.1.md).

- [HAM-FEAT-01](features/HAM-FEAT-01-UniversalCabinet/UniversalCabinet.feat-0.0.1.md)
- [HAM-FEAT-11](../../../../../HAM-STRAT-05-ContentRightsSoftwareAndGameStateIntegrity/motivators/HAM-MOTI-10-DistributionCompatibility/drivers/HAM-DRIV-10-PlatformRestrictions/features/HAM-FEAT-11-PlatformDistributionAndReleasePolicy/PlatformDistributionAndReleasePolicy.feat-0.0.1.md)

Source: recovered spec/engineering.md, sections 1, 2 and 16. Existing IDs retained.
