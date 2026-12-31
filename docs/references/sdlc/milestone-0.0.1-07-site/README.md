# Hanaden ComBoard 0.0.1

A local Rust workspace for recursive Kanban, evidence-backed micro-TDD and trusted worktree management. The development baseline is usable on Linux. Read [verification and limits](ecosystem/STATUS.md) before enabling agents.

**Start here** — [Ecosystem project](ecosystem/README.md) · [Technical site](ecosystem/site/index.html) · [Agent guide](AGENTS.md) · [Contract graph](projects.json) · [Decisions](ecosystem/DECISIONS.md).

## First run

From the extracted release on Debian 13 x86-64, run the prebuilt CLI without a server or credentials.

```bash
./bin/comboard demo
export CB_DB="$(mktemp -d)/board.db"
./bin/comboard apply examples/iteration.ndjson
./bin/comboard state
./bin/comboard replay
./bin/comboard metrics
```

The demo ends with eight verified receipts. The apply step persists those commands. Keep the database outside a worktree.

For a Git checkout, review the MISE configuration and provision Rust 1.92.0 with Cargo and Just 1.59.0. Install a C compiler, linker, Git and jq. Fetch once with `cargo fetch --locked`. The source distribution includes the vendored dependencies. From the root run `just interfaces`, `just layers`, `just verify`. Without Just use `cargo xtask layers` and `cargo test --workspace --all-features --frozen`.

The Git workspace excludes prebuilt binaries and vendored external code. Local use does not require GitHub, a model account or a hosted pipeline. The application is Apache-2.0. The Hanaden visual assets retain their original notices. See third-party licenses in the vendor directories of the offline distribution.
