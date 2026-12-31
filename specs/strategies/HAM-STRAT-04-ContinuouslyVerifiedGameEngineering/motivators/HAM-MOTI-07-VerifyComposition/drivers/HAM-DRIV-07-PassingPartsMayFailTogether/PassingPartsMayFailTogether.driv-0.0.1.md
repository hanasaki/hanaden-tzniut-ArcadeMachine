# HAM-DRIV-07 - passing parts may fail together

Class: driv
Version: 0.0.1
Status: recovered draft; tests NOT RUN.

## Contract

Qualify integrated player workflows in addition to each component contract.

## Recovery scope

Current product: Arcade Machine, browser application. Native, CLI and VS Code delivery are deferred historical options. This suite qualifies the web release. Physical ownership is proposed because the source supplies cross-cutting relationships.

## Embedded acceptance suite

Fixture requirements: a candidate browser build identified by digest, the supported-browser matrix, exact cartridge manifest/source, an initial saved-state snapshot and a recorded logical input stream. This suite owns its acceptance decision at the driv level.

| Case | Input and action | Expected output | Verification | Validation | Status |
|---|---|---|---|---|---|
| HAM-DRIV-07-POS | Complete fixture. Run linked component suites and the full install-launch-play-save-resume browser scenario. | Each required component and integration case has actual passing evidence for the same candidate build. | Capture actual output, build/browser identities and checkpoint or diagnostic comparisons. | Observe the player or maintainer completing this stated goal without undocumented intervention. | NOT RUN |
| HAM-DRIV-07-NEG | Controlled failure fixture. Supply passing component results but force the save-resume integration to fail. | The parent suite fails and identifies the integration failure without changing child results. | Check exact affected resource, failure status, state preservation and failed parent acceptance where required. | The intended user understands the failure and can choose the documented recovery path. | NOT RUN |

## Regression and evidence

Run this node's own suite and the suites of its children and explicit dependencies. Deduplicate by execution identity. Missing required evidence leaves the node unqualified. Record actual output, exact build, browser, fixture digest and evidence link. Verification and validation are separate results.

## Trace links

Parent: [HAM-MOTI-07](../../VerifyComposition.moti-0.0.1.md).

- [HAM-FEAT-10](features/HAM-FEAT-10-EngineeringProcess/EngineeringProcess.feat-0.0.1.md)
- [HAM-FEAT-01](../../../../../HAM-STRAT-01-PortableUniversalGameEngineAndSafeCartridgeEcosystem/motivators/HAM-MOTI-01-CommonPortableEngine/drivers/HAM-DRIV-01-FragmentedDevices/features/HAM-FEAT-01-UniversalCabinet/UniversalCabinet.feat-0.0.1.md)
- [HAM-FEAT-06](../../../../../HAM-STRAT-01-PortableUniversalGameEngineAndSafeCartridgeEcosystem/motivators/HAM-MOTI-05-SafeCartridgeEcosystem/drivers/HAM-DRIV-05-UntrustedInputsAndPackages/features/HAM-FEAT-06-CartridgesAndHgl/CartridgesAndHgl.feat-0.0.1.md)
- [HAM-FEAT-08](../../../../../HAM-STRAT-03-SelfContainedKnowledgeDistributionRebuildAndRecovery/motivators/HAM-MOTI-06-Reproducibility/drivers/HAM-DRIV-06-LostCodeContext/features/HAM-FEAT-08-UnifiedTooling/UnifiedTooling.feat-0.0.1.md)
- [HAM-FEAT-12](../../../../../HAM-STRAT-02-PlayerFreedomAdaptivePresentationAccessibilityOfflineAndLocalMult/motivators/HAM-MOTI-02-SeamlessTransitions/drivers/HAM-DRIV-02-SwitchesCorruptSessions/features/HAM-FEAT-12-OriginalCartridgePortfolio/OriginalCartridgePortfolio.feat-0.0.1.md)

Source: recovered spec/engineering.md, sections 1, 2 and 16. Existing IDs retained.
