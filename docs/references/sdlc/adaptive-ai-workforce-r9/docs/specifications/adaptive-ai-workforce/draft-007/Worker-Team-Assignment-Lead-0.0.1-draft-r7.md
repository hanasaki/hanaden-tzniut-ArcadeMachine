# Worker team assignment · {{outcome}}

**Lead draft · 0.0.1 · R7**  
Adaptive AI Workforce · © 2026 Frederick Bloom

Use one copy per assignment, whether the recipient is one worker or a team. Replace every `{{field}}` and remove example text before dispatch. Examples describe a fictional assignment. They grant no authority and record no actual work.

## 1. What the team receives

> **To {{lead}} from {{issuer}}** — Deliver {{observable outcome}} for {{consumer}} by {{UTC deadline}}. Return {{artifacts}} with evidence against {{obligation IDs}}. Work only within {{authorized scope}}. Stop and report {{blocking conditions}} to {{decision owner}}.

| Contract field | Fill in | Example |
|---|---|---|
| Identity | {{assignment ID, revision, ring ID, parent ID or root}} | W17 v2, team T1, parent R0 |
| Governing inputs | {{workforce standard, mission revision, immutable input references, precedence}} | R7 governs organization. Greeting brief v3 defines output. Escalate conflicts to R0. |
| User outcome | {{who needs what and why}} | A CLI user can request a personalized greeting and distinguish invalid input. |
| Deliverables | {{artifact names, format, destination, consumer}} | Candidate source and usage example in T1's return package for R0 |
| Exclusions | {{out of scope, prohibited actions}} | No translations, packaging, publication or repository changes |
| Authority | {{approval record, permitted actions, decisions reserved for others}} | T1 may choose an algorithm and propose children. R0 must approve any larger budget. |
| Dispatch readiness | {{approved by, time, contract digest, worker ACK or hold reason}} | HOLD until the brief's revision and checker availability are confirmed |

**Blind assignments, if applicable.** Record {{withheld material, authorized recipients, unblinding condition}}. Example — T1 receives the public brief and observable acceptance criteria. Only the evaluator holds a separate reference solution until both submissions are frozen. No hints, sibling drafts or hidden test answers pass through the parent.

## 2. Who owns each decision

Name actual actors in {{bindings}} before work starts. Each row is a responsibility. Combine compatible duties and explain any unused specialist role. Record who produced or changed each artifact so an independent checker can be selected. A person or agent can lead one ring and work for another.

| Responsibility | Binding to supply | Duty and handoff | Illustrative assignment |
|---|---|---|---|
| Mission owner | {{owner}} | Own outcome, priorities and scope changes | Sponsor S approves greeting brief v3 |
| Root orchestrator | {{root}} | Allocate authority and resources, broker isolation, control Git when used | R0 provisions all private work areas |
| Accountable parent | {{parent or root}} | Issue the child contract, supply dependencies, resolve escalations | R0 assigns T1 and receives its package |
| Ring lead | {{lead}} | Own delivery, staffing, dependencies, deadlines and recovery | T1 assigns parsing and output work |
| Requirements or domain specialist | {{analyst}} | Clarify ambiguous outcomes with the owner and maintain obligation IDs | D maps empty input to G3 |
| Architect or interface owner | {{architect}} | Freeze shared interface versions and assess change impact | A defines the parsed-name contract |
| Producer | {{worker or child lead per output}} | Create the assigned artifact, self-check and return exact bytes | P handles input, F formats output |
| Test designer | {{test owner}} | Derive fixtures and expected results independently of produced output | Q supplies G1–G3 examples |
| Peer reviewer | {{peer}} | Inspect the proposed work, identify defects and record resolutions | V checks invalid-input handling |
| Integrator | {{integrator}} | Join compatible artifacts, exercise boundaries and preserve child reports | T1 combines P and F and becomes a producer of the assembly |
| Independent qualifier | {{checker per artifact and assembly}} | Check exact delivered versions against the contract, report findings | K checks the assembly without contributing to it |
| Critical activity auditor | {{auditor and scope}} | Examine authority, isolation and evidence for sensitive actions | U checks access grants and the blind boundary |
| Acceptance authority | {{authorized decision maker per ring}} | Accept, reject or hold the qualified scope with reasons | R0 accepts T1's increment. S decides the final mission. |
| Evidence and improvement owner | {{custodian}} | Retain full reports, measure outcomes and track controlled changes | T1 records time, rework and a proposed fixture improvement |
| Release or delivery owner | {{actor and explicit authorization}} | Deliver accepted scope only to approved recipients | R0 returns the package privately. Public release is excluded. |

**Independence check.** Fill {{producer lineage → peer → independent qualifier → acceptance authority}} for every output, including the root assembly. A producer cannot qualify its own work. A peer review alone cannot qualify a package. Hold when an eligible checker is unavailable.

## 3. How work is divided

Choose {{leaf or parent}} because {{capabilities, dependency structure, risk, availability, quality, time and total cost}}. Use the smallest competent team. Each non-root ring has exactly one accountable parent. Every child may itself become a parent within its delegated limits. A leaf has zero children at that time.

| Work ID and owner | Authorized inputs | Exclusive write scope | Return package and required check |
|---|---|---|---|
| {{ID / actor}} | {{producer, exact version, qualification, read grant}} | {{private parcel}} | {{output, consumer, acceptance IDs}} |
| Example P / parser | A's qualified interface v2 | P's parser parcel | Parsed name or error for T1, G1–G3 |
| Example F / formatter | Same interface v2 | F's formatter parcel | Exact output bytes for T1, G1–G2 |

```mermaid
flowchart TD
    R["Parent issues bounded contract"] --> L["Lead selects leaf or team"]
    L -->|Leaf| W["Execute within scope"]
    L -->|Async| P["Child P may recurse"]
    L -->|Async| F["Child F may recurse"]
    P -->|Qualified package| J["Join required versions"]
    F -->|Qualified package| J
    J --> I["Integrate actual artifacts"]
    W --> V["Self-check and peer review"]
    I --> V
    V --> Q["Independent qualification and audit"]
    Q -->|Pass| A["Authorized acceptance decision"]
    Q -->|Failed or blocked| H["Correct, hold or escalate"]
    A -->|Rejected| H
    H -->|Authorized retry| L
    A -->|Accepted| E["Return full package and measure outcome"]
    E -.-> D["Propose and independently test improvements"]
```

**Join rule.** Fill {{required package IDs and hashes, authorized producers, version compatibility, timeout and fallback}}. Continue independent work and release waiting capacity. Example — F may finish before P. Integrate only qualified v2-compatible packages. If P delivers v1, reject it, retain F and request a corrected P. A superseded input reopens affected checks and acceptances through every dependent parent.

## 4. Limits and communications

| Control | Fill in | Example |
|---|---|---|
| Team budget | {{total time, cost, model/tool allowance, reserve, UTC deadline}} | 45 minutes, 20 cost units including children, 4 reserved for rechecks, due 15:00Z on the assigned date |
| Fan-out | {{max active workers, delegated depth, who may extend}} | Two concurrent producers, one additional level authorized, R0 decides extensions |
| Recovery | {{retry cap, wait deadline, cycle detection, escalation route}} | One correction, five-minute wait. Release capacity, break dependency cycles and escalate to T1. |
| Isolation | {{read grants, private writable parcel, tools, network and secret policy}} | Root supplies a sanitized view, read-only fixtures and one private output area. No network or credentials. |
| Conflicts | {{resource owner, serialization and cancellation rules}} | Only T1 edits the assembly. Cancel a stale attempt before assigning its replacement. |
| Progress | {{recipient, cadence, blocking events, checkpoint location}} | Notify T1 on dependency changes, blockers and package readiness. Checkpoint before reassignment. |

Root must establish isolation for every worker before dispatch. With versioned source, root alone operates the repository, branches, worktrees, commits, merges, tags and pushes within explicit grants. Exclude Git metadata, history, remotes and parent or sibling workspaces from worker views. Children can only narrow inherited authority. Hold if enforcement fails.

**Message contract.** Use {{authenticated channel, protocol revision, authorized sender and recipient, correlation and deduplication keys}}. Record actual task, ACK, query, progress, ready, rendezvous, package, accept/reject, cancel/fault and audit events with stable IDs, UTC, ring and parent, task, attempt, contract revision, state and evidence references. Exclude secrets. Example — replaying the same P-ready message acknowledges the existing package once. Readiness alone conveys no acceptance.

## 5. How the result will be judged

Freeze {{requirements, fixtures, expected values, checker and comparison method}} before observing results. Include normal, boundary, negative and composed behavior. Keep private evaluator inputs separate.

| Obligation | Input or condition | Observable expected result | Independent evidence |
|---|---|---|---|
| {{ID}} | {{fixture and revision}} | {{exact value, tolerance or invariant}} | {{checker, evidence reference}} |
| G1 | No arguments | stdout `Hello, World!\n`, empty stderr, exit 0 | K compares bytes and exit |
| G2 | `--name Ada` | stdout `Hello, Ada!\n`, empty stderr, exit 0 | K reruns the integrated command |
| G3 | `--name ""` | Empty stdout, stderr `Name required\n`, exit 2 | K checks both streams and exit |
| G4 | F is ready, P is stale | No integration or acceptance. Retain F and identify P as stale. | U inspects version and event records |

Record {{self-check, peer findings, independent qualification, critical audit, acceptance decision}} separately. Repeat checks on the actual composition at each parent, even when all children passed. A missing mandatory check blocks final acceptance. Return a complete failure or blocker report. Deliver a partial increment only when separately authorized and dependency-complete.

## 6. What comes back

Return {{package ID, actual artifacts, immutable manifest and hashes, provenance, full JSON report, evidence location and authorized readers}}. Preserve child reports inline or by immutable references resolvable by the authorized parent. Record the recursive team, prompts and contracts, actual event timeline, joins, reviews, tests, audits, decisions, metrics, blockers and learning. Link requirement ↔ artifact ↔ check ↔ evidence ↔ decision. Count each unique result once. Mark unavailable measurements explicitly.

> **Return example, hypothetical** — G1 and G2 passed. G3 returned exit 0. Qualification failed. Acceptance withheld. P owns the correction. Recheck G3 and the composed command before resubmission. Attach the actual failed output and full reports.

**Close or resume.** Record {{accepted scope, outstanding obligations, responsible actor, next action, checkpoint and remaining budget}}. Measure {{quality, completeness, value, cost and elapsed time}}. Propose {{improvement, independent experiment, approver, version, monitored result and rollback trigger}}. Example — trial an earlier interface check against the stale-P fixture. Revert if it rejects a valid package. No process change may weaken the mission or widen authority.
