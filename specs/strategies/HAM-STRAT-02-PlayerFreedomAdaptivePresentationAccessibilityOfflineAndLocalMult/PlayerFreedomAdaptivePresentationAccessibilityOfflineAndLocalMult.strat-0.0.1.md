# HAM-STRAT-02 - Player freedom, adaptive presentation, accessibility, offline and local multiplayer.

Class: strat
Version: 0.0.1
Status: recovered draft; tests NOT RUN.

## Contract

Expose usable equivalent controls and audible feedback on supported player devices.

## Recovery scope

Current product: Arcade Machine, browser application. Native, CLI and VS Code delivery are deferred historical options. This suite qualifies the web release. Physical ownership is proposed because the source supplies cross-cutting relationships.

## Embedded acceptance suite

Fixture requirements: a candidate browser build identified by digest, the supported-browser matrix, exact cartridge manifest/source, an initial saved-state snapshot and a recorded logical input stream. This suite owns its acceptance decision at the strat level.

| Case | Input and action | Expected output | Verification | Validation | Status |
|---|---|---|---|---|---|
| HAM-STRAT-02-POS | Complete fixture. Map keyboard and touch actions, resize landscape and portrait, then request the audio probe by user gesture. | Equivalent logical actions occur, controls remain reachable, gameplay fits the safe area, and the probe is audible when enabled. | Capture actual output, build/browser identities and checkpoint or diagnostic comparisons. | Observe the player or maintainer completing this stated goal without undocumented intervention. | NOT RUN |
| HAM-STRAT-02-NEG | Controlled failure fixture. Disconnect the active controller and block audio permission. | Release held actions, offer reachable alternative controls and an audio recovery action, and retain playable state. | Check exact affected resource, failure status, state preservation and failed parent acceptance where required. | The intended user understands the failure and can choose the documented recovery path. | NOT RUN |

## Regression and evidence

Run this node's own suite and the suites of its children and explicit dependencies. Deduplicate by execution identity. Missing required evidence leaves the node unqualified. Record actual output, exact build, browser, fixture digest and evidence link. Verification and validation are separate results.

## Trace links

- [HAM-MOTI-02](motivators/HAM-MOTI-02-SeamlessTransitions/SeamlessTransitions.moti-0.0.1.md)
- [HAM-MOTI-03](motivators/HAM-MOTI-03-PlayerControlAndInclusion/PlayerControlAndInclusion.moti-0.0.1.md)
- [HAM-MOTI-04](motivators/HAM-MOTI-04-LocalResilience/LocalResilience.moti-0.0.1.md)

Source: recovered spec/engineering.md, sections 1, 2 and 16. Existing IDs retained.
