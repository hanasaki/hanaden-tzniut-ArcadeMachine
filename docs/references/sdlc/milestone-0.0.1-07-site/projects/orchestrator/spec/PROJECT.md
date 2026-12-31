# Runtime orchestration

Coordinate a transaction through borrowed interfaces. This is the sole authority deciding when a trusted checkout, commit, integration or retirement may occur.

## Required behavior

**ORCHESTRATOR-01**  Use only contract crates. Authorize first, open the idempotent ledger transaction, delegate board or card planning, then dispatch lifecycle events. Claim runs planning, pricing and initial transition atomically. A refused command must not retain an owner. Publish the resulting receipt and measure elapsed time.

**ORCHESTRATOR-02**  Reserve swarm- actor prefix for automated workers. Require a catalog on each such claim. Route every supplied catalog through the cheapest policy and attach the decision to the card. The local host decides which users are manual and must not pass untrusted identity strings to this adapter.

**ORCHESTRATOR-03**  For worktree control look up the card in trusted state and require the named assignee. Permit add and sandbox run in Red, Green or Refactor only. Allow inspect in Review only. Require an independent review with the exact token for commit. Permit commit and explicit SHA integration only in Accepted. Permit removal only in Released.

**ORCHESTRATOR-04**  Serialize control operations on the host. The CLI reads a snapshot for each control command. Git and SQLite have independent transactions. Stop after errors and inspect both systems. Verify the merged content before release. A lifecycle event alone never proves a Git operation occurred.

**ORCHESTRATOR-05**  Sibling partitions may run in parallel via independent host processes. Use an all-required barrier. Integration is fast-forward only. Concurrent branch divergence requires a new reviewed integration attempt. No automatic conflict resolution or self-approval.

## Acceptance vectors

| Case | Input and preconditions | Required observation |
|---|---|---|
| ORCHESTRATOR-T01 | Simulate a consumer with Pending provider | UNIMPLEMENTED |
| ORCHESTRATOR-T02 | swarm-a claims with no catalog | CATALOG_REQUIRED and no assigned owner |
| ORCHESTRATOR-T03 | Attempt commit in Red | OPERATION_DENIED |
| ORCHESTRATOR-T04 | Nonowner asks to inspect | NOT_OWNER |
| ORCHESTRATOR-T05 | Review binds token and trusted host commits unchanged tree | New commit SHA |
| ORCHESTRATOR-T06 | Release parent with an unreleased child | Blocked before integration |

## Construction order

Read the published boundary and dependency list. Compile a consumer against an interface double before linking the provider. Run the cases above independently, then rerun them through the composed application wherever the port is externally observable. Capture inputs, observed outputs, process status and failure evidence for each case.
