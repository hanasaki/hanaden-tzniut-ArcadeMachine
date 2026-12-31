# HAM-SPEC-INT-021 - CLI command graph full help schema and status

Copyright 2026 Frederick Bloom. AGPL-3.0-only.

Class: spec
Version: 0.0.2
Status: active 0.0.2 design contract; qualification NOT RUN.
Scope: Alpha.

## Contract

One typed versioned command graph MUST generate root/leaf help, optional man/Markdown/JSON, explicit flags/status/schema and stdout/stderr separation; empty invocation/help/version side-effect free; no implicit run.

Design trace seeds: REC-T24 REC-T16. Exact limits, fixture values and feature enrollment not yet approved remain explicit prerequisites, not invented results.

Reconciles existing 0.0.1 ID and its two existing case IDs. Prior title: HAM-SPEC-INT-021 - Every exposed browser Studio action provides parameter help and schema; historical CLI surface remains deferred. Historical path retained in Git history; 0.0.2 supersedes active revision.


## CLI graph and diagnostics contract

One command definition graph is the authority for parser, versioned machine schema, root/leaf help, verbose all-command help and optional man/Markdown rendering. For each command specify path, typed operands/flags/repetition and mutual exclusions, defaults/config precedence, allowed targets/availability, resource requirements, authorization, mutation classification, expected status, structured result and diagnostic fields. Coverage is graph enumeration, not a few hand-written guide examples. Existing Draft003 section 9 defines the proposed graph, not verified parser behavior; final command table remains a reviewed deliverable. Canonical directory flag is repeatable `--cartridge-dir`, not an undocumented abbreviation.

| Scenario | Expected result |
|---|---|
| No arguments, root/leaf --help, --version, help -a, help -f text/man/markdown/json (supported formats) | Correct documented help/version; status 0; no execution, write, install, network or IDE launch. |
| Unknown command/flag, missing operand, conflicting mutually exclusive flags | Usage diagnostic, status 2, no operation. |
| Explicit denied policy or trust check | Diagnostic status 3, no unauthorized effect. |
| Authorized operation with I/O failure | Typed I/O, packaging or install failure diagnostic, status 4; no false success or partial promotion. |
| Detected internal invariant/implementation failure | Status 5; preserve prior committed state and correlation evidence. |
| Documented capability unavailable on current target | Status 6, no silent emulation, download or fallback execution. |
| Completed valid explicit operation | Status 0 only if documented effect and receipt succeed; status 1 for validation, verification or test failure. |

Machine formats JSON/NDJSON where defined are schema-versioned and produced on stdout alone; no decorative banner, progress/log text or human-readable extras on that stream. Diagnostic schema must carry stable error category/code, command/operation correlation ID and affected operand or field where safe, message and documented reason. Human diagnostics on stderr; sensitive paths/secrets are not exposed. Test quoted/literal operands, explicit separator, repeated valid roots, empty input, invalid encoding/unknown option, conflicting arguments, unauthorized path, unavailable native/browser feature and parse of every emitted schema. Compare help-derived command/flag list against parser graph; independent negative witness confirms help/no-args does not create files, start game/editor or access network.

## Embedded acceptance suite

| Case | Input and action | Expected output | Verification | Validation | Status |
|---|---|---|---|---|---|
| HAM-SPEC-INT-021-POS | Enumerate every declared command, invoke help formats, valid fixture and no-args. | Graph coverage exact, documented status and output schema, no writes/network/launch for help. | Independent reviewer observes exact fixture/input, target/build, raw output/state/diagnostic and compares with expected; record run identity and evidence. | Independent player or maintainer exercises the stated positive use case and confirms actual outcome, not only a log. | NOT RUN |
| HAM-SPEC-INT-021-NEG | Unknown flag/conflicting alternatives/forbidden capability. | Usage status 2 or policy denial 3, no operation; declared missing capability 6. | Independent reviewer observes exact fixture/input, target/build, raw output/state/diagnostic and compares with expected; record run identity and evidence. | Independent intended user observes safe denial or failure, preserved state/artifact as applicable and actionable recovery. | NOT RUN |
| HAM-SPEC-INT-021-EDGE | Explicit separator, empty and machine-output variants. | Documented parse and clean structured output/no banner. | Independent reviewer observes exact fixture/input, target/build, raw output/state/diagnostic and compares with expected; record run identity and evidence. | Independent intended user exercises the named boundary and observes documented result and limitation. | NOT RUN |

## Trace links

Primary parent: [HAM-FEAT-08](../../UnifiedTooling.feat-0.0.2.md).

Owned children:
- None; atomic specification owns the suite above.

Explicit execution prerequisites (in addition to approved wave and own scope):
- None additional.

Inherited cross-references (impact/trace, not primary ownership or execution order):
- None.

## Regression and evidence

Run this node own suite and enrolled child/dependency suites; unique expected case/vector/revision/build/target/fixture leaf per qualification run counted once; shared references deduplicate, repeated/unexpected executions block and retries remain separate work evidence (SPEC-029). Required missing/failed/blocked/NOT RUN evidence prevents acceptance. Record actual output, UTC, source/build/profile/policy/tool/fixture/target hashes, run/attempt, reviewer and raw evidence; verification and intended-use validation separate. Conditional/deferred scope is not required for alpha unless separately approved and enrolled. No test was executed; implementation remains BLOCKED pending tool and isolation qualification.
