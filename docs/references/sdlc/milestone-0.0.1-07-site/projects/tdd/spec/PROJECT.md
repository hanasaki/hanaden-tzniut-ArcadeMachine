# Micro-iteration lifecycle

Control a single engineering attempt from claim through independent acceptance. The machine is compiled from the embedded Mermaid block in lifecycle.md.

## Required behavior

**TDD-01**  Use the diagram to generate the transition dispatch. Treat an absent source and trigger pair as ILLEGAL_TRANSITION. Keep business guards in the lifecycle provider. No generic string supplied by an agent may trigger review or release through observe.

**TDD-02**  After planning grants ownership, claim begins the iteration. Only the owner may report expected_failure, pass, failed or regression_pass. Require nonblank evidence for observations and reviews. Expected failure means a designated failing assertion. Infrastructure failure cannot satisfy this requirement. This local version accepts an operator attestation.

**TDD-03**  Only a different actor may approve or reject. Rejection increments revision and failure count and retains the original assignment. A failed implementation or refactor increments failures. At the configured bound return HALTED on further transitions. A human must evaluate before starting a replacement card.

**TDD-04**  Approval records the reviewer and immutable evidence reference. For a managed Git assignment use the exact tree token. Only the approving actor can release. Acceptance never releases descendants automatically.

## Acceptance vectors

| Case | Input and preconditions | Required observation |
|---|---|---|
| TDD-T01 | Send pass immediately after claim | ILLEGAL_TRANSITION |
| TDD-T02 | Send expected_failure by another actor | NOT_OWNER |
| TDD-T03 | Submit blank evidence | EVIDENCE_REQUIRED |
| TDD-T04 | Submit a valid expected_failure then pass then regression_pass | Green then Refactor then Review |
| TDD-T05 | Owner approves own change | SELF_REVIEW |
| TDD-T06 | Independent rejection | Red, same owner, revision incremented |
| TDD-T07 | Budget 1 after failed implementation, retry | HALTED |
| TDD-T08 | Release twice under different IDs | Second release rejected |

## Construction order

Read the published boundary and dependency list. Compile a consumer against an interface double before linking the provider. Run the cases above independently, then rerun them through the composed application wherever the port is externally observable. Capture inputs, observed outputs, process status and failure evidence for each case.
