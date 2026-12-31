# HAM-SPEC-INT-021 - Every exposed browser Studio action provides parameter help and schema; historical CLI surface remains deferred

Class: spec
Version: 0.0.1
Status: recovered draft; tests NOT RUN.

## Contract

Every exposed browser Studio action provides parameter help and schema; historical CLI surface remains deferred

## Recovery scope

Current product: Arcade Machine, browser application. Native, CLI and VS Code requirements retained here are historical options pending scope resolution. Physical ownership is proposed because the source supplies cross-cutting relationships.

## Embedded acceptance suite

| Case | Input and action | Expected output | Verification | Validation | Status |
|---|---|---|---|---|---|
| HAM-SPEC-INT-021-POS | Open browser Studio help for each exposed action and inspect parameter/schema documentation | Every exposed browser Studio action provides parameter help and schema; historical CLI surface remains deferred | Compare captured browser trace/state/diagnostic with the expected result. Retain release digest, fixture digest and run ID. | Confirm the player or maintainer can complete this node's stated goal. | NOT RUN |
| HAM-SPEC-INT-021-NEG | Repeat the named workflow with the explicit failure fixture: Invalid options usage error; no writes | Invalid options usage error; no writes. Record the rejection before any affected persistent state becomes current. | Inspect expected diagnostic, denied action or failed suite and its evidence. | Intended user can identify the failure and available recovery action. | NOT RUN |

## Regression and evidence

Run this node's own suite and the suites of its children and explicit dependencies. Deduplicate by execution identity. Missing required evidence leaves the node unqualified. Record actual output, exact build, browser, fixture digest and evidence link. Verification and validation are separate results.

## Trace links

Parent: [HAM-FEAT-08](../../UnifiedTooling.feat-0.0.1.md).

Source: recovered spec/engineering.md, sections 1, 2 and 16. Existing IDs retained.

## Execution evidence fields

Record browser/version, release digest, fixture digest, actual output, verification result, validation result and evidence URI for each case. The authored cases begin NOT RUN.
