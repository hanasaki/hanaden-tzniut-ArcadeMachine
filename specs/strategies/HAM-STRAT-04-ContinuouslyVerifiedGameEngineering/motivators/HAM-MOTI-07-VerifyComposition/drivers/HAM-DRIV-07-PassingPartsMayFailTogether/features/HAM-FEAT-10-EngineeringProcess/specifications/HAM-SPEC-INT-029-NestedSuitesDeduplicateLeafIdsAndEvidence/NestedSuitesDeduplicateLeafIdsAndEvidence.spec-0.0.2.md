# HAM-SPEC-INT-029 - Recursive suites count distinct executions

Copyright 2026 Frederick Bloom. AGPL-3.0-only.

Class: spec
Version: 0.0.2
Status: active 0.0.2 design contract; qualification NOT RUN.
Scope: Alpha.

## Contract

Parent owns own suite, includes enrolled descendants and cross-dependency regressions, freezes unique expected leaves by case/vector/revision/build/target/fixture per qualification run; shared references deduplicate, repeated or unexpected executions block, attempts retained as work.

Design trace seeds: REC-T02. Exact limits, fixture values and feature enrollment not yet approved remain explicit prerequisites, not invented results.

Reconciles existing 0.0.1 ID and its two existing case IDs. Prior title: HAM-SPEC-INT-029 - Nested suites deduplicate leaf IDs and evidence. Historical path retained in Git history; 0.0.2 supersedes active revision.


## Qualification identity and aggregation

Adopt the pinned UTCRS qualification and RUN/TEST lifecycle contracts without creating a competing event format. See the exact originals under `docs/references/utcrs/main-0.0.1/engineering/qualification.md`, `engineering/architecture.md` and `projects/schema/impl/contract.md` beneath that root, and their pin and applicability register at `docs/references/EngineeringReferenceApplicability-0.0.2.md`. SDLC source suites and TDD lifecycle remain the authority for independent qualification.

Before execution freeze the expected leaf set for the qualified root: stable test-case/vector ID, exact spec revision/digest, product build, target and fixture digest. Each distinct expected leaf must have one conforming execution outcome in that logical qualification run. A shared reference to one actual execution is not another execution; a repeat execution must not masquerade as a second expected leaf. Preserve repeated or unexpected executions in the raw ledger, deny overlapping or malformed lifecycle and fail qualification even if each reported outcome is PASS. Retries are separately identified work/attempt records linked to the original leaf; a new qualified run has its own identity and complete evidence, not a cherry-picked final retry. Missing, SKIP, timeout, infrastructure failure, failed and passed are separate dispositions. Only qualified PASS counts toward release; none of the others is equivalent to PASS.

Illustrative audit fixture (labels symbolic): expected leaves A = vector V on native target, B = V on browser target, same frozen build/profile/fixture. A is referenced from two containing suites; A and B each execute once. Denominator=2; unique actual executions=2. If A executes twice in the same qualification run and both report PASS, denominator remains 2, unexpected multiplicity=1, root NOT QUALIFIED. If B never executes, denominator remains 2, missing=1; even one successful retry of A cannot supply B. Record actual run wall elapsed, e.g. 20 ms, separately from total worker work, e.g. A=12 ms plus B=16 ms =28 ms; no claim that sum is elapsed or that retry work disappears. Times illustrative, not measured.

Coverage report uses the union of distinct covered element identities for the same measured source revision and instrument definition, over the frozen denominator. No sum/average of child percentages, pooling builds or denominator reduction. Review the complete raw trace, build/config identity, independent verifier result and failed/blocked/omitted leaves before parent acceptance. Archive rejected attempts and evidence references without counting them as successful qualification.

## Embedded acceptance suite

| Case | Input and action | Expected output | Verification | Validation | Status |
|---|---|---|---|---|---|
| HAM-SPEC-INT-029-POS | Two nested references to same leaf execution, a different-target leaf and parent own suite. | Exact expected denominator and unique observations, complete evidence and qualified parent disposition. | Independent reviewer observes exact fixture/input, target/build, raw output/state/diagnostic and compares with expected; record run identity and evidence. | Independent maintainer exercises the governed workflow and observes expected outcome, limitations and audit; no product qualification inferred. | NOT RUN |
| HAM-SPEC-INT-029-NEG | Repeat a leaf, include unexpected ID, omit or block a required child, or conflict its result. | Root not qualified even if repeated execution passes; exact disposition and work ledger retained. | Independent reviewer observes exact fixture/input, target/build, raw output/state/diagnostic and compares with expected; record run identity and evidence. | Independent maintainer exercises the governed workflow and observes expected outcome, limitations and audit; no product qualification inferred. | NOT RUN |
| HAM-SPEC-INT-029-EDGE | Retry after failure or shared leaf reference under distinct parents. | Never inflate denominator or cherry-pick PASS; shared evidence once; retry separately tracked and new qualified run complete. | Independent reviewer observes exact fixture/input, target/build, raw output/state/diagnostic and compares with expected; record run identity and evidence. | Independent maintainer exercises the governed workflow and observes expected outcome, limitations and audit; no product qualification inferred. | NOT RUN |

## Trace links

Primary parent: [HAM-FEAT-10](../../EngineeringProcess.feat-0.0.2.md).

Owned children:
- None; atomic specification owns the suite above.

Explicit execution prerequisites (in addition to approved wave and own scope):
- None additional.

Inherited cross-references (impact/trace, not primary ownership or execution order):
- None.

## Regression and evidence

Run this node own suite and enrolled child/dependency suites; unique expected case/vector/revision/build/target/fixture leaf per qualification run counted once; shared references deduplicate, repeated/unexpected executions block and retries remain separate work evidence (SPEC-029). Required missing/failed/blocked/NOT RUN evidence prevents acceptance. Record actual output, UTC, source/build/profile/policy/tool/fixture/target hashes, run/attempt, reviewer and raw evidence; verification and intended-use validation separate. Conditional/deferred scope is not required for alpha unless separately approved and enrolled. No test was executed; implementation remains BLOCKED pending tool and isolation qualification.
