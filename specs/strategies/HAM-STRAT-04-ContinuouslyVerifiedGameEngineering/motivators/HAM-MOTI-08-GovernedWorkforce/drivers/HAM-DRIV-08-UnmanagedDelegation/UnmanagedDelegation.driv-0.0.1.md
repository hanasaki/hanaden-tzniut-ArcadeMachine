# HAM-DRIV-08 - unmanaged delegation

Class: driv
Version: 0.0.1
Status: recovered draft; tests NOT RUN.

## Contract

Bound delegated game engineering by scope, reproducible artifacts and independent review.

## Recovery scope

Current product: Arcade Machine, browser application. Native, CLI and VS Code delivery are deferred historical options. This suite qualifies the web release. Physical ownership is proposed because the source supplies cross-cutting relationships.

## Embedded acceptance suite

Fixture requirements: a candidate browser build identified by digest, the supported-browser matrix, exact cartridge manifest/source, an initial saved-state snapshot and a recorded logical input stream. This suite owns its acceptance decision at the driv level.

| Case | Input and action | Expected output | Verification | Validation | Status |
|---|---|---|---|---|---|
| HAM-DRIV-08-POS | Complete fixture. Assign a documented game change with fixed source base, allowed files and acceptance tests; reconstruct its result independently. | Only allowed files change, reconstruction matches the candidate, and an independent review records the acceptance decision. | Capture actual output, build/browser identities and checkpoint or diagnostic comparisons. | Observe the player or maintainer completing this stated goal without undocumented intervention. | NOT RUN |
| HAM-DRIV-08-NEG | Controlled failure fixture. Return an out-of-scope change or claim tests passed without run evidence. | Review blocks acceptance, identifies the scope or evidence gap and retains the task as unresolved. | Check exact affected resource, failure status, state preservation and failed parent acceptance where required. | The intended user understands the failure and can choose the documented recovery path. | NOT RUN |

## Regression and evidence

Run this node's own suite and the suites of its children and explicit dependencies. Deduplicate by execution identity. Missing required evidence leaves the node unqualified. Record actual output, exact build, browser, fixture digest and evidence link. Verification and validation are separate results.

## Trace links

Parent: [HAM-MOTI-08](../../GovernedWorkforce.moti-0.0.1.md).

- [HAM-FEAT-10](../../../HAM-MOTI-07-VerifyComposition/drivers/HAM-DRIV-07-PassingPartsMayFailTogether/features/HAM-FEAT-10-EngineeringProcess/EngineeringProcess.feat-0.0.1.md)

Source: recovered spec/engineering.md, sections 1, 2 and 16. Existing IDs retained.
