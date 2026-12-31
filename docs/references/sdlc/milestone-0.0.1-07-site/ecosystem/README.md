# Ecosystem project

The ecosystem governs project relationships, construction and release evidence. It has its own Rust tool under `ecosystem/xtask`, zero application dependencies, and no authority over a live card. The orchestrator governs runtime behavior. The CLI is the composition root.

## Start from an empty machine

1. Use Linux x86-64 with a C toolchain, CA certificates, curl, tar, xz, Git, jq and Bash. The host jail also needs Bubblewrap with permitted unprivileged namespaces. Pandoc and GNU tar are documentation build tools.
2. Review the bootstrapper, MISE declarations and pinned checksums. Run `installation/bootstrap.sh` or use an existing MISE installation with `mise install --locked`. Activate the project environment. Set `MISE_ARCHIVE` to a pre-downloaded archive for the bootstrap step. Tool provisioning may still need a network connection.
3. For a source checkout run `cargo fetch --locked` once. For the fully vendored archive skip that step. The archive adds Cargo source replacement to the checkout's alias configuration. Use a pre-provisioned compiler for a completely offline rebuild. Never point at a shared writable Cargo cache from a jail.
4. Run `just doctor`, `just graph`, `just interfaces` and `just layers`. Run `just build` and `just demo`. The native release app is target/release/comboard unless CARGO_TARGET_DIR overrides the target path.
5. Run `just verify` for native qualification. Run the deployment and sandbox checks separately on provisioned hosts. The aggregate release gate must remain blocked when any required environment is unavailable.

## Ownership and dependency rules

Cargo declarations own build dependencies. Cargo.lock pins external sources. The generated projects.json comes from cargo metadata. The authority registry owns the association of each named fact to its defining artifact. A generated index may repeat a value with provenance. Competing policy definitions are prohibited. Use `cargo xtask generate` after a deliberate graph change and review the result. The verify command checks for missing, repeated or misowned registry entries and graph drift. It cannot prove semantic equivalence of free prose.

Build contract-only crates first. A pending adapter must reject unsupported operations. A test consumer may substitute a local implementation. Build providers only after those tests pass. The runtime coordinator depends solely on internal APIs. Only the application composition root links its concrete providers. The lifecycle provider consumes the independent compiler at build time. Runtime cycles and provider-to-provider normal dependencies are rejected by the graph check.

## First red to integrated green

Read evidence/first-red.txt and evidence/green.txt. The original pending adapter rejected a zero-capacity board as UNIMPLEMENTED. The test demanded INVALID_BOARD. The real adapter satisfies the same assertion. Run `just dogfood` to check the original failure, rerun the current micro-test, evaluate the recursive regression suite, record the review fixture, back up the database and replay the restored copy. The fixture demonstrates system behavior. An independent human still owns a real promotion decision.

## Local Git strategy

Start with a local main integration branch. For a bare repository, keep .bare private and operate the CLI from a checked-out integration worktree. The Git provider creates a sibling directory ending in -worktrees. Assignments use micro/AGENT_SPEC and persist through retries. Use host-controlled fast-forward merges for a linear candidate. A diverged candidate must be reconciled separately, reviewed and retested. Milestone branches retain the accepted history at 0.0.1. GitOps applies to reviewed deployment manifests and immutable image references after qualification. No controller or hosted repository is required.

## External host integration

Spawn `comboard stdio` as a child, with CB_DB set to a writable local file. Write one JSON request and newline, flush, read one line and check ok. Close stdin for orderly shutdown. Reuse the same ID only for an identical request. For a changed intent send a new ID. Each command commits independently. The receipt is authoritative even when delivery of its notification fails. For Rust embedding, use cb_cli::App with a Config, or implement the narrower service traits. No network service is bound by default.

## Verification order

The layers file is produced from the actual workspace. Layer testing includes previously compiled dependencies incrementally. A suite may hold one test or nested suites. Scope labels such as unit, integration, property and acceptance never alter the aggregation rules. Keep reruns separate from unique leaf counts. Run every mandatory regression suite for version, toolchain, image, security and dependency changes. Compare before and after results under the same conditions.
