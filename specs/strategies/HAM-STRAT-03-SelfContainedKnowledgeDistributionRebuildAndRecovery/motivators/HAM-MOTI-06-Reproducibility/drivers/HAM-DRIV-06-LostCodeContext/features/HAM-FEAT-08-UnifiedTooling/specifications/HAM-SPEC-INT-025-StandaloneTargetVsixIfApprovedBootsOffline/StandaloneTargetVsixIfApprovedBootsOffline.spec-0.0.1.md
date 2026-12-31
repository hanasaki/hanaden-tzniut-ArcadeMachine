# HAM-SPEC-INT-025 - Standalone target VSIX (if approved) boots offline

Class: spec
Version: 0.0.1
Status: historical target deferred from current web release; tests NOT RUN.

## Contract

This historical target is retained for traceability. Browser release acceptance excludes it pending an explicit target expansion.

Standalone target VSIX (if approved) boots offline

## Recovery scope

Current product: Arcade Machine, browser application. Native, CLI and VS Code requirements retained here are historical options pending scope resolution. Physical ownership is proposed because the source supplies cross-cutting relationships.

## Embedded acceptance suite

| Case | Input and action | Expected output | Verification | Validation | Status |
|---|---|---|---|---|---|
| HAM-SPEC-INT-025-POS | Historical standalone editor package fixture; current browser release excludes this target | Standalone target VSIX (if approved) boots offline | Compare captured browser trace/state/diagnostic with the expected result. Retain release digest, fixture digest and run ID. | Confirm the player or maintainer can complete this node's stated goal. | NOT RUN |
| HAM-SPEC-INT-025-NEG | Repeat the named workflow with the explicit failure fixture: Wrong platform fails before execution | Wrong platform fails before execution. Record the rejection before any affected persistent state becomes current. | Inspect expected diagnostic, denied action or failed suite and its evidence. | Intended user can identify the failure and available recovery action. | NOT RUN |

## Regression and evidence

Run this node's own suite and the suites of its children and explicit dependencies. Deduplicate by execution identity. Missing required evidence leaves the node unqualified. Record actual output, exact build, browser, fixture digest and evidence link. Verification and validation are separate results.

## Trace links

Parent: [HAM-FEAT-08](../../UnifiedTooling.feat-0.0.1.md).

Source: recovered spec/engineering.md, sections 1, 2 and 16. Existing IDs retained.

## Execution evidence fields

Record browser/version, release digest, fixture digest, actual output, verification result, validation result and evidence URI for each case. The authored cases begin NOT RUN.
