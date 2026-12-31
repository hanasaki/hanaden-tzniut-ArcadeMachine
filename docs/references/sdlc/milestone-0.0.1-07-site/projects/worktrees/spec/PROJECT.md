# Trusted Git adapter

Translate authorized host instructions into local Git operations. Keep release decisions and model selection outside the adapter.

## Required behavior

**WORKTREES-01**  Resolve a worktree solely by validated agent and micro-spec keys. Each token uses 1–64 ASCII alphanumeric characters or hyphens. Join them with an underscore. Place it beneath the sibling directory named after the repository with suffix -worktrees. Use branch micro/KEY from HEAD. Require Git registration and matching branch when resolving.

**WORKTREES-02**  Create once and retain the same checkout through retries. Reject symlinked roots, unowned paths and conflicting names. No remote is required. Use a plain trusted repository under exclusive control of the host, without nested repositories, custom filters, unexpected filesystem mounts or credentials in tracked data.

**WORKTREES-03**  A host inspection stages changes and returns a full diff and tree:BASE:TREE token. Re-stage at commit and compare exactly. Create the commit from the approved tree with BASE as parent and atomically update only the assignment branch with the expected old SHA. Disable hooks on adapter commands.

**WORKTREES-04**  Check the supplied commit equals the branch tip, require clean integration checkout and fast-forward only. Divergence stops integration. Never force a reset or remove dirty trees. Retain the branch for audit. An interrupted Git operation requires host reconciliation before another control call.

## Acceptance vectors

| Case | Input and preconditions | Required observation |
|---|---|---|
| WORKTREES-T01 | Agent ../test | INVALID_ASSIGNMENT |
| WORKTREES-T02 | Duplicate add | Reject, original worktree remains |
| WORKTREES-T03 | Alter a file after approval | STALE_APPROVAL and branch unchanged |
| WORKTREES-T04 | Restore approved bytes and commit | New tip matches reviewed tree |
| WORKTREES-T05 | Dirty integration checkout | DIRTY_TARGET |
| WORKTREES-T06 | Release and retire clean worktree | Directory gone, branch preserved |

## Construction order

Read the published boundary and dependency list. Compile a consumer against an interface double before linking the provider. Run the cases above independently, then rerun them through the composed application wherever the port is externally observable. Capture inputs, observed outputs, process status and failure evidence for each case.
