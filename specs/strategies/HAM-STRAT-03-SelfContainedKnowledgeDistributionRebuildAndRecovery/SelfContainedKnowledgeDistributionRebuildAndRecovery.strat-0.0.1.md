# HAM-STRAT-03 - Self-contained knowledge, distribution, rebuild and recovery.

Class: strat
Version: 0.0.1
Status: recovered draft; tests NOT RUN.

## Contract

Recover source, requirements and game state from a self-contained export with verifiable provenance.

## Recovery scope

Current product: Arcade Machine, browser application. Native, CLI and VS Code delivery are deferred historical options. This suite qualifies the web release. Physical ownership is proposed because the source supplies cross-cutting relationships.

## Embedded acceptance suite

Fixture requirements: a candidate browser build identified by digest, the supported-browser matrix, exact cartridge manifest/source, an initial saved-state snapshot and a recorded logical input stream. This suite owns its acceptance decision at the strat level.

| Case | Input and action | Expected output | Verification | Validation | Status |
|---|---|---|---|---|---|
| HAM-STRAT-03-POS | Complete fixture. Export the game sources, schemas, cartridge source and replay; reconstruct in a clean offline directory. | The reconstructed inventory and replay checkpoints match the manifest and both recorded digests. | Capture actual output, build/browser identities and checkpoint or diagnostic comparisons. | Observe the player or maintainer completing this stated goal without undocumented intervention. | NOT RUN |
| HAM-STRAT-03-NEG | Controlled failure fixture. Alter one exported file or omit its schema. | Verification identifies the affected file and prevents a complete-recovery claim. | Check exact affected resource, failure status, state preservation and failed parent acceptance where required. | The intended user understands the failure and can choose the documented recovery path. | NOT RUN |

## Regression and evidence

Run this node's own suite and the suites of its children and explicit dependencies. Deduplicate by execution identity. Missing required evidence leaves the node unqualified. Record actual output, exact build, browser, fixture digest and evidence link. Verification and validation are separate results.

## Trace links

- [HAM-MOTI-06](motivators/HAM-MOTI-06-Reproducibility/Reproducibility.moti-0.0.1.md)

Source: recovered spec/engineering.md, sections 1, 2 and 16. Existing IDs retained.
