# HAM-STRAT-04 - Continuously verified game engineering

Class: strat
Version: 0.0.1
Status: recovered draft; tests NOT RUN.

## Contract

Qualify integrated player workflows in addition to each component contract.

## Recovery scope

Current product: Arcade Machine, browser application. Native, CLI and VS Code delivery are deferred historical options. This suite qualifies the web release. Physical ownership is proposed because the source supplies cross-cutting relationships.

## Embedded acceptance suite

Fixture requirements: a candidate browser build identified by digest, the supported-browser matrix, exact cartridge manifest/source, an initial saved-state snapshot and a recorded logical input stream. This suite owns its acceptance decision at the strat level.

| Case | Input and action | Expected output | Verification | Validation | Status |
|---|---|---|---|---|---|
| HAM-STRAT-04-POS | Complete fixture. Run linked component suites and the full install-launch-play-save-resume browser scenario. | Each required component and integration case has actual passing evidence for the same candidate build. | Capture actual output, build/browser identities and checkpoint or diagnostic comparisons. | Observe the player or maintainer completing this stated goal without undocumented intervention. | NOT RUN |
| HAM-STRAT-04-NEG | Controlled failure fixture. Supply passing component results but force the save-resume integration to fail. | The parent suite fails and identifies the integration failure without changing child results. | Check exact affected resource, failure status, state preservation and failed parent acceptance where required. | The intended user understands the failure and can choose the documented recovery path. | NOT RUN |

## Regression and evidence

Run this node's own suite and the suites of its children and explicit dependencies. Deduplicate by execution identity. Missing required evidence leaves the node unqualified. Record actual output, exact build, browser, fixture digest and evidence link. Verification and validation are separate results.

## Trace links

- [HAM-MOTI-07](motivators/HAM-MOTI-07-VerifyComposition/VerifyComposition.moti-0.0.1.md)
- [HAM-MOTI-08](motivators/HAM-MOTI-08-GovernedWorkforce/GovernedWorkforce.moti-0.0.1.md)

Source: recovered spec/engineering.md, sections 1, 2 and 16. Existing IDs retained.
