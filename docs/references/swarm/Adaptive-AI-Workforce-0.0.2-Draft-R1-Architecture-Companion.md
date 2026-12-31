# Adaptive, Self-Managing AI Workforce

**System and architecture companion · 0.0.2 Draft R1 · 27 December 2026**  
Companion to Frederick Bloom’s *Secure, Self-Scaling Teams Deliver Verified and Validated Artifacts* one-pager.

A mission owner supplies an authorized objective and defines what successful use looks like. The workforce forms a team, divides the work where useful, and returns an increment the owner can inspect and use. Each team is responsible for the behavior of what it assembles. A passing schema and a passing adapter can still produce the wrong order total. The mission lead needs the actual two artifacts, a test of their interaction, and a record of who qualified and accepted that combination.

This document describes the operating model. The worked order example, logical component interfaces and test vectors make the design checkable. They describe expected behavior, without claiming a deployed orchestrator, successful execution, measured coverage or a new release approval.

## Reading the one-pager

| One-pager panel | Question it answers | Detailed view |
|---|---|---|
| Governing prompt and assignment template | What authorizes the mission and binds every participant? | [Assignment and staffing](#assignment-and-staffing) |
| Mission ring and recursive package composition | What travels down, across and back up the tree? | [Mission topology](#mission-topology) |
| Peer collaboration and formal reporting | Who can talk, review, distribute or accept? | [Decision rights](#decision-rights) |
| Asynchronous rendezvous | Which work can advance when a dependency is late or changes? | [Scheduling and recovery](#scheduling-and-recovery) |
| Recursive security containment | Who can see and change each workspace? | [Enforcement and resource limits](#enforcement-and-resource-limits) |
| Versioned software delivery | Which exact candidate can become a commit? | [Software delivery](#software-delivery) |
| Recursive return package and improvement loop | What survives return, failure, retry and process change? | [Evidence and measurement](#evidence-and-measurement) |
| Engineering reference | How can a builder implement and test these obligations? | [Architecture](#architecture) · [Implementation contracts](#implementation-contracts) · [Specifications and acceptance vectors](#specifications-and-acceptance-vectors) · [Integration and release](#integration-and-release) |

## Assignment and staffing

The governing prompt directs the workforce to translate authorized objectives into measurable, independently testable increments and apply the same bounded loop at every depth. Product scope, business rules, intended users and release permissions come from the supplied mission. A team may discover that it needs broader authority or a different product decision. It records the blocker and asks the authority that can resolve it.

Use **one human-approved assignment schema** for the mission, its teams, their leads and individual leaves. Pin template ID, version and digest. Validate both the instance and the inherited grant before dispatch, positive acknowledgment (ACK) and execution. A role prompt can specialize the work within the contract. Only field values and explicitly permitted N/A fields vary. A template change requires human approval, versioning and revalidation of affected assignments before work proceeds.

| Contract element | What the issuer and recipient must establish |
|---|---|
| Identity and accountability | Run, ring, assignment, revision, attempt, immediate parent or root designation, named owner and acceptance authority. |
| Objective and boundary | Intended outcome, included work, authorized inputs and operations, explicit exclusions, applicable safeguards. |
| Inputs and outputs | Input identities and versions, authorized producers, dependency compatibility, mandatory artifacts and full return package. |
| Acceptance | Observable criteria, expected results, composition checks, intended-use scenario, reviewer independence and any human approval. |
| Operating envelope | Budget and deadline, capability and access limits, maximum depth, concurrency, retries, wait bounds and escalation route. |

Discover actual human and AI capabilities and availability. Choose the smallest team that can deliver and meet independence requirements. Assign a leaf when it can produce independently testable evidence within its envelope. Split when distinct outputs and their integration criterion can be assigned meaningfully. Hold work if a mandatory capability or check is unavailable. Among eligible workers, models, tools and methods, minimize expected cost per accepted result, allowing for rework and the whole mission deadline.

## Mission topology

A **ring** is a unit of accountability. It may execute as a leaf, or its lead may issue one or more child assignments and integrate the returns. Every non-root assignment has exactly one immediate parent. In this example the design lead answers to the schema lead even while a field analyst exchanges questions with a peer. Four authorized peers can maintain six pairwise conversations. Adding a conversation creates neither a second reporting parent nor permission to inspect another workspace.

```mermaid
flowchart TD
    subgraph mission["Mission ring · order adapter"]
        M["Mission lead"]
        subgraph schema["A · schema team"]
            A["Schema lead"]
            subgraph design["A.1 · design team"]
                D["Design lead"]
                F["Field analyst"]
                T["Test engineer"]
                D -->|Scoped criteria| F
                D -->|Fixtures contract| T
                F -->|Fields and report| D
                T -->|Fixtures and report| D
            end
            A -->|Design contract| D
            D -->|Integrated design and full report| A
        end
        subgraph adapter["B · adapter team"]
            B["Adapter lead"]
            W["API developer"]
            B -->|Implementation contract| W
            W -->|Adapter and report| B
        end
        M -->|Schema assignment| A
        M -->|Adapter assignment| B
        A -.->|Authorized qualified schema| B
        A -->|Schema and full report| M
        B -->|Adapter and full report| M
    end
    M -->|Accepted increment and full report| O["Authorized mission recipient"]
```

Each inward contract carries scoped inputs, authority and acceptance criteria. Each outward package contains actual outputs and the complete child record, inline or by immutable, authorized reference. At every enclosing ring the lead integrates those outputs, arranges an independent test of composed behavior, verifies requirements, validates intended use and records a disposition. The mission recipient gets a dependency-complete increment. Remaining mandatory obligations stay visible until discharged.

## Decision rights

The four roles in the design ring illustrate six possible peer conversations. Each line requires a scoped grant. A.1.1 still submits its complete analyst package only to the A.1 design lead, who accepts or returns it and reports the integrated design to A.

```mermaid
flowchart TD
    F["A.1.1 · field analyst"] <--> T["Test engineer"]
    F <--> R["Rules specialist"]
    F <--> S["Type specialist"]
    T <--> R
    T <--> S
    R <--> S
```

| Party | Decision or contribution | Evidence at handoff |
|---|---|---|
| Human authority | Approves the shared assignment template and any changes. Supplies or delegates mission and release authority. | Approved version, scope and approval record. |
| Producer | Acknowledges a valid assignment, works the private parcel, self-checks and submits to its immediate parent. | Actual output, native results, limitations and full report. |
| Peer | Challenges assumptions and exchanges questions, interface guidance or work in progress through a scoped gateway. | Attributed exchange with recipient, purpose and scope. |
| Independent nonproducer | Checks the exact candidate against requirements and intended use. | Candidate identity, expected and observed behavior, findings and reviewer identity. |
| Independent critical auditor | Examines critical activity and its evidence at the required depth. | Audit scope, independence and disposition. Missing mandatory audit holds acceptance. |
| Accountable parent | Accepts, returns for correction or holds the submitted result. It alone distributes the accepted formal report to authorized peers and includes the full child record in its own return. | Decision naming the candidate, evidence, unresolved obligations and authority, including human approval where required. |
| Trusted root broker | Enforces every execution boundary and controls Git when used. Promotes the exact accepted tree under the recorded base condition. | Provisioning record, seal, base, decision, promotion result and commit identity. |

ACK means the recipient has accepted responsibility for execution under the valid assignment. A ready message advertises a candidate. Independent qualification establishes the checks passed on that candidate. Acceptance is the accountable decision for that scope. Release or promotion is a further authorized effect. Each has its own event and evidence.

## Scheduling and recovery

In the order example, A produces schema v1 and B consumes it. B can build its test harness while A works. Once B exhausts its independent tasks, it records a durable wait and releases idle capacity. A peer’s field-name suggestion can inform B’s harness. The join opens only when the authorized result matches the producer, role, version rule and independent qualification. The parent releases the result through the authorized route. Other ready work continues.

```mermaid
sequenceDiagram
    participant A as Schema team A
    participant P as Accountable parent
    participant V as Independent evaluator
    participant B as Adapter team B
    P->>A: Issue schema contract
    P->>B: Issue adapter contract
    A-->>B: Scoped provisional field guidance
    B->>B: Build fixtures and register wait for schema v1
    A->>P: Return schema v1 and full package
    P->>V: Request qualification on pinned candidate
    V-->>P: Return findings and candidate identity
    alt Required checks pass and distribution authorized
        P-->>B: Release qualified schema v1 and evidence
        B->>B: Match producer and version then resume once
        B->>P: Return adapter and full report
    else Candidate fails or version is stale
        P-->>A: Return findings or request current revision
        B->>B: Keep required join pending
    end
```

| Condition | Scheduler or lead action | What survives |
|---|---|---|
| Duplicate or delayed message | Authenticate, authorize and compare event identity, payload and state version. Return the recorded result for a genuine duplicate. | Original disposition and duplicate observation. |
| Required input superseded | Find affected consumers and enclosing decisions. Invalidate affected checks and acceptance, rebind inputs and rerun impacted regressions. | Prior decisions, invalidation edges and new attempts. |
| Cycle, conflicting writes or expired wait | Detect dependency cycles, serialize conflicting updates, release idle capacity, and replan or escalate within bounds. | Blocker, owner, affected versions and disposition. |
| Cancellation or worker loss | Stop affected dispatch, revoke grants, reconcile reservations and effects. Restaff or restart only inside the remaining envelope. | Partial artifacts, complete failure report and original attempt. |
| Crash after an external effect | Recover the checkpoint and operation identity. Inspect the target or journal before retrying. Hold while the effect remains uncertain. | Last durable state and the reconciled effect or explicit unknown. |

## Enforcement and resource limits

The authority tree determines what a parent may delegate. The trusted root independently provisions and enforces every sandbox, including grandchildren. A team’s scope describes permission, its sandbox enforces permission, and its mounted view determines which bytes the worker can see or write. The evaluator runs outside producer grants.

```mermaid
flowchart TD
    R["Trusted root · sandbox and repository broker"]
    subgraph a["Team A · authorized scope"]
        A["Lead A sandbox"]
        G["Team A gateway"]
        C["Child sandbox · narrower grant"]
        I["Read-only prompt and pinned base"]
        W["Private writable working copy and results"]
        A -->|Scoped delegation| C
        I --> C
        C --> W
        A <--> G
    end
    subgraph b["Team B · authorized scope"]
        B["Lead B sandbox"]
        H["Team B gateway"]
        B <--> H
    end
    R -->|Provision| A
    R -->|Provision| C
    R -->|Provision| B
    G <-->|Authorized peer traffic| H
    W -->|Trusted transfer after writer revocation| S["Parent-owned immutable candidate"]
    S --> E["Isolated independent evaluator"]
```

One scoped gateway per team carries downward counsel, upward progress and blockers, and permitted peer exchanges. The broker gives workers sanitized read-only inputs and a private writable parcel. Deny unauthorized files, tools, network and credentials. Workers have no Git commands, metadata, history, remotes, live parent files or sibling worktrees. When Git is used, repository access, checkout, branches, worktrees, commits, merges, tags and pushes belong to the trusted root. Publication still requires mission authority.

Apply CPU, memory, disk, network, permission, time and aggregate monetary limits recursively. Reserve sibling shares before dispatch. For a parent ceiling of 100 units, 30 consumed and 50 reserved leave 20 available. A request for 25 waits or requires an authorized replan. On completion, cancellation or expiry, reconcile actual consumption once and release the unused reservation. A waiting task can relinquish compute while retaining its subscription.

Filter candidate runtimes by capability, enforceable isolation, resource envelope and whole-mission deadline. Use time slack when it lowers expected cost per accepted result. For comparable eligible options, prefer **bwrap → Docker → VM**. If none can enforce the grant, hold or escalate.

## Software delivery

For versioned software the returned object is a source tree, submitted artifacts and provenance. The trusted parent-side process revokes **all** writers before sealing. Both gates evaluate the same immutable seal. Gate A inspects the candidate. Gate B independently reconstructs the candidate’s declared software outputs from pinned inputs and tools and checks their bytes, requirements, intended use and enclosing behavior.

```mermaid
flowchart TD
    W["Child returns tree, artifacts and evidence"] --> S["Trusted parent revokes writers and seals"]
    S --> A{"Gate A passes isolated inspection and quality checks?"}
    A -->|Pass| B{"Gate B passes rebuild, byte comparison and qualification?"}
    A -->|Fail| F["Return findings and correct in writable parcel"]
    B -->|Fail| F
    F -->|New candidate| S
    B -->|Pass| P{"Accountable parent accepts exact candidate?"}
    P -->|Hold or return| H["Record disposition and outstanding obligations"]
    P -->|Accept| R{"Root atomically promotes against pinned base?"}
    R -->|Changed base| N["Reconcile current base and prepare new candidate"]
    N --> S
    R -->|Success| D["Record one commit and its provenance"]
```

A scan finding, a one-byte rebuild mismatch or a failed use case returns actionable evidence. A correction gets a new seal and both gates. If the parent base changes after qualification, reconcile against the new base, reseal, rerun both gates and obtain acceptance on that candidate. If an acknowledgment is lost after promotion, recover the prior outcome by operation identity. A repeated acceptance request must produce no second commit. For other artifact types, the mission contract supplies the applicable verification and use criteria.

## Evidence and measurement

Each ring uses this logical return layout. Paths can resolve to embedded files or immutable references readable by the authorized recipient. The manifest identifies actual payloads and their versions, sizes, digests, producers and dispositions. Validate the manifest, scope, references and content before consumption.

```text
run/<ring>/
├── manifest.json
├── assignment/
│   ├── contract.json
│   ├── template.ref.json
│   └── prompts/
├── artifacts/
├── teams/
│   ├── roster.json
│   └── children/<ring>/       (same package recursively)
├── evidence/
│   ├── events.jsonl
│   ├── messages.jsonl
│   ├── decisions.jsonl
│   └── traceability.json
├── verification/
│   ├── tests/
│   ├── coverage/
│   └── audits/
├── metrics/metrics.json
├── improvements/changes.jsonl
└── reports/
    ├── run.json
    └── run.md
```

Use authenticated, authorized, versioned contract, ACK, query, status, ready, join, package, acceptance/rejection, cancel, fault and audit messages. Record UTC time, actor, sender and recipient, run/ring/parent/assignment/attempt, causal and correlation IDs, prior and resulting state, versions, joins, blockers and evidence references. Preserve actual dialogue and native observations under scoped access. Exclude secrets. Mark simulation, missing evidence and unknown values explicitly. A failed or blocked assignment returns all available evidence in the same structure, identifies skipped checks and reasons, and carries a failed or blocked disposition.

Every test group is a suite, including a singleton. Suites can contain suites. Roll up distinct test leaves once per defined run scope, preserve retries as attempts and link a shared observation wherever it contributed. For line or branch coverage on the same code revision and instrumentation basis, union the covered element IDs and divide by the union of eligible element IDs. Record numerator, denominator, units, exclusions and unknowns. Child percentages cannot establish parent coverage. Record independent integration, negative and impacted regression results at the level that exercised them.

Measure accepted value against the contract, quality and completeness against applicable obligations, and cost against actual consumption. Measure elapsed mission time from start to finish and worker time across attempts separately. Cost per accepted result is total attributable cost divided by accepted results, including the cost of failures in the numerator. With no accepted results the ratio is undefined. Link every report back to the events, artifact revisions, tests and decisions from which it was projected.

Improvement uses the same discipline as delivery. Measure the baseline, propose a bounded change to prompts, staffing or process, test it, obtain independent validation and authorization, version it, monitor the outcome and revert if needed. An improvement cannot expand the worker’s authority or waive mandatory evidence. For example, trial a cheaper eligible producer on matched assignments and compare accepted yield, cost including rework, and deadline performance. Record the incumbent version so a regression can trigger a reproducible rollback.

## Worked mission decision

Suppose the illustrative assignment requires an order for two units at 125 cents each to return 250 cents. Team A returns the field definition and sample payload. Team B returns an adapter that passes its own fixtures. At the mission ring an independent evaluator feeds A’s actual payload through B’s actual adapter. If it emits 25,000 cents, the parent records the observed value, criterion, input revisions, child package references and blocker. Both children’s local results remain in the record. The parent returns the unit-conversion finding and withholds delivery.

B corrects the adapter in a new attempt. The integration suite replays the original failing payload and impacted regressions. For software promotion, the corrected tree also passes both seal-bound gates. Only then can the parent accept it and the root conditionally promote it. A consumer tracing the final result can reach the failed first composition, its correction, the qualifying observation and the decision that authorized delivery.

## Draft R1 acceptance cases

These cases supplement the baseline vectors below. In each case the expected observation includes the persisted decision and its evidence.

| Case | Input or event | Expected observation |
|---|---|---|
| R1-01 · Shared budget | Two siblings simultaneously request 60 units each from 100 unspent units. | At most one 60-unit grant. After that child uses 40 and releases 20, the other can reserve 60. |
| R1-02 · Restaffing | A worker loses a mandatory capability after producing a partial result. | Preserve attempt and cost. If remaining scope, time and budget permit, assign a qualified replacement to a new attempt. Otherwise return a blocker. |
| R1-03 · Supersession | A previously accepted schema v1 is superseded for a consumer pinned to the new revision. | Invalidate affected join, qualification and acceptance. Retain unaffected work and the historical v1 decision. Require fresh evidence for the new composition. |
| R1-04 · Independent audit | The producer passes local checks and the evaluator qualifies the candidate. The critical audit remains unstaffed. | Record the missing auditor and hold acceptance until the required independent audit has a disposition. |
| R1-05 · Coverage rollup | Two suites reference the same revision with ten eligible branches. One covers branches 1–6, the other 5–8. | Report 8/10 unique branches, retain both suite records, and count a repeated test attempt separately. |
| R1-06 · Nested enforcement | A parent issues its grandchild a logically valid grant but the available runtime cannot hide the live parent tree. | Broker refuses to launch. Record the unmet isolation condition and hold or select an eligible runtime. |
| R1-07 · Governed learning | A cheaper producer passes a trial, but monitoring shows accepted yield falls below its authorized threshold. | Revert the versioned change, preserve trial and monitoring evidence, and record the deciding authority. |

## Engineering reference and provenance

The following architecture, records, requirement IDs and test vectors carry forward the **0.0.1 final engineering specification**. Their identifiers retain that baseline’s namespace. The tables specify implementation contracts and expected observations. The current one-pager supplies Draft R1 operating policy, including shared-budget reconciliation, restaffing, independent critical audit and the distinct parent acceptance and root promotion steps.

## Intent and relationships

STRAT-1 gives the operator defensible control of delegated work. STRAT-2 delivers useful increments within resource limits and preserves evidence for the next decision. DRIV describes a persistent deficit. MOTI identifies a contextual approach that gives action direction. Both occupy layer 1. FEAT describes observable capability. ARCH allocates cross-cutting responsibility. FEAT and ARCH refine one another and both constrain SPEC. A SPEC owns atomic behavioral constraints. TEST_CODE supplies executable evidence. Drivers and motivators receive indirect coverage through those links.

| Driver | Strategic intent | Deficit | Motivators constrained |
|---|---|---|---|
| D1 | STRAT-1, STRAT-2 | An objective can lose its meaning as work is subdivided. | M1, M2 |
| D2 | STRAT-1 | Individually plausible results can fail when combined. | M1, M2, M4 |
| D3 | STRAT-1, STRAT-2 | Finite resources and authority are shared across autonomous actors. | M1, M3 |
| D4 | STRAT-1, STRAT-2 | A status summary conceals the evidence needed to reproduce a decision. | M2, M4 |

| Motivator | Approach and observable feedback |
|---|---|
| M1 | Pin scope and delegated authority when a lead accepts responsibility. Track rejected or ambiguous grants. |
| M2 | Use independently observed outcomes to qualify dependencies and compositions. Count integration failures after child success. |
| M3 | Choose the smallest eligible workforce and release idle capacity. Observe blocked time and cost per accepted result. |
| M4 | Retain complete evidence and test improvements before adoption. Observe missing provenance and rework. |

| Feature | Observable capability | MOTI contributors | ARCH collaborators |
|---|---|---|---|
| F1 | Authorized work | M1, M2 | A1, A2 |
| F2 | Recursive staffing and delegated scope | M1, M3 | A1, A2, A4 |
| F3 | Asynchronous coordination and rendezvous | M2, M3 | A2, A3 |
| F4 | Independent composition and delivery | M1, M2, M4 | A2, A3, A5 |
| F5 | Controlled execution and repository custody | M3, M4 | A1, A4 |
| F6 | Protocol, evidence and recursive reporting | M2, M4 | A3, A5 |
| F7 | Resource control and corrective learning | M3, M4 | A2, A5 |

```mermaid
flowchart TD
    S["Strategic intent"] --> D1["D2 · Composition risk"]
    S --> D2["D4 · Evidence loss"]
    D1 --> M["M2 · Independent qualification"]
    D2 --> M
    D2 --> M4["M4 · Preserve evidence"]
    M --> F4["F4 · Composition"]
    M4 --> F6["F6 · Reporting"]
    F4 --> P["SPEC-09 · Actual child inputs"]
    F6 --> P
    A["A5 · Evidence store"] --> P
    P --> T["IT-1 · Composition failure"]
```

A trace edge stores source ID, relation, target ID and revision. Resolve reverse links by indexing the target. A node can have several incoming or outgoing trace edges. Runtime authority has a separate cardinality: a child assignment answers to exactly one immediate parent. A cross-team dependency never rewrites that relationship.

## Architecture

| ID | Component | Owned state and boundary |
|---|---|---|
| A1 | Contract registry and authority resolver | Approved mission, versioned assignments, inherited grants and criteria. Emits validated contracts or a reasoned rejection. |
| A2 | Ring planner and durable scheduler | Parent relation, prerequisites, wait tokens, attempts, reservations and ready queue. Dispatches only after the broker grants a parcel. |
| A3 | Message gateway and dependency index | Actor and route grants, observed messages, producer/version lookup and join completion. Only an authorized compatible result with independent qualification may release a required join. |
| A4 | Root parcel and repository broker | Root-controlled source and workspace handles, private worker parcels and disposable execution environments. Exposes narrowly scoped handles to the scheduler. |
| A5 | Evidence store, independent evaluator and report projector | Immutable input and artifact identities, composition graph, check evidence, decisions, metrics and complete child reports. The evaluator receives isolated read access and a distinct identity. |

```mermaid
flowchart TD
    Owner["Mission authority"] --> C["Contract registry"]
    C --> S["Ring scheduler"]
    S --> B["Trusted root broker"]
    B --> W["Private worker parcel"]
    W --> G["Authorized message endpoint"]
    G --> J["Dependency index"]
    J --> S
    W --> E["Trusted staging of package and evidence"]
    E --> V["Independent evaluator"]
    V --> P["Accountable decision"]
    P --> S
```

## Implementation contracts

Process boundaries are logical until the broker provisions enforceable isolation. Store commands, events and materialized state separately. Commit each accepted command, its event and resulting state version in one transaction. Deliver external work from a durable outbox. The receiving endpoint stores the event identity before applying a transition. A repeated identity with changed content is a conflict.

| Record / primary key | Required data and invariants |
|---|---|
| Assignment / (assignment, revision) | run, ring, parent or root, owner, acceptance authority, objective IDs, source versions, expected producers, requirements, criteria, mandatory outputs, deadline, budget, safeguards, retry and wait limits. Revision is immutable. |
| Grant / grant ID | issuing authority, subject, allowed input paths and versions, writable parcel, tools, network endpoints and resource ceilings. Effective authority is the intersection along the delegation path. |
| Dependency / (consumer, requirement) | producer, expected artifact role, compatible versions, qualification decision, accepted evidence ref, waiting attempt. Only the scheduler owns the pending/resolved transition. |
| Artifact / content identity | byte length, digest, media type, source/base identity, producing attempt and scoped locator. Read and check bytes before consuming. |
| Check / (check, attempt) | SPEC and criterion IDs, input identities, expected and observed result, evaluator, independence evidence, status and immutable observations. A retry preserves the earlier result. |
| Decision / decision ID | authority, scope, candidate, disposition, check references, outstanding obligations, UTC timestamp and reason. Preserve rejected and superseded decisions. |
| Event / event ID | protocol version, type, UTC, authenticated actor or recorded source, sender, recipient, run, ring, parent, task, attempt, correlation, preceding state version, resulting state and payload references. |
| Return package / (ring, attempt) | manifest, contract, generated prompts, native outputs, roster and child packages, raw messages, checks, audits, decisions, metrics, blockers and full report. Resolve references under the receiving grant. |
| Seal / immutable seal ID | pinned parent base, canonical tree identity, submitted output identities, writer-revocation evidence and provenance. Every software gate and promotion names this seal. |
| Template / (ID, version, digest) | human approval evidence, field definitions, allowed N/A values and effective scope. Bind all assignments to the same approved version until controlled revalidation. |

| Operation | Precondition and transactional result | Failure response |
|---|---|---|
| issue(parent, proposal) | Check grant, budget, criteria and limits, create versioned assignment and queue contract event. | INVALID_CONTRACT or OVER_GRANT, record reason and issue no parcel. |
| ack(task, attempt, actor) | Verify intended worker and current contract version, record receipt, make execution eligible. | STALE_ATTEMPT or WRONG_ACTOR, leave task pending. |
| await_input(task, dependency) | Persist wait and release worker slot atomically. Resolve immediately if the matching qualified result is already indexed. | UNKNOWN_PRODUCER or WAIT_CYCLE, record blocker. |
| submit(task, manifest) | Verify assigned producer, input revisions and all required references. Stage immutable evidence, enqueue review. | BAD_MANIFEST or MISSING_INPUT, retain failure report. |
| qualify(candidate, checks) | Bind nonproducer identity and required evidence to candidate. Record qualification. Release to eligible joins through the authorized parent route. | CHECK_FAILED or NO_INDEPENDENT_REVIEWER. |
| decide(parent, candidate, disposition) | Check decision authority and mandatory criteria. Record acceptance, return or hold. | WRONG_AUTHORITY or INCOMPLETE, withhold success. |
| recover(run, checkpoint) | Load last committed state, inspect outbox and reconcile pending effects by idempotency key before replay. | UNKNOWN_EFFECT, hold external operation for reconciliation. |
| promote(seal, expectedBase, decision) | Root verifies both passing gates and authorized parent decision. Conditionally update the parent ref from expectedBase and journal commit identity. | BASE_CHANGED or GATE_STALE, reseal against current base and rerun both gates. |

```mermaid
stateDiagram-v2
    [*] --> Proposed
    Proposed --> Ready: valid grant
    Proposed --> Held: invalid scope
    Ready --> Active: authorized dispatch and ACK
    Active --> Waiting: required input pending
    Waiting --> Active: compatible qualified package
    Active --> Review: return complete package
    Review --> Accepted: independent checks and authorized decision
    Review --> Rework: failed criterion
    Rework --> Ready: revised attempt
    Waiting --> Held: wait expires
    Held --> Ready: authorized replan
    Accepted --> [*]
```

### Dependency and evidence relationships

```mermaid
erDiagram
    ASSIGNMENT ||--o{ ATTEMPT : runs
    ATTEMPT ||--o{ ARTIFACT : produces
    CRITERION }o--o{ ARTIFACT : constrains
    ARTIFACT }o--o{ CHECK_RESULT : exercises
    CRITERION }o--o{ CHECK_RESULT : verifies
    CHECK_RESULT }o--o{ DECISION : supports
    DECISION ||--o{ TRACE_EDGE : explains
```

### Scheduling and promotion semantics

**Scheduling rule.** At each committed event recalculate only affected readiness. Independent work can proceed while another phase waits. Reserve capacity before launch, release compute on wait and retain the dependency subscription. A result arriving between subscription and slot release is consumed once by comparing the saved state version. An expired wait emits a fault and triggers the assignment's bounded recovery policy.

**Resource accounting.** For each resource, admit a child reservation only if committed use plus live reservations plus the requested reservation fits the parent's ceiling. Reconcile actual usage once at completion and release the remainder. Select among eligible candidates using mission limits and recorded cost estimates. Distinguish elapsed mission time from summed worker time. Report unknown cost explicitly. Cost per accepted increment is undefined when the denominator is zero.

**Failure package.** Write the same logical sections as on success. Identify unavailable outputs, skipped checks and unresolved blockers with reasons. Preserve available native evidence. A package may be structurally complete while its mission disposition is failed. The receiving ring can use a failed package for diagnosis.

**Promotion recovery.** Use a stable operation identity derived from the approved seal, expected base and decision. Build the candidate commit once, save its identity before updating the ref, and perform a conditional ref update. On a lost acknowledgment, reconcile the recorded commit with the ref history and operation journal. An unresolved outcome stays on hold. A changed base requires a new seal and both gates. No worker receives repository credentials.

## Specifications and acceptance vectors

Every row defines a SPEC and two TEST_CODE vectors with specified inputs and observations. IDs are local to this revision. A test identity is the tuple (baseline, SPEC ID, vector). Both vectors inherit the row’s FEAT links. ARCH links below identify the components that must cooperate. Fix resources, input revisions and time in test fixtures. Inspect both return value and persisted effects.

### SPEC-01 · Intake

Bind each assignment to an authorized objective, observable criterion, named owner and required deliverable before dispatch.

**Trace** · F1, F2 → SPEC-01 ← A1, A2, A4.

| TEST_CODE | Input and expected observation |
|---|---|
| T-01-A | Goal G requests adapter output 7 for input 3 and names owner A → eligible for planning. |
| T-01-B | Delete the owner → invalid assignment, zero dispatches. |

### SPEC-02 · Plan

Derive each child's scope, source subset and authority from its immediate parent's grant.

**Trace** · F1, F2, F7 → SPEC-02 ← A1, A2, A4, A5.

| TEST_CODE | Input and expected observation |
|---|---|
| T-02-A | Parent may read x,y and write result, child requests x and result → grant. |
| T-02-B | Add read z → reject entire grant. |

### SPEC-03 · Plan

Select the smallest competent team that satisfies mandatory capabilities, independence, availability and limits.

**Trace** · F1, F2, F7 → SPEC-03 ← A1, A2, A4, A5.

| TEST_CODE | Input and expected observation |
|---|---|
| T-03-A | One qualified producer suffices for the leaf and reviewer is separately available → allocate one producer. |
| T-03-B | Only producer can review own output → hold at independent review. |

### SPEC-04 · Plan

Decompose until each leaf can produce observable evidence and each composed result has a parent-level criterion.

**Trace** · F1, F2, F7 → SPEC-04 ← A1, A2, A4, A5.

| TEST_CODE | Input and expected observation |
|---|---|
| T-04-A | Decompose schema and adapter with a round-trip criterion on their composition → plan admissible. |
| T-04-B | Child says “improve quality” without an oracle → revise contract. |

### SPEC-05 · Plan

Enforce stated limits on depth, parallel dispatches, retries and waiting.

**Trace** · F1, F2, F7 → SPEC-05 ← A1, A2, A4, A5.

| TEST_CODE | Input and expected observation |
|---|---|
| T-05-A | Limit one active slot, two ready children → dispatch one, queue one. |
| T-05-B | Retry allowance zero after failed attempt → no retry, record disposition. |

### SPEC-06 · Schedule

Launch independent eligible children without waiting for unrelated completions.

**Trace** · F2, F3 → SPEC-06 ← A1, A2, A3, A4.

| TEST_CODE | Input and expected observation |
|---|---|
| T-06-A | A and B have inputs and two slots → both runnable before either returns. |
| T-06-B | B requires A.v1 and has no independent phase → only A executes. |

### SPEC-07 · Join

Release compute capacity during a dependency wait while retaining durable wait identity.

**Trace** · F3, F4, F6 → SPEC-07 ← A2, A3, A5.

| TEST_CODE | Input and expected observation |
|---|---|
| T-07-A | A waits for B on a one-slot worker pool → B can acquire that slot. |
| T-07-B | Restart coordinator while waiting → restore one wait for B. |

### SPEC-08 · Join

Release a required join only on the named producer's independently qualified compatible result.

**Trace** · F3, F4, F6 → SPEC-08 ← A2, A3, A5.

| TEST_CODE | Input and expected observation |
|---|---|
| T-08-A | Need B/schema/1, receive qualified B/schema/1 → resolve wait. |
| T-08-B | Receive provisional B/schema/1 or qualified C/schema/1 → wait remains open. |

### SPEC-09 · Compose

Integrate actual versioned artifacts and accessible full child reports at every enclosing ring.

**Trace** · F4, F6 → SPEC-09 ← A2, A3, A5.

| TEST_CODE | Input and expected observation |
|---|---|
| T-09-A | Two accessible child reports and payloads → record both inputs to parent composition. |
| T-09-B | Replace one report by an unresolvable reference → block composition. |

### SPEC-10 · Qualify

Independently exercise the composed behavior against its criteria.

**Trace** · F4, F6 → SPEC-10 ← A2, A3, A5.

| TEST_CODE | Input and expected observation |
|---|---|
| T-10-A | A emits schema v1, B consumes v1, round trip returns 7 → record parent check. |
| T-10-B | Individually passing children disagree on field units → parent qualification fails. |

### SPEC-11 · Qualify

Record producer self-check, peer review and critical audit as distinct evidence with actor identity.

**Trace** · F4, F6 → SPEC-11 ← A2, A3, A5.

| TEST_CODE | Input and expected observation |
|---|---|
| T-11-A | Three recorded activities linked to output p → expose each disposition. |
| T-11-B | Required critical audit absent → mandatory evidence outstanding. |

### SPEC-12 · Deliver

Authorize only dependency-complete increments and require every mandatory obligation for final success.

**Trace** · F1, F4 → SPEC-12 ← A1, A2, A3, A5.

| TEST_CODE | Input and expected observation |
|---|---|
| T-12-A | Increment I1 has all its inputs, I2 outstanding → I1 eligible, mission remains open. |
| T-12-B | One mandatory check blocked → deny final success. |

### SPEC-13 · Protocol

Correlate actual task, ACK, query, progress, ready, rendezvous, delivery, decision, fault and audit events under a versioned protocol.

**Trace** · F3, F6 → SPEC-13 ← A2, A3, A5.

| TEST_CODE | Input and expected observation |
|---|---|
| T-13-A | Query Q from B to A on attempt 2 receives a correlated reply → two linked records. |
| T-13-B | Ready on attempt 1 cannot complete attempt 2 → record stale observation. |

### SPEC-14 · Isolation

Root brokers an independently enforced boundary with scoped read-only inputs, private writable work and approved tools for every worker.

**Trace** · F2, F5 → SPEC-14 ← A1, A2, A4.

| TEST_CODE | Input and expected observation |
|---|---|
| T-14-A | Two siblings write result.txt → separate parcels retain distinct contents. |
| T-14-B | Backend cannot enforce requested read-only input → no worker starts. |

### SPEC-15 · Isolation

Give exclusive repository operations to the top-level orchestrator and remove repository metadata, credentials and live parent or sibling views from worker parcels.

**Trace** · F2, F5 → SPEC-15 ← A1, A2, A4.

| TEST_CODE | Input and expected observation |
|---|---|
| T-15-A | Worker reads granted source snapshot → allowed. |
| T-15-B | Worker requests parent checkout, Git history or undeclared network endpoint → deny. |

### SPEC-16 · Evidence

Preserve native results, versioned prompts, inputs, actors, findings and decisions with bidirectional trace links.

**Trace** · F4, F6 → SPEC-16 ← A2, A3, A5.

| TEST_CODE | Input and expected observation |
|---|---|
| T-16-A | Query result p → assigned objective G, then G → same p and decision. |
| T-16-B | Manifest points to the wrong content revision → quarantine package. |

### SPEC-17 · Evidence

Aggregate distinct records and identify unavailable measurements.

**Trace** · F4, F6 → SPEC-17 ← A2, A3, A5.

| TEST_CODE | Input and expected observation |
|---|---|
| T-17-A | Two branches reference the same event E, one has unknown cost → one E and incomplete cost total. |
| T-17-B | Missing cost reported as zero → reject metric projection. |

### SPEC-18 · Improve

Version improvements only after a test, independent validation and authorization, then monitor and revert a regression.

**Trace** · F6, F7 → SPEC-18 ← A2, A3, A5.

| TEST_CODE | Input and expected observation |
|---|---|
| T-18-A | Candidate policy q2 passes trial and approval → use for future assignments. |
| T-18-B | q2 regresses against baseline → select q1 for future work and retain q2 evidence. |

### SPEC-19 · Recovery

Record failure, choose a bounded correction, replan, restaff or escalation and revalidate changed dependencies.

**Trace** · F3, F7 → SPEC-19 ← A2, A3, A5.

| TEST_CODE | Input and expected observation |
|---|---|
| T-19-A | Schema version changes under a running adapter → invalidate affected check and request revalidation. |
| T-19-B | Exhausted retries with no authorized alternative → blocked outcome and evidence returned. |

### SPEC-20 · Resource

Select qualified resources within authority and cost constraints, with quality and time evaluated at mission scope.

**Trace** · F2, F5, F7 → SPEC-20 ← A1, A2, A4, A5.

| TEST_CODE | Input and expected observation |
|---|---|
| T-20-A | Two equally qualified eligible workers cost 4 and 2 units → choose 2. |
| T-20-B | Cheaper candidate lacks capability → exclude before cost comparison. |

### SPEC-21 · Template

Pin the single human-approved template identity, version and digest across root, teams and leaves, validate before dispatch, positive ACK and execution.

**Trace** · F1, F2, F5 → SPEC-21 ← A1, A2, A4.

| TEST_CODE | Input and expected observation |
|---|---|
| T-21-A | Same approved template with different role values → all three gates admit. |
| T-21-B | Role prompt or template digest changes authority → reject and record failed gate. |

### SPEC-22 · Reporting

Send formal producer reports solely to the accountable parent, which alone may distribute its accepted report to authorized peers.

**Trace** · F3, F6 → SPEC-22 ← A2, A3, A5.

| TEST_CODE | Input and expected observation |
|---|---|
| T-22-A | B submits to A, A accepts then forwards to permitted C → valid chain. |
| T-22-B | B sends formal report directly to C → deny even if peer discussion is authorized. |

### SPEC-23 · Reporting

Route guidance and status through each team's logical gateway and check scoped rights for peer work-in-progress.

**Trace** · F3, F6 → SPEC-23 ← A2, A3, A5.

| TEST_CODE | Input and expected observation |
|---|---|
| T-23-A | Authorized peer answers a field question → record guidance, leave join pending. |
| T-23-B | A third party requests the dialogue without a grant → deny delivery. |

### SPEC-24 · Seal

Parent revokes every writer before recording immutable source, submitted outputs, pinned base and provenance.

**Trace** · F4, F5, F6 → SPEC-24 ← A1, A2, A3, A4, A5.

| TEST_CODE | Input and expected observation |
|---|---|
| T-24-A | Writer count zero and stable staged tree → establish seal S1. |
| T-24-B | Live writer can mutate the stage → withhold seal. |

### SPEC-25 · Inspect

Inspect sealed source in isolation, run security and quality checks and retain findings bound to that seal.

**Trace** · F4, F5 → SPEC-25 ← A1, A2, A3, A4, A5.

| TEST_CODE | Input and expected observation |
|---|---|
| T-25-A | Required checks pass on S1 → permit independent rebuild of S1. |
| T-25-B | A finding fails on S1 → return to correction with no promotion. |

### SPEC-26 · Rebuild

Independently clean-build sealed source, compare every required output bytewise, verify requirements and validate intended use.

**Trace** · F4, F5, F6 → SPEC-26 ← A1, A2, A3, A4, A5.

| TEST_CODE | Input and expected observation |
|---|---|
| T-26-A | Clean build matches submitted bytes and both behavioral checks pass → qualify seal. |
| T-26-B | Bytes match but intended-use exercise fails → qualification fails. |

### SPEC-27 · Promote

Parent accepts the exact qualified tree against a matching base and trusted root makes one documented commit.

**Trace** · F4, F5, F6 → SPEC-27 ← A1, A2, A3, A4, A5.

| TEST_CODE | Input and expected observation |
|---|---|
| T-27-A | Base b0 unchanged, approved S1 → one recorded commit naming b0 and S1. |
| T-27-B | Parent base moves to b1 → new seal, inspection and rebuild required. |

### SPEC-28 · Recovery

Reject duplicates, detect cyclic waits, serialize conflicts and invalidate superseded downstream acceptance.

**Trace** · F3, F7 → SPEC-28 ← A2, A3, A5.

| TEST_CODE | Input and expected observation |
|---|---|
| T-28-A | B waits on A, adding A waits on B closes cycle → hold and replan. |
| T-28-B | Replay accepted event ID → no additional transition or commit. |

### SPEC-29 · Resource

Among comparable eligible sandboxes prefer bwrap, Docker, then VM and use mission slack to reduce cost per accepted result.

**Trace** · F2, F5, F7 → SPEC-29 ← A1, A2, A4, A5.

| TEST_CODE | Input and expected observation |
|---|---|
| T-29-A | Both bwrap and Docker satisfy identical limits and cost → bwrap. |
| T-29-B | Only VM enforces the grant by deadline → VM, or hold if unavailable. |

### SPEC-30 · Protocol

Authenticate and authorize every versioned message and verify scope and package hashes before consumption.

**Trace** · F3, F6 → SPEC-30 ← A2, A3, A5.

| TEST_CODE | Input and expected observation |
|---|---|
| T-30-A | An authenticated B with a delivery grant submits a matching manifest → admit. |
| T-30-B | Authentic B uses another ring's grant → reject and retain scoped finding. |

### SPEC-31 · Qualify

Distinguish independent requirement verification, intended-use validation and parent acceptance.

**Trace** · F4, F6 → SPEC-31 ← A2, A3, A5.

| TEST_CODE | Input and expected observation |
|---|---|
| T-31-A | Reviewer passes both checks → package is qualified pending parent decision. |
| T-31-B | Producer submits its own acceptance for a non-root assignment → deny. |

## Integration and release

Use the following suites across component boundaries. A suite may contain one case or nested suites. Preserve unique test identities and count attempts separately. To project a strategy's status, traverse all linked SPEC obligations and deduplicate evidence IDs. An unexecuted or blocked mandatory test remains outstanding.

| Suite case | SPEC IDs | Input / action | Expected cross-component evidence |
|---|---|---|---|
| IT-1 | 08, 09, 10, 12 | Schema child and adapter child pass local fixtures. Wire an adapter interpreting cents as dollars. | Joined parent round trip fails the price criterion. Return both original child reports and parent failure. Final release remains blocked. |
| IT-2 | 02, 05, 14, 15 | Grandchild requests sibling source and a writable parent view under an otherwise valid assignment. | No parcel, no worker launch, failed grant evidence names requesting assignment. Parent remains runnable. |
| IT-3 | 06, 07, 08, 13 | One compute slot, consumer waiting, stale ready message followed by current qualified producer package. | Producer runs while consumer waits. Current result wakes consumer exactly once. Preserve stale and current observations. |
| IT-4 | 09, 16, 17 | Two parents reference the same authorized evidence record, one report has unavailable cost. | Both trace paths remain resolvable. Count evidence once. Mark aggregate cost incomplete. |
| IT-5 | 11, 18, 19 | Policy trial loses a mandatory independent audit, then receives a regression observation. | Withhold policy promotion, retain incumbent policy and trial evidence. Preserve authorization scope. |
| IT-6 | 24, 25, 26, 27, 28 | Inspect S1, change one rebuilt byte, fix under S2, then advance base before promotion. | S1 fails. S2 cannot commit on old base. New seal on new base must pass both gates before one root commit. |
| IT-7 | 21, 22, 23, 30, 31 | Authorized peer requests the producer’s formal report while approval is pending. | Peer may receive scoped WIP. Reject direct formal delivery. Only parent can authorize redistribution after accepting. |


```mermaid
flowchart TD
    O["Observe accepted value and costs"] --> H["Record hypothesis and baseline"]
    H --> T["Trial in bounded scope"]
    T --> I{"Independent evidence sufficient?"}
    I -->|No| K["Keep incumbent policy"]
    I -->|Yes| A{"Authorized for future work?"}
    A -->|No| K
    A -->|Yes| V["Version and monitor"]
    V -->|Regression| R["Revert to prior version"]
    V -->|New observation| O
```

**Implementation order.** Start with the grant resolver and immutable record types. Run the negative grant and isolation vectors before worker launch. Add the scheduler and in-memory message adapter, then the durable outbox and crash recovery. Integrate two independently versioned children and run IT-1 through IT-4 before exposing acceptance. Add the independent evaluator and evidence projector before enabling real delivery. Exercise improvement rollback against a held-out mission. Enable root promotion only after IT-6 and IT-7 pass against a disposable parent repository.

**Release evidence.** For each SPEC, record the first failing test, implementing change, passing rerun, impacted regressions and independent decision. Bind all outcomes to source and environment identity. Compute coverage as satisfied mandatory obligations divided by applicable mandatory obligations, with raw counts and the list of exclusions. Keep assertion coverage distinct from line and branch coverage. The vectors in this document are design inputs to the test generator.

**Worked acceptance trace.** Given IT-1, select the decision for the enclosing ring and follow its check links to the failed composed price test. That test cites SPEC-10 and its two versioned input artifacts. Each artifact resolves to its child assignment, input and local check. Following SPEC-10 upward reaches F4 and F6, M1/M2/M4 and the D2 composition deficit. In the opposite direction find every affected parent by indexing artifact consumption. Retain both passing local decisions while holding the enclosing delivery.

**Reference transition rule.** Admit a command using (actor, run, assignment, attempt, operation ID). Compare the expected state version to durable state. Reject a stale mutation without publishing a ready event. Validate payload references and authority before modifying aggregate state. On a successful transition append the prior and new state, command identity and evidence references to the ledger. Commit the outbox entry in that same transaction. A subscriber that has already applied the event returns its recorded disposition. After an uncertain external effect, inspect the target before retrying.

**Configuration authority.** The mission owner supplies objectives, numeric budgets, deadline, acceptable risk, intended-use oracle and release authority. The deployment owner selects enforceable sandbox backends, identity provider, evidence storage and retention. A missing required decision puts the affected transition on hold. Persist the resolved configuration and input versions with the assignment.

## Source editions

- `Adaptive-AI-Workforce-Operating-Model-0.0.2-draft-r1.pdf`
- `Adaptive-AI-Workforce-Operating-Model-0.0.2-draft-r1.png`
- `Adaptive-AI-Workforce-0.0.1-Final-Engineering-Specification.md`
- `Adaptive-AI-Workforce-All-Drafts-Comparison-and-Resolution.html`
- `Adaptive-AI-Workforce-R6-to-0.0.1-Review-and-0.0.2-Plan.md`
