# HAM-FEAT-04 - Cabinet session

Copyright 2026 Frederick Bloom. AGPL-3.0-only.

Class: feat
Version: 0.0.2
Status: active 0.0.2 design contract; qualification NOT RUN.
Scope: Alpha.

## Contract

Gameplay-first HUD, on-demand settings, catalog and ordered search, transactional scores/settings/save/replay, idle demo and offline help.

Design trace seeds: REC-T09 REC-T09a REC-T09b REC-T21 REC-T23 REC-T25. Exact limits, fixture values and feature enrollment not yet approved remain explicit prerequisites, not invented results.

Reconciles existing 0.0.1 ID and its two existing case IDs. Prior title: HAM-FEAT-04 - cabinet/session. Historical path retained in Git history; 0.0.2 supersedes active revision.

## Embedded acceptance suite

| Case | Input and action | Expected output | Verification | Validation | Status |
|---|---|---|---|---|---|
| HAM-FEAT-04-POS | Select admitted game, alter permitted setting, offline resume/help. | Correct catalog/revision/replay; settings initially hidden. | Independent reviewer checks composed evidence and exact expected result, plus own case distinct from enrolled child/dependency runs. | Independent player or maintainer exercises the stated positive use case and confirms actual outcome, not only a log. | NOT RUN |
| HAM-FEAT-04-NEG | Conflicting identity, denied option or failed write. | No implicit execution/install; old state intact. | Independent reviewer checks composed evidence and exact expected result, plus own case distinct from enrolled child/dependency runs. | Independent intended user observes safe denial or failure, preserved state/artifact as applicable and actionable recovery. | NOT RUN |
| HAM-FEAT-04-EDGE | Invalid player/lives combination or empty result. | Explicit denial/empty, no mutation. | Independent reviewer checks composed evidence and exact expected result, plus own case distinct from enrolled child/dependency runs. | Independent intended user exercises the named boundary and observes documented result and limitation. | NOT RUN |

## Trace links

Primary parent: [HAM-DRIV-04](../../ServiceNetworkLoss.driv-0.0.2.md).

Owned children:
- [HAM-SPEC-INT-009](specifications/HAM-SPEC-INT-009-LiveDifficultyChangesAtValidBoundary/LiveDifficultyChangesAtValidBoundary.spec-0.0.2.md)
- [HAM-SPEC-INT-010](specifications/HAM-SPEC-INT-010-UserAddsLivesAndAssistedScoreIsDistinguished/UserAddsLivesAndAssistedScoreIsDistinguished.spec-0.0.2.md)
- [HAM-SPEC-INT-011](specifications/HAM-SPEC-INT-011-CatalogFiltersByDateSemverTypeRating/CatalogFiltersByDateSemverTypeRating.spec-0.0.2.md)
- [HAM-SPEC-INT-012](specifications/HAM-SPEC-INT-012-IdleDemoAndContextualHelp/IdleDemoAndContextualHelp.spec-0.0.2.md)
- [HAM-SPEC-INT-037](specifications/HAM-SPEC-INT-037-DurableScopedSettings/DurableScopedSettings.spec-0.0.2.md)
- [HAM-SPEC-INT-038](specifications/HAM-SPEC-INT-038-GameplayFirstOnDemandSettings/GameplayFirstOnDemandSettings.spec-0.0.2.md)
- [HAM-SPEC-INT-039](specifications/HAM-SPEC-INT-039-OrderedConfigurableCartridgeRoots/OrderedConfigurableCartridgeRoots.spec-0.0.2.md)

Explicit execution prerequisites (in addition to approved wave and own scope):
- None additional.

Inherited cross-references (impact/trace, not primary ownership or execution order):
- None.

## Regression and evidence

Run this node own suite and enrolled child/dependency suites; unique expected case/vector/revision/build/target/fixture leaf per qualification run counted once; shared references deduplicate, repeated/unexpected executions block and retries remain separate work evidence (SPEC-029). Required missing/failed/blocked/NOT RUN evidence prevents acceptance. Record actual output, UTC, source/build/profile/policy/tool/fixture/target hashes, run/attempt, reviewer and raw evidence; verification and intended-use validation separate. Conditional/deferred scope is not required for alpha unless separately approved and enrolled. No test was executed; implementation remains BLOCKED pending tool and isolation qualification.
