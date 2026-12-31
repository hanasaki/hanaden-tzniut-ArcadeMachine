# Recursive verification and reporting

Use a single test composition model at every scale. A narrow unit test is a leaf in a suite with one test. Integration and regression describe purpose.

## Required behavior

**SUITES-01**  A suite has a unique ID, zero or more child suites and zero or more atomic tests. Require at least one child or test. Reject duplicate IDs across the entire root, depth greater than 32 with root at zero, empty argv, invalid exit or zero timeout before launching anything.

**SUITES-02**  Execute each direct test in order, then children depth first. Use argv directly, closed stdin and a fresh process group on Linux. Only run trusted fixtures. Capture at most the last 64 KiB per output stream. A timeout, signal, pipe error or failed spawn cannot count as a pass.

**SUITES-03**  Match both exit status and expected substring. Require a nonempty expected diagnostic for nonzero expected exit. Timeouts terminate the group and report timeout. Retain elapsed milliseconds and diagnostic output.

**SUITES-04**  Roll up atomic leaves once at every ancestor. Pass exactly when passed equals total. Notify the internal Reporter in postorder. The JSON tree contains nested results. UTCRS integration remains a future provider.

## Acceptance vectors

| Case | Input and preconditions | Required observation |
|---|---|---|
| SUITES-T01 | Suite with one matching command | Total 1 and passed 1 |
| SUITES-T02 | Empty suite or repeated descendant | Reject before executing any process |
| SUITES-T03 | Expected exit 1 with wrong diagnostic | Fail |
| SUITES-T04 | Three successful leaves and one failure in a grandchild | Root total 4 and passed 3, CLI exit 1 |
| SUITES-T05 | Sleep three seconds with a 30 ms limit | timeout |

## Construction order

Read the published boundary and dependency list. Compile a consumer against an interface double before linking the provider. Run the cases above independently, then rerun them through the composed application wherever the port is externally observable. Capture inputs, observed outputs, process status and failure evidence for each case.
