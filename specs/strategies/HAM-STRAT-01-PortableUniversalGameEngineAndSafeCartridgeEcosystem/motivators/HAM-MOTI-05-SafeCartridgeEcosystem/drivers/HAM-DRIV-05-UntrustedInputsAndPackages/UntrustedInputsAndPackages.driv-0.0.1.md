# HAM-DRIV-05 - untrusted inputs and packages

Class: driv
Version: 0.0.1
Status: recovered draft; tests NOT RUN.

## Contract

Admit only reviewed, structurally valid cartridge data within declared resource and access limits.

## Recovery scope

Current product: Arcade Machine, browser application. Native, CLI and VS Code delivery are deferred historical options. This suite qualifies the web release. Physical ownership is proposed because the source supplies cross-cutting relationships.

## Embedded acceptance suite

Fixture requirements: a candidate browser build identified by digest, the supported-browser matrix, exact cartridge manifest/source, an initial saved-state snapshot and a recorded logical input stream. This suite owns its acceptance decision at the driv level.

| Case | Input and action | Expected output | Verification | Validation | Status |
|---|---|---|---|---|---|
| HAM-DRIV-05-POS | Complete fixture. Load a lawful reviewed cartridge with a valid manifest and bounded game data. | Admission succeeds and execution stays within the declared capabilities and resource limits. | Capture actual output, build/browser identities and checkpoint or diagnostic comparisons. | Observe the player or maintainer completing this stated goal without undocumented intervention. | NOT RUN |
| HAM-DRIV-05-NEG | Controlled failure fixture. Submit a malformed archive with traversal paths or denied content. | Admission reports the offending entry, installs no ready cartridge and performs no access outside its storage boundary. | Check exact affected resource, failure status, state preservation and failed parent acceptance where required. | The intended user understands the failure and can choose the documented recovery path. | NOT RUN |

## Regression and evidence

Run this node's own suite and the suites of its children and explicit dependencies. Deduplicate by execution identity. Missing required evidence leaves the node unqualified. Record actual output, exact build, browser, fixture digest and evidence link. Verification and validation are separate results.

## Trace links

Parent: [HAM-MOTI-05](../../SafeCartridgeEcosystem.moti-0.0.1.md).

- [HAM-FEAT-06](features/HAM-FEAT-06-CartridgesAndHgl/CartridgesAndHgl.feat-0.0.1.md)
- [HAM-FEAT-07](features/HAM-FEAT-07-ContentAndTechnicalSecurity/ContentAndTechnicalSecurity.feat-0.0.1.md)
- [HAM-FEAT-08](../../../../../HAM-STRAT-03-SelfContainedKnowledgeDistributionRebuildAndRecovery/motivators/HAM-MOTI-06-Reproducibility/drivers/HAM-DRIV-06-LostCodeContext/features/HAM-FEAT-08-UnifiedTooling/UnifiedTooling.feat-0.0.1.md)

Source: recovered spec/engineering.md, sections 1, 2 and 16. Existing IDs retained.
