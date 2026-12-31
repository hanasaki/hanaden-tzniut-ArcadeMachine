# Recursive board planning

Guard capacity, child completion and ordering while keeping scheduling independent of the TDD algorithm.

## Required behavior

**KANBAN-01**  A board has a positive limit and zero or one existing parent card. A card belongs to one existing board. Board and card aliases accept 1–80 ASCII letters, digits, underscores or hyphens. Titles and criteria cannot be blank. New cards start Ready and have no owner.

**KANBAN-02**  Only add descendants to a Ready parent. Follow each containing board to its parent and reject nesting past max_depth. Root depth is zero. Create-only references and earlier same-board prerequisites prevent dependency cycles.

**KANBAN-03**  Require every prerequisite Released, then check local capacity. Count every phase except Ready and Released as WIP, including Accepted. Check every subordinate board is nonempty and all its cards Released. Sibling child boards are parallel partitions. The parent gets a separate integration iteration.

**KANBAN-04**  Grant the actor ownership in the same transaction that starts the TDD loop. On error the ledger preserves the earlier state. Hold the parent Ready during child work. No parent worker is consumed while waiting.

## Acceptance vectors

| Case | Input and preconditions | Required observation |
|---|---|---|
| KANBAN-T01 | Create root with limit 0 | INVALID_BOARD and no new board |
| KANBAN-T02 | Limit 1 with one active sibling, pull an independent card | WIP_LIMIT |
| KANBAN-T03 | Claim a card waiting on an unreleased prerequisite | BLOCKED |
| KANBAN-T04 | Parent with an empty child board | JOIN_PENDING |
| KANBAN-T05 | Release the last child and reissue the parent claim under a fresh request ID | Owner allocated and Red |
| KANBAN-T06 | Claim a card already owned | CLAIMED |
| KANBAN-T07 | Reference a prerequisite on another board | CROSS_BOARD |

## Construction order

Read the published boundary and dependency list. Compile a consumer against an interface double before linking the provider. Run the cases above independently, then rerun them through the composed application wherever the port is externally observable. Capture inputs, observed outputs, process status and failure evidence for each case.
