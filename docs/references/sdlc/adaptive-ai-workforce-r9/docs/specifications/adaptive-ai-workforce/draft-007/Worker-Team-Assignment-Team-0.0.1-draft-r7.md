# Worker team assignment

**Hanaden · 0.0.1 · draft r7**

Copy this form for each assignment. Replace the bracketed prompts, overwrite the fictional examples (never log them as actual events) and repeat rows as needed. An individual or a team can fill any role.

## 1. Assignment agreement

| Field | Fill in | Example |
|---|---|---|
| Identity | [ID, revision, parent ID, upstream criterion] | W4 r1, under W1, criterion C3 |
| Outcome | [Who needs what result and why?] | Training coordinator needs a list of missing attendance records before issuing certificates. |
| Inputs and limits | [Fixed inputs, access, exclusions, effort limit] | Read roster v3 and sign-in log v2. Leave sources unchanged. No certificate decisions. Four worker-hours total. |
| Return | [Deliverables, destination, deadline, time zone] | Reconciliation CSV and evidence index in W4 by 16:00 UTC on 8 June 2026 |
| Acceptance | [Criterion IDs and observable tests] | C1 — Each of the 12 roster IDs occurs exactly once, with no extras. C2 — Each status matches the number of sign-ins for that ID. |
| Shared rules | [Interface, definitions and dependencies] | CSV columns are ID, status, log row references. Zero matches means missing, one means present, multiple means review. Preserve leading zeros. |

**Delegation** [Approved authority, staffing rationale, depth, concurrency, retry and wait limits]. Example — Jo allows Ari two parallel readers because the deadline is tight and the ranges are independent. Allow two levels below Ari, two simultaneous workers total, one retry per task and a 15-minute wait before escalation. Use a leaf unless further division is authorized and justified.

**Scoped prompt** [Issue one versioned instruction per worker with the inherited agreement, narrower permissions, dependencies and checks]. Example — “Lin, under W4.A r1 use only Jo’s qualified roster v3 and log v2. Reconcile 001–006 against C1 and C2. Return A.csv and the full evidence package by 14:00 UTC. Flag ambiguity without changing the sources.”

## 2. Roles and decisions

Name one accountable owner for each duty. Combine compatible duties. Keep the verifier independent of production and integration for the result being checked.

| Role | Assigned to | Responsibility | Example action |
|---|---|---|---|
| Assigning parent | [Name] | Sets boundaries, resolves scope questions within authority and receives the result. | Jo confirms which roster version governs. |
| Team lead | [Name] | Agrees to the assignment, allocates work and resources, tracks dependencies and owns the consolidated return. | Ari assigns two ranges and reserves time for review. |
| Worker | [Name per branch] | Owns a bounded result, checks it, reports blockers and supplies evidence. | Lin flags two sign-ins for ID 004 and cites both rows. |
| Integrator | [Name] | Combines returns, reconciles conflicts and records the exact candidate version. | Ari detects a missing ID at the range boundary and requests correction. |
| Independent verifier | [Name] | Rechecks each criterion against original inputs, records discrepancies and retests changes. | Sam independently counts sign-ins for all 12 IDs. |
| Learning owner | [Name] | Captures a finding, assigns a change and checks whether it helped. | Lin tests a revised import rule on the next roster. |
| Root orchestrator | [Name] | Enforces access and isolation for every agent. | Rae gives Lin a private output directory and scoped read-only extracts. |
| Peer reviewer | [Name] | Reviews the approach and reports omissions. | Dev checks Lin’s multiple-match rule against the agreement. |
| Critical activity auditor | [Name] | Independently checks high-risk actions against permissions. | Sam checks the access log for source writes. |
| Acceptance authority | [Name and mandate] | Decides after qualification. | Jo holds W4 until C1 and C2 both pass. |
| Evidence owner | [Name] | Maintains the event ledger, manifest, traces and complete reports. | Ari links A.csv to W4.A r1 and its checks. |

**Safeguards** [Approved tools, input and output boundaries, approvals, isolation check]. Example — Offline CSV reader only, no network, root verifies isolation before dispatch. Stop if it fails. Each parent can only narrow access. For versioned source, root alone controls Git and worktrees. Supply sanitized views without repository metadata, credentials, sibling files or live parent workspace.

## 3. Dispatch and coordination

| Branch / owner | Scope and criteria | Ready when | Return and due time | State / evidence |
|---|---|---|---|---|
| [ID / owner] | [Boundary / tests] | [Dependency] | [Artifact / deadline] | [State / link] |
| W4.A / Lin | 001–006, C1 and C2 within range | Inputs fixed | A.csv by 14:00 UTC | Returned / A-check |
| W4.B / Dev | 007–012, C1 and C2 within range | Inputs fixed | B.csv by 14:30 UTC | Working / B-log |

Start each ready branch independently. Return results as soon as available. A worker who delegates becomes the parent of its children, passes down applicable limits and criteria, and returns one integrated, independently checked result with links to child evidence. For example, Dev can split W4.B at 009/010 and still owns all six IDs.

```mermaid
flowchart TD
    P["Assigning parent"] --> L["Team lead"]
    L --> A["Worker A"]
    L --> B["Worker B as parent"]
    B --> C["Child assignments"]
    C --> D["Integrate and verify B"]
    D --> Q
    A --> Q["Check required packages and versions"]
    Q --> I["Integrate actual artifacts"]
    I --> V["Independent verification"]
    V -->|Gap| L
    V -->|Verified| R["Lead returns package for authorized decision"]
```

**Updates** [Channel, checkpoints, escalation trigger and decision owner]. Example — Post each return in W4. Report conflicting source versions immediately to Ari. Continue unaffected work while Jo decides.

**Join** [Required package IDs, authorized producers, qualified versions, recovery owner]. Example — Ari needs Lin’s A v1 and Dev’s B v2 for roster v3. Check identity, authority, manifest, hashes and independent qualification before merging. Release capacity while waiting. Reject stale returns, reuse task IDs on retries, detect circular waits and serialize shared writes. Ari can cancel, reassign or escalate. Superseded inputs reopen affected checks and acceptance.

**Protocol** [Authorized channel, ledger location, message version]. Example — W4 private queue v1, ledger W4/events. Authenticate and authorize contracts, ACKs, queries, progress, ready signals, joins, packages, decisions, cancellations, faults and audits. Record actual event ID, UTC, sender, recipient, ring, parent, task, correlation ID, state, version and evidence. Share only scoped references with authorized peers. Exclude secrets.

## 4. Evidence and exceptions

Repeat this record for each criterion at each level. Verify the combined result separately, including interactions between branches. Recheck affected criteria when the candidate changes.

| Record | Fill in | Example |
|---|---|---|
| Production check | [Criterion, producer, version, method, expected and observed, evidence link] | C1, Ari, merged v2. Compare sorted IDs with roster v3. Expected 12 matching IDs, observed 12 with no differences. Run 18. |
| Independent check | [Criterion, verifier, version, method, observation, verdict, date, evidence link] | C1, Sam, merged v2. Count each ID and check for extras. All 12 occur once, zero extras. Pass, 8 June 2026, run 21. |
| Exception | [Criterion, impact, owner, action, escalation time, decision and next review] | C2 blocked. Log unavailable. Dev requests restored access by 15:00 UTC, then escalates to Jo. No waiver. |

Record missing checks as unverified. Hold or escalate unavailable checks. Never qualify or accept failed or blocked packages. Route failures to the responsible owner with the evidence and expected correction. Carry open exceptions into the parent return.

## 5. Return and learning

**Package** [Actual artifacts, manifest, full JSON report and access path]. Example — W4/merged.csv, manifest.json and report.json. Include stable IDs, version hashes, provenance, teams, prompts, contracts, events, joins, reviews, tests, audits, decisions, blockers, metrics and learning. Link contracts, artifacts, checks and decisions both ways in machine-readable records. Include complete child reports inline or by immutable reference accessible to the parent. Deduplicate events and metrics. Return complete reports even on failure.

**Decision rule** [Authorized increments and mandatory final criteria]. Example — No partial release. Jo may accept W4 only after independent qualification of both criteria. Deliver increments only when authorized and all their dependencies are satisfied.

- **Handoff** [Lead, recipient, version, links, verdict per criterion, open issues, requested decision]. Example — Ari to Jo, merged v2 and runs 18–21. C1 passed. C2 blocked. Request a deadline extension until the log is restored.
- **Parent decision** [Decision, authority, time, rationale, next owner and due date]. Example — Jo holds acceptance at 15:10 UTC on 8 June. Sam will recheck C2 by 10:00 UTC on 9 June after access resumes.
- **Measures** [Accepted value, quality, completeness, cost, time, operational performance]. Example — Zero accepted reports, zero ID defects, one of two checks passed, cost unavailable, 75 minutes elapsed, one blocked dependency.
- **Learning** [Observation, proposed change, owner, validation and destination]. Example — A spreadsheet dropped leading zeros. Lin trials checklist v2. Sam verifies that 001 survives a round trip. Jo approves future use within existing limits. Lin monitors the next batch and reverts to v1 on regression.
