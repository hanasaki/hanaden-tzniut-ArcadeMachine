# HAM-DRIV-09 - untracked/proprietary forks

Class: driv
Version: 0.0.1
Status: recovered draft; tests NOT RUN.

## Contract

Distribute the browser game with attributable source, licensing and independent hosting instructions.

## Recovery scope

Current product: Arcade Machine, browser application. Native, CLI and VS Code delivery are deferred historical options. This suite qualifies the web release. Physical ownership is proposed because the source supplies cross-cutting relationships.

## Embedded acceptance suite

Fixture requirements: a candidate browser build identified by digest, the supported-browser matrix, exact cartridge manifest/source, an initial saved-state snapshot and a recorded logical input stream. This suite owns its acceptance decision at the driv level.

| Case | Input and action | Expected output | Verification | Validation | Status |
|---|---|---|---|---|---|
| HAM-DRIV-09-POS | Complete fixture. Prepare a release and follow its source, license and self-hosting links from a clean browser. | Required notices and corresponding source are available and the documented static hosting procedure serves the game. | Capture actual output, build/browser identities and checkpoint or diagnostic comparisons. | Observe the player or maintainer completing this stated goal without undocumented intervention. | NOT RUN |
| HAM-DRIV-09-NEG | Controlled failure fixture. Remove a required notice or break the corresponding-source link. | Rights review fails and identifies the missing notice or source before release approval. | Check exact affected resource, failure status, state preservation and failed parent acceptance where required. | The intended user understands the failure and can choose the documented recovery path. | NOT RUN |

## Regression and evidence

Run this node's own suite and the suites of its children and explicit dependencies. Deduplicate by execution identity. Missing required evidence leaves the node unqualified. Record actual output, exact build, browser, fixture digest and evidence link. Verification and validation are separate results.

## Trace links

Parent: [HAM-MOTI-09](../../DurableStewardship.moti-0.0.1.md).

- [HAM-FEAT-06](../../../../../HAM-STRAT-01-PortableUniversalGameEngineAndSafeCartridgeEcosystem/motivators/HAM-MOTI-05-SafeCartridgeEcosystem/drivers/HAM-DRIV-05-UntrustedInputsAndPackages/features/HAM-FEAT-06-CartridgesAndHgl/CartridgesAndHgl.feat-0.0.1.md)
- [HAM-FEAT-07](../../../../../HAM-STRAT-01-PortableUniversalGameEngineAndSafeCartridgeEcosystem/motivators/HAM-MOTI-05-SafeCartridgeEcosystem/drivers/HAM-DRIV-05-UntrustedInputsAndPackages/features/HAM-FEAT-07-ContentAndTechnicalSecurity/ContentAndTechnicalSecurity.feat-0.0.1.md)
- [HAM-FEAT-09](../../../../../HAM-STRAT-03-SelfContainedKnowledgeDistributionRebuildAndRecovery/motivators/HAM-MOTI-06-Reproducibility/drivers/HAM-DRIV-06-LostCodeContext/features/HAM-FEAT-09-SelfExport/SelfExport.feat-0.0.1.md)

Source: recovered spec/engineering.md, sections 1, 2 and 16. Existing IDs retained.
