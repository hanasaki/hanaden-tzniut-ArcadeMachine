# Operations and recovery

## Local commands

Use a fresh canonical path in CB_DB. Run `comboard init`, then `comboard apply examples/iteration.ndjson`. Inspect `state`, `events`, `metrics`, `health` and `replay`. The demo and suite fixtures are separate from your operational database. A repeated receipt ID is immutable even when rejected. Reissue a deferred request with a fresh ID after conditions change.

For an independent swarm example, use a separate database and apply examples/swarm.ndjson. Inspect cards.rules.selection. The synthetic zero-token-rate candidate still has a fixed cost, and the offline candidate must lose. A human host supplies actual quotes and dispatches a model externally.

## Worktrees

Use a clean trusted integration checkout and keep CB_DB outside it. Create the board, micro-card and claim. Run `comboard worktree add agent wip` once. Run `comboard worktree run agent wip /bin/sh -c 'pwd'` on a compatible Linux host. The agent sees /project. Repeat editing and observe the designated Red, Green and Refactor results on the same assignment. Host tools absent under /usr require a provisioned development host.

In Review, run `comboard worktree inspect agent wip`. Examine the full diff and test evidence. Submit a separate review request carrying the exact returned token in evidence and approve set to true. Run `comboard worktree commit agent wip` and capture its commit. Issue `comboard worktree integrate agent wip SHA`, rerun regression, release as the reviewer, then remove the worktree. Never hand the host's CLI or terminal to agents. A blocked jail must halt execution. No fallback. Keep nested repos, live secrets, symlinks to private paths, hardlinks and host sockets out of the source tree. Only existing top-level source entries are mounted. Create new top-level entries under trusted host control.

The disposable scripts/worktree-check.sh exercises stale approval rejection on a local fixture. Its host mode simulates an edit. Its jail mode actually requires a supported namespace environment.

## Containers

Build from source with `docker compose up --build -d --wait`. For a supplied image run `docker load -i hanaden-comboard-oci-0.0.1.tar.gz` then `docker compose up --no-build -d --wait`. Use `docker compose exec -T coordinator comboard health` and pipe commands into `docker compose exec -T coordinator comboard stdio`. Run `docker compose down` to retain the named volume. No HTTP endpoint is exposed. This image provides application commands, not the trusted Git host or compiler.

For Kubernetes load the exact same image into the test cluster or edit a reviewed overlay to reference a registry digest. Use `just k8s-render`, `just k8s-deploy`, `just k8s-test` in an isolated test context. The base needs a CSI driver with single-pod access. The single-node local overlay permits ReadWriteOnce. Keep one coordinator, use node-local storage or a single-node attached block device, and prohibit additional writers. Recreate avoids overlapping updates. In-cluster builds require the separately provisioned comboard-kube Buildx builder.

## Recovery

Stop writers. Run `comboard backup copy.db` with a new destination. Use `CB_DB=recovered.db comboard restore copy.db` and then `CB_DB=recovered.db comboard replay`. Compare the last receipt, application version, policy configuration and state before switching paths. Preserve the failed database and WAL. Restore the prior image with its matching backup if schema changes are incompatible. Never substitute a copied active DB file for a consistent backup.

If Git and the ledger disagree after interruption, stop. Compare worktree registration, HEAD, pending diff, reviewed token, assignment owner and committed receipt. Keep unmerged work. Require a fresh reviewed attempt after divergence.
