# TEST suite template 0.0.2

Copyright 2026 Frederick Bloom. Proposed; NOT RUN. Inherit assignment-common.tmpl.0.0.2.md.

- [Suite ID, exact parent requirement, child suite/leaf IDs, requirement revision, candidate and target hashes, instrumentation basis, authorized runner, independent verifier, validator]
- [Fixture/seed, precondition, action, expected output/state/effects/errors, oracle, actual result, raw evidence, operation/attempt, UTC/duration, environment, measured bounds, limitations]
- Positive [valid action succeeds], negative [unauthorized/invalid input denied without mutation], boundary [minimum/maximum, quota/timeout/fault/rollback], regression [affected contracts and cross-deps].
- Parent composition [observable combined use-case oracle and distinct run]; trace to each affected node, actual PASS/FAIL/BLOCKED/SKIPPED/NOT RUN; required missing cannot pass.
- Dedup same physical execution full identity. Preserve retries/targets/fixtures as distinct. Line/branch coverage union numerator/denominator and exclusions on same revision; no child percentages summed. Record native UTCRS raw records unchanged.
- Prompt: Execute only authorized exact suite/target after containment preflight and real-red oracle (where applicable); distinguish failing assertion vs missing infrastructure. Independent nonproducer reproduces exact candidate; independent validator exercises intended use. Report full raw evidence plus limitations, return parent composition receipt.

Template oracle NOT RUN: valid exact passing fixture creates one accepted execution receipt; failing/missing/duplicate receipt preserves status/dedup and blocks acceptance as appropriate; boundary mixed target/attempt must not collapse independent executions.
