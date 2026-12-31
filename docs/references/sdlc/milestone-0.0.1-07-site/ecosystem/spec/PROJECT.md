# Ecosystem integration specification

**STRAT-001** Build one trusted local automation system from independently testable projects. Keep the workspace version fixed at 0.0.1. The first release has no earlier embedded revisions.

**DRIV-001** Work can begin with an API substitute while its provider is incomplete. **MOTI-001** Expose integration defects before real provider code is ready. **ARCH-001** Keep Cargo dependency edges acyclic and direct. A consumer imports only the contract of the service it needs. The CLI wires the selected implementations.

## Dependency hierarchy

```mermaid
flowchart TD
    A["Independent API crates"] --> B["Shared message types"]
    B --> C["Service contracts"]
    C --> D["Providers and coordinator"]
    D --> E["Lifecycle build with compiled FSM"]
    E --> F["CLI composition"]
```

The diagram describes build order. The generated crate graph enumerates the exact direct links. The ecosystem tooling is outside the application and takes the manifests as input.

## Feature and verification requirements

| Feature | Specification | Input | Expected result |
|---|---|---|---|
| API first | ECO-01 | Compile the orchestrator API with only its dependency closure | Pending returns UNIMPLEMENTED and a local substitute accepts the fixture |
| Incremental build | ECO-02 | Topologically process projects.json | All contract layers precede implementation layers |
| Dependency guard | ECO-03 | Inject a normal concrete provider into the coordinator | Verification fails before qualification |
| Authority guard | ECO-04 | Repeat one fact key in ownership.tsv | Verification fails |
| Artifact integrity | ECO-05 | Regenerate an unchanged snapshot | Identical compressed bytes with deterministic tar and gzip |
| Deployment | ECO-06 | Promote an OCI image to another container environment | Same digest and same behavioral suite |
| Traceability | ECO-07 | Start at any project page | Resolve owned contract, upstream contracts, behavior and expected outcomes |
| Self-consumption | ECO-08 | Complete a board for the original failed WIP guard | Record green, regression, review and restored ledger equality |
| Isolation | ECO-09 | Launch without namespace capability | Refuse execution and leave sources unchanged |
| Routing | ECO-10 | Offer multiple available eligible quotes | Select the lowest estimated total every time and preserve the evidence |

## Information ownership

The authoritative state diagram defines transition topology. Its supporting prose defines guards and evidence. API declarations own field shapes and service signatures. Schema DDL owns the physical ledger. A sequence describes an observable interaction. A flowchart describes the control structure. Do not infer missing cancellation, transactional guarantees or executable guards from layout. Incompatible artifacts fail validation. The current compiler accepts the restricted FSM only. Expanded ER, flow and sequence generation remains a separate qualification target.

```mermaid
sequenceDiagram
    participant O as Orchestrator
    participant G as Git adapter
    participant J as Jail
    participant R as Reviewer
    O->>G: Create one assignment checkout
    O->>J: Execute with source view
    J-->>O: Exit status and evidence
    O->>G: Stage and inspect
    G-->>O: Base and staged tree IDs
    O->>R: Present token and diff
    R-->>O: Accept exact token
    O->>G: Recheck and commit
    O->>G: Integrate verified commit
```

## Release governance

Designate a single principal to control each host operation. Worktree operations are host commands. A forged actor name never establishes production identity. The release manager must check the approved commit, merged content, complete suite evidence and applicable environment qualifications before promoting a candidate. A green in-memory fixture does not authorize deployment.

Every project snapshot must contain text-only contracts and expected results, upstream definitions, composition guidance, release history and integrity checks. Bundle previous immutable snapshots once, excluding their own history folders. The first snapshot is 001. Do not create an earlier release retroactively.
