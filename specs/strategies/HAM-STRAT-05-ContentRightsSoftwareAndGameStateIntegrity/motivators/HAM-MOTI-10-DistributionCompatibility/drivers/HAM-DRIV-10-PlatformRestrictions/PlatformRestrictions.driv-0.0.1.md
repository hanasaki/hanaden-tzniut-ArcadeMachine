# HAM-DRIV-10 - platform restrictions

Class: driv
Version: 0.0.1
Status: recovered draft; tests NOT RUN.

## Contract

Declare and verify the browser capabilities and offline installation path for each supported target.

## Recovery scope

Current product: Arcade Machine, browser application. Native, CLI and VS Code delivery are deferred historical options. This suite qualifies the web release. Physical ownership is proposed because the source supplies cross-cutting relationships.

## Embedded acceptance suite

Fixture requirements: a candidate browser build identified by digest, the supported-browser matrix, exact cartridge manifest/source, an initial saved-state snapshot and a recorded logical input stream. This suite owns its acceptance decision at the driv level.

| Case | Input and action | Expected output | Verification | Validation | Status |
|---|---|---|---|---|---|
| HAM-DRIV-10-POS | Complete fixture. Run installation and offline launch through each entry in the supported-browser matrix. | Each advertised entry completes its installation and offline-play checks with a recorded browser version. | Capture actual output, build/browser identities and checkpoint or diagnostic comparisons. | Observe the player or maintainer completing this stated goal without undocumented intervention. | NOT RUN |
| HAM-DRIV-10-NEG | Controlled failure fixture. Exercise an unsupported platform capability or storage-quota failure. | Present an explicit unsupported or storage-recovery result and preserve existing installations and saves. | Check exact affected resource, failure status, state preservation and failed parent acceptance where required. | The intended user understands the failure and can choose the documented recovery path. | NOT RUN |

## Regression and evidence

Run this node's own suite and the suites of its children and explicit dependencies. Deduplicate by execution identity. Missing required evidence leaves the node unqualified. Record actual output, exact build, browser, fixture digest and evidence link. Verification and validation are separate results.

## Trace links

Parent: [HAM-MOTI-10](../../DistributionCompatibility.moti-0.0.1.md).

- [HAM-FEAT-11](features/HAM-FEAT-11-PlatformDistributionAndReleasePolicy/PlatformDistributionAndReleasePolicy.feat-0.0.1.md)
- [HAM-FEAT-01](../../../../../HAM-STRAT-01-PortableUniversalGameEngineAndSafeCartridgeEcosystem/motivators/HAM-MOTI-01-CommonPortableEngine/drivers/HAM-DRIV-01-FragmentedDevices/features/HAM-FEAT-01-UniversalCabinet/UniversalCabinet.feat-0.0.1.md)
- [HAM-FEAT-06](../../../../../HAM-STRAT-01-PortableUniversalGameEngineAndSafeCartridgeEcosystem/motivators/HAM-MOTI-05-SafeCartridgeEcosystem/drivers/HAM-DRIV-05-UntrustedInputsAndPackages/features/HAM-FEAT-06-CartridgesAndHgl/CartridgesAndHgl.feat-0.0.1.md)
- [HAM-FEAT-07](../../../../../HAM-STRAT-01-PortableUniversalGameEngineAndSafeCartridgeEcosystem/motivators/HAM-MOTI-05-SafeCartridgeEcosystem/drivers/HAM-DRIV-05-UntrustedInputsAndPackages/features/HAM-FEAT-07-ContentAndTechnicalSecurity/ContentAndTechnicalSecurity.feat-0.0.1.md)

Source: recovered spec/engineering.md, sections 1, 2 and 16. Existing IDs retained.
