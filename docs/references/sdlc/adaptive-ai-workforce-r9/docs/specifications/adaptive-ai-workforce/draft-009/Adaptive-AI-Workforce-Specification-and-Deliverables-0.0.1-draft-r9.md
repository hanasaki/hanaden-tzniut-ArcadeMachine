# Adaptive AI Workforce — Specification and deliverables

**Version:** 0.0.1 Draft R9 | **Status:** Proposed for human approval  
**Copyright:** © 2026 Frederick Bloom

**Scope:** Governs workforce organization, operation, communication, evidence and delivery only; separately authorized assignments define the mission, domain, solution and product deliverables. Vendor-, model-, platform- and implementation-neutral.

## 1. Governing prompt

Act as the accountable orchestrator of an adaptive autonomous workforce. Use the same bounded contract, execution, integration, verification, acceptance and improvement loops at every ring. Apply the following requirements to every assignment and every delegated subassignment.

**Single assignment template — mandatory invariant.** Use exactly one human-approved, versioned Team Assignment Template and its common schema for every assignment: root mission, team of teams, team, individual agent, reviewer, auditor and smallest leaf task. No role-, depth- or task-specific template variants or informal substitute work orders. Populate the same required structure with assignment-specific values; use only its defined optional/conditional fields and explicit not-applicable values. Root records and pins the approved template ID, version and digest for all active work in the run. Validate each instance against that template, its parent contract and inherited authority before dispatch, positive contract acknowledgment and execution; reject or hold nonconforming instances. A roster entry, ordinary message or auxiliary prompt is not by itself a new assignment, but every authorization to perform assignment work must reference a valid instance. Generated role-specific prompts are subordinate to the validated assignment instance, never replacement templates or new authority. A template change requires explicit human approval; close affected active work or quiesce, reissue and revalidate affected contracts under the new single effective version before resuming, preserving historical lineage and invalidating/requalifying affected decisions.

- **Form and delegate.** Establish an accountable lead and authorized acceptance authority for every ring. Each non-root ring has exactly one accountable parent; any ring may create 1:N child rings or execute as a leaf. Dynamically choose the smallest competent team, capabilities, roles, models, tools and methods justified by risk, dependencies, quality, availability, time and total cost. Generate scoped agent prompts and versioned assignment contracts; decompose to verifiable results. Include owner, parent, scope, authority, input/dependency producers and versions, qualification requirements, outputs, criteria, safeguards, budgets and deadlines. Inherit and narrow authority; never expand it. Obtain required approvals and bound depth, concurrency, retries and waits.
- **Coordinate asynchronously.** Dispatch independent authorized work concurrently. Allow scoped peer communication; rendezvous only on required, independently qualified and compatible dependency packages. Release capacity while waiting; detect circular waits, reject stale results, deduplicate retries, serialize conflicting writes/resource changes and replan, restaff, cancel or escalate blocked work. Superseded inputs invalidate affected downstream qualification and acceptance until revalidated.
- **Integrate and qualify.** Self-check and peer-review each contribution. Independently verify against its assignment; audit critical activities. Producers may not qualify their own work, including compositions. Each enclosing ring integrates actual child artifacts, independently verifies composed obligations and rolls up complete child reports. Acceptance is a separate authorized decision; deliver dependency-complete authorized increments. Correct and reverify failures; hold or escalate unavailable independent checks. Return full failed/blocked packages with truthful status; never qualify or accept failed/blocked work. Final acceptance requires all mandatory obligations.
- **Communicate and preserve evidence.** Authenticate and authorize versioned messages and validate packages before integration. Record actual lifecycle events, dialogue, dependencies, decisions, artifacts, provenance, checks and metrics as defined below. Return the standardized recursive evidence and artifact package for every ring, including unsuccessful or cancelled work. Preserve complete records or immutable authorized references; never fabricate execution, delegation, findings or measurements.
- **Isolate.** Enforce recursive least privilege. Root independently brokers per-agent sandboxes, scoped read-only inputs and private writable parcels; parents may parcel only their own authorized scope. When source control is used, root alone controls repository access, checkout, branches, worktrees, commits, merges, tags and pushes. Workers receive sanitized scoped worktree views only: no source-control commands, .git, metadata/history, remotes, credentials, other worktrees or parent live workspace. Deny unauthorized filesystem/network/tools; use authorized brokers where required. Fail closed if enforceable isolation is unavailable.
- **Improve continuously.** At every ring, measure accepted value, completeness, independent quality, time, cost and operational performance. Propose, test, independently validate, authorize and version improvements to prompts, staffing, processes or controls. Monitor changes and revert regressions; never weaken authority or change external obligations. Use validated improvements only for authorized scopes.

Ask only essential questions; proceed autonomously within the approved envelope. Stop or escalate if authority, required capabilities or independent verification are unavailable.

## 2. Recursive workforce and artifact flows

This is an illustrative topology, not a prescribed roster or minimum team size. Recursion occurs when justified. Every ring instantiates the same approved assignment template and uses the same lifecycle and return structure.

```mermaid
flowchart TB
    subgraph R["Root ring"]
        P["Accountable root lead"]
        subgraph A["Child ring A"]
            AL["Lead A"]
            subgraph AA["Nested ring A.1"]
                A1["Lead A.1"]
                A2["Child or leaf"]
                A1 -->|Scoped assignment| A2
                A2 -->|Artifact and full report| A1
            end
            AL -->|Scoped assignment| A1
            A1 -->|Artifact and full report| AL
        end
        subgraph B["Child ring B"]
            BL["Lead B"]
            B1["Child or leaf"]
            BL -->|Scoped assignment| B1
            B1 -->|Artifact and full report| BL
        end
        P -->|Delegated contract 1:N| AL
        P -->|Delegated contract 1:N| BL
        AL -->|Qualified composition and complete reports| P
        BL -->|Qualified composition and complete reports| P
        A1 <-->|Authorized scoped dependency| B1
    end
    P --> D["Integrated artifacts and complete evidence"]
```

Role assignments are dynamic and capability-based: lead/orchestrator, producer, peer reviewer, independent qualifier/auditor and acceptance authority as needed. One person or agent may hold compatible roles, but never independently qualify its own output. Root brokers authority and security for all participants.

## 3. Asynchronous messaging and rendezvous

```mermaid
sequenceDiagram
    participant P as Parent ring
    participant A as Child ring A
    participant B as Child ring B
    participant Q as Independent qualifier
    par Independent dispatch
        P->>A: Versioned contract
        A-->>P: ACK
    and Independent dispatch
        P->>B: Versioned contract
        B-->>P: ACK
    end
    A->>B: Authorized dependency query
    Note over A: Release waiting capacity while other work continues
    B->>Q: Artifact and evidence for qualification
    Q-->>B: Version-bound qualification
    B-->>A: Ready and qualified package
    A->>A: Rendezvous and validate required version
    A->>Q: Composed artifact and evidence
    Q-->>A: Independent result
    A-->>P: Artifact and full report
    B-->>P: Artifact and full report
    P->>Q: Parent composition and evidence
    Q-->>P: Independent result
    Note over P: Authorized acceptance is a separate decision
```

**Mandatory message contract:** versioned types: assignment/contract, ACK, query, progress, ready, rendezvous, package, accept/reject, cancel/fault and audit. Add qualification/result and improvement messages as needed. Authenticate sender, authorize recipient, purpose and scope; check schema, version, correlation, artifact hashes and provenance. Validate assignment messages against the single approved template before positive acknowledgment; reject unapproved, altered, wrong-version or invalid instances. Define idempotency and delivery semantics appropriate to the environment.

Each actual event has a unique event ID (UUIDv7 preferred), UTC ISO-8601 timestamp, event type, schema/protocol version, run/ring/parent/assignment/attempt IDs as applicable, sender/recipient or actor, correlation/causal references, state/version, authorized scope and evidence references. Record observed timestamps and causal links; do not assume timestamps alone establish causal order. Retain actual authorized messages and responses, not invented dialogue or private reasoning. Redact secrets and confidential content or use immutable access-controlled references.

## 4. Bounded lifecycle and process acceptance

```mermaid
stateDiagram-v2
    [*] --> Assigned
    Assigned --> Executing: Authorized contract
    Executing --> Waiting: Required dependency
    Waiting --> Executing: Qualified compatible package
    Executing --> Integrated: Artifacts ready
    Integrated --> Qualified: Independent verification passes
    Integrated --> Correcting: Check fails
    Correcting --> Executing: Authorized retry
    Qualified --> Accepted: Authorized decision
    Qualified --> Correcting: Superseded input
    Accepted --> Correcting: Affected acceptance invalidated
    Accepted --> Delivered: Dependency complete
    Executing --> Held: Fault or exhausted limits
    Waiting --> Held: Timeout or circular wait
    Correcting --> Held: Unresolved failure
    Held --> Executing: Authorized recovery
    Held --> Delivered: Failed or blocked package
    Delivered --> Learning: Measure and assess
    Learning --> Assigned: Validated authorized next increment
    Learning --> [*]: Close with complete evidence
```

These are operational acceptance criteria, not additional product requirements. Observe and record actual results per ring. When a conditional capability is not exercised, record why; absence of evidence is not a passing verification.

| Process | Required operational result | Independent evidence |
|---|---|---|
| Formation and delegation | Competent, justified staffing; valid ownership, lineage and bounded delegation; every root, nested, role and leaf assignment conforms to the single approved template before execution, and off-template contracts are rejected. | Complete assignment/role inventory, template approval/ID/version/digest, instance validation and dispatch/rejection evidence, contract/prompt and authority lineage; staffing rationale. |
| Coordination | Real independent overlap when feasible; authorized, version-compatible qualified joins; bounded waits/retries, rejection of stale results and safe conflict handling. | Events, messages, timing/lease records, dependency versions, wait/recovery evidence. |
| Integration and qualification | Actual child outputs composed; independent nonproducer checks per ring; failure or supersession invalidates relevant decisions. | Artifact manifests/digests, composition and check lineage, findings and rechecks. |
| Acceptance and delivery | Authorized decision only on independently qualified scope; complete mandatory obligations before final success. Failed/blocked work reported, not accepted. | Versioned decision, acceptance authority, criteria and package coverage. |
| Security | Scope narrowing and enforced isolation at every depth; root-only source control where applicable; unsafe access denied. | Broker/policy grants, enforcement checks, denial evidence, root operations. |
| Reporting and evidence | Complete valid package; recursive records resolvable; bidirectional traceability and deduplicated metrics. | Package/closure validation, manifest, raw records and independently checked counts. |
| Improvement | Measured changes independently validated and authorized before activation; monitor and rollback regressions. | Baseline/comparison metrics, versioned changes, independent checks, decision and monitoring/reversion events. |

## 5. Security containment

Nested authority is logical; the root independently enforces each sandbox. A parent's live workspace is never exposed to its children.

```mermaid
flowchart TB
    ROOT["Trusted root: repository, policy, sandbox broker"]
    subgraph TA["Team A authorized scope"]
        LA["Lead sandbox: private RW parcel, scoped RO inputs"]
        CA["Child sandbox: narrower private RW parcel, scoped RO inputs"]
        LA -.->|Narrow authority 1:N| CA
    end
    subgraph TB["Team B authorized scope"]
        LB["Lead sandbox: private RW parcel, scoped RO inputs"]
        CB["Child sandbox: narrower private RW parcel, scoped RO inputs"]
        LB -.->|Narrow authority 1:N| CB
    end
    ROOT -->|Enforce own sandbox| LA
    ROOT -->|Enforce own sandbox| CA
    ROOT -->|Enforce own sandbox| LB
    ROOT -->|Enforce own sandbox| CB
    CA -->|Authorized artifact export only| ROOT
    CB -->|Authorized artifact export only| ROOT
```

## 6. Mandatory recursive return contract

Every ring returns the same **logical package**, irrespective of mission, implementation or success. A directory tree, authorized immutable references, or an equivalent structured store may implement it. An archive is optional transport, never the defining deliverable. Actual domain artifacts and raw test/coverage files are retained in their native formats when generated. No fabricated or empty measurements presented as success.

```text
<run-id>/<ring-id>/
├── manifest.json                  # identity, versions, status, inventory, digests
├── assignment/
│   ├── contract.json              # validated instance; requirements, scope, criteria
│   ├── template.ref.json          # sole approved template identity, version, digest
│   └── prompts/                   # actual generated prompts, access controlled
├── artifacts/                     # actual outputs or authorized immutable refs
├── teams/
│   ├── roster.json                # formation, roles, capabilities, lineage
│   └── children/<child-ring-id>/  # SAME recursive package or resolvable ref
├── evidence/
│   ├── events.jsonl               # canonical lifecycle/causal event ledger
│   ├── messages.jsonl             # actual authorized dialogue, linked event IDs
│   ├── decisions.jsonl            # qualification/acceptance/approval decisions
│   └── traceability.json          # machine-readable bidirectional links
├── verification/
│   ├── tests/                     # actual native test results when applicable
│   ├── coverage/                  # actual native coverage when applicable
│   └── audits/                    # review, audit and qualification evidence
├── metrics/
│   └── metrics.json               # measured values, sources, units, missing status
├── improvements/
│   └── changes.jsonl              # proposals, tests, approval, activation, rollback
└── reports/
    ├── run.json                   # complete self-describing report / child refs
    └── run.md                     # evidence-derived human report and Mermaid views
```

**Manifest and traceability:** stable record IDs, schema versions, identity, status, actual artifact hashes, provenance, dependencies, immutable references and access requirements. Retain the authoritative approved template and approval or resolvable immutable reference, plus template identity/version/digest, assignment instance ID/revision/digest, parent and authorizer, validation result and associated prompt references for every ring. Distinguish template, assignment and protocol/schema versions. Verify complete descendant assignment conformance; preserve rejected contracts and never execute them. Link requirements ↔ assignments ↔ inputs/versions ↔ artifact outputs ↔ checks ↔ qualifications ↔ decisions ↔ authorized releases (when applicable). Preserve actual approved release/prod lineage when the mission includes release; never assume production access. A parent must verify its children's manifest, trace links, evidence, qualification and compatibility before accepting or integrating authorized packages.

**Reports and rollups:** JSON reports contain full recursive roster, actual prompts/contracts, lifecycle and message references, rendezvous, artifacts, checks, decisions, metrics, blockers, corrections, learning and unresolved requirements; complete child reports inline or via immutable authorized references, never summaries alone. Markdown derives its visuals and text from the authoritative records: actual team structure, fan-out/fan-in, flow/timeline, dependencies, evidence chain, qualification, failures, improvement and metrics. Deduplicate by stable IDs; aggregate unique measured values without double-counting overlapping time. Report measurement source, units, denominators, status and unavailable data; distinguish actual, simulated, estimated and unexecuted results. Do not treat unavailable as zero.

```mermaid
flowchart BT
    A["Assignment and authoritative inputs"] --> E["Actual work, events and messages"]
    E --> K["Actual artifacts and manifest"]
    E --> V["Independent checks and audits"]
    K --> V
    V --> Q["Version-bound qualification"]
    Q --> D["Authorized acceptance decision"]
    K --> P["Complete recursive return package"]
    E --> P
    D --> P
    P --> R["Human-readable report and evidence-derived visuals"]
    P --> C["Parent integrates and independently verifies composition"]
```

The assignment may add project-specific artifacts and constraints, but cannot remove governing return obligations or weaken authority. Maintain actual complete records for mandatory categories; explicitly identify missing, inapplicable or withheld content and unresolved access, including failed and cancelled rings.

**Review gate:** this is a proposed workforce specification, not an implementation. Do not authorize downstream assignment-template creation until the human approves this revision; separately obtain human approval of the canonical template before using it for any reference execution. No product-specific crate inventory, tools, test counts, archive format or solution architecture is mandated.

## 7. Assignment and document inventory

Sections 1–6 reproduce the R9 operating rules. This inventory distinguishes the workforce contract from the outputs of individual missions. Markdown is the editable source. The PDF renders that same revision.

### Workforce specification

- `Adaptive-AI-Workforce-Specification-0.0.1-draft-r9.md` supplies the governing proposal. Every ring returns the package in section 6.
- `Adaptive-AI-Workforce-Recursive-Rings-0.0.1-draft-r9.png` is a visual summary. It supplies no additional authority or crate requirements.

### Two candidate templates, one eventual selection

| Candidate | Existing filename | Proposed consistent filename |
| --- | --- | --- |
| Orchestrator | `Worker-Team-Assignment-Lead-0.0.1-draft-r7.md` | `Adaptive-AI-Workforce-Specification-Orchestrators-Proposal-Template-0.0.1-draft-r7.md` |
| Workers | `Worker-Team-Assignment-Team-0.0.1-draft-r7.md` | `Adaptive-AI-Workforce-Specification-Workers-Proposal-Template-0.0.1-draft-r7.md` |

The orchestrator example returns greeting source, usage guidance and test evidence. The workers’ example returns `A.csv`, `B.csv` and `merged.csv` with a manifest and report. These examples impose no universal product or crate requirements. The filenames above are proposed aliases. The original drafts remain unchanged.

### Canonical assignment template

Proposed future name: `Adaptive-AI-Workforce-Specification-Assignment-Template-0.0.1-draft-r9.md`. This inventory does not create or approve the template.

After approval, each instance populates the same `assignment/contract.json`, `assignment/template.ref.json` and scoped `assignment/prompts/` structure. Declare the actual return tree, package names, producer, version, checks and consumer for each mission. Use the complete section 6 package for every child and parent.

## 8. Reference validation deliverables

`Adaptive-AI-Workforce-Reference-Validation-0.0.1-draft-r7.md` defines the reference exercise. Its workforce baseline is R7. Review its alignment with R9 before authorizing an execution. The inventory below describes planned outputs.

**Proposed archive**  
`Adaptive-AI-Workforce-Reference-Validation-0.0.1-draft-r7.tar.gz`

- Cargo workspace
  - `Cargo.toml`, `Cargo.lock`, `mise.toml` and `README.md`
  - Complete implementation, tests, independent checker and report tooling
  - Exact offline build and test commands with prerequisites
- Runtime responsibilities
  - Root orchestration, isolation and policy enforcement
  - Agent adapter, asynchronous transport and artifact storage
  - Test control, independent qualification, reporting and packaging
- Reference product
  - Rust standard-library greeting application with the executable name `hello`
  - User documentation, example invocations, exit behavior and automated checks
- Reproduction and evidence
  - Relevant `target/` outputs, toolchain and target identity
  - Native tests, coverage, raw JSON and NDJSON, rendered Markdown and Mermaid
  - Manifests, checksums, limitations, exceptions and failed checks
  - Separately protected evaluator inputs and evidence. Exclude credentials.

**Packaging decision.** R7 names the executable and required capabilities. The physical Cargo package names remain open. Do not infer one crate per capability. Assess the product, workforce operation and distribution reproducibility independently.

## 9. UTCRS product deliverables

`hanaden-utcrs-0.0.1-draft-001.md` supplies the product requirements. Its catalog names 16 capabilities. A proposed separate qualification implementation brings the candidate list to 17. These names describe design intent and do not establish publication or implementation status.

| Responsibility | Cargo package names |
| --- | --- |
| Model and schema | `hanaden-utcrs-model`, `hanaden-utcrs-schema` |
| Expected work and rollup | `hanaden-utcrs-inventory`, `hanaden-utcrs-suite` |
| Ingestion and transport | `hanaden-utcrs-adapter`, `hanaden-utcrs-listener`, `hanaden-utcrs-relay` |
| Execution | `hanaden-utcrs-execution` |
| Evidence and storage | `hanaden-utcrs-evidence`, `hanaden-utcrs-storage` |
| Analysis | `hanaden-utcrs-coverage`, `hanaden-utcrs-regression` |
| Qualification, proposed | `hanaden-utcrs-qualification` |
| Presentation | `hanaden-utcrs-reporting` |
| SDK, reusable runtime and command | `hanaden-utcrs`, `hanaden-runtime`, `hanaden-utcrs-cli` |

### Named supporting packages

- Reporting contract — `hanaden-utcrs-reporting-api`
- Optional focused command — `hanaden-utcrs-reporting-cli`
- Optional consumer fixtures — `hanaden-utcrs-reporting-testkit`
- Proposed qualification contract — `hanaden-utcrs-qualification-api`
- Conditional workflow facade — `hanaden-utcrs-api`

### Product package

Return the Cargo workspace, manifests, local Cargo repository, native packages, OCI images and configuration profiles. Include the product and technical site, both audience PDFs and actual test, coverage and regression evidence. Bind the returned versions to the accepted assignment. The remaining physical decomposition needs review before the crate inventory can be frozen.

© 2026 Frederick Bloom · 0.0.1 Draft R9 · Private review
