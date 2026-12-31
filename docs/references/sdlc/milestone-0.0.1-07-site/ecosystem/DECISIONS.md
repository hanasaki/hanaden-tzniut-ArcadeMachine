# Engineering decisions

## One owner per fact

The ecosystem defines composition and the release order. Kanban owns planning, availability and assignment records. The orchestrator grants host lifecycle operations. Git implements them. The jail supplies process isolation. Security decides whether a local command may enter the transaction. Reporting records results. Separate contracts allow all of these to be tested without connecting every implementation to every other implementation.

## Execution and trust

Use Bubblewrap for local per-process development isolation when the capability probe passes. Use Docker, Compose or Kubernetes for reproducible packaging and environmental qualification. Neither mechanism substitutes for identity verification. Never grant an agent the shared bare repository, credentials, Docker socket or a cluster service token. Firecracker remains a candidate for hostile workloads. An independent verifier should rerun generated code in an appropriately isolated environment.

## Data and transport

SQLite is the single transactional store. A competing claim changes a small group of rows. The ledger serializes writers before eligibility checks. WAL needs a single-host filesystem with correct locking. Benchmark contention, tail latency, recovery and retention at realistic event rates. Consider exported Parquet and DuckDB only if historical analytics justify the cost. No PostgreSQL or external telemetry service is required.

Local NDJSON is the stable process protocol. The optional Zenoh demonstration uses TCP loopback. Remote command transport, REST, MCP, live model services and distributed coordinator failover remain future interfaces. Never infer task completion from a transport acknowledgment.

## Tools and portability

MISE pins development tools. Just names workflows. Cargo owns Rust builds. Bacon provides optional developer feedback through Cargo and remains outside runtime images. Use exact dated nightly only for optional Cargo -Zscript. Rhai is excluded. VS Code, CodeLLDB and Codex consume the same CLI and tasks.

Docker Engine, BuildKit and Compose are the reference path. Podman and Buildah are alternate rootless candidates. Podman Compose requires an external provider. nerdctl is the containerd operator interface and needs buildkitd for builds. Finch is an optional desktop developer frontend. Moby is upstream infrastructure. Bottlerocket is a potential deployment OS. SOCI is deferred until measurements justify lazy loading. Kustomize owns cluster overlays with k3s and Minikube as local targets.

## Price and improvement

Every swarm assignment selects the cheapest eligible offer independent of vendor. The catalog must reflect actual capability, context, availability, currency, freshness, input and output estimates, fixed fees and spend ceiling. Do not automatically escalate to an expensive model. Capture actual vs estimated cost outside the fixture adapter. Evaluate improvements as ordinary cards with a baseline, a hypothesis, protected examples and a reversible change. Require independent evaluation before promotion.

## Daily maintenance policy

A future daily discovery worker checks RustSec, upstream releases, image advisories and license changes. Applicable security fixes receive priority. Reproducible bug fixes enter qualification, and features require measured value. Create an isolated candidate and update only affected pins. Rebuild from clean inputs, run all regressions, verify deployment and promote only permitted changes. Preserve the preceding manifest and evidence. No rolling latest version, forced live upgrade or scheduled task is active in this snapshot.
