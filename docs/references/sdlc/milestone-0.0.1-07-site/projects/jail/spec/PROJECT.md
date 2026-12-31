# Linux agent jail

STRAT-J1 confines the effects of each micro-specification to a disposable process and one persistent source assignment. The trusted controller remains outside this environment.

## Required behavior

**JAIL-01**  DRIV-J1 protects sibling work, Git history, host credentials and test evidence from accidental or untrusted modifications. MOTI-J1 avoids rebuilding a deployment image for each edit. Measure actual launch latency before claiming a speed advantage.

**JAIL-02**  ARCH-J1 accepts a resolved assignment through an interface. No scheduling, checkout, pricing, authentication, commit or release decision belongs here. Recreate the process per invocation while keeping the same checked-out files.

**JAIL-03**  FEAT-J1 launches Linux Bubblewrap with isolated namespaces, dropped capabilities, a new session, parent death coupling, a cleared environment, a temporary home and no shared network. Expose read-only /usr, a fresh /dev, /proc and tmpfs. Bind allowed immediate source children into /project. Keep its root read-only to prevent silently lost root-level files.

**JAIL-04**  SPEC-J1 omits top-level .git-prefixed entries, .env, var and target. Reject special or symlinked top-level mounts. Require a clean, trusted source tree without embedded repositories, nested mounts, secrets, sockets, hard links to external assets or mutable host services. No shared repository mount, host /etc, Docker socket or host home. Runtime tools must be available under /usr.

**JAIL-05**  SPEC-J2 fails closed when launch fails. The sandbox is a capability boundary for development, not a certified hostile-code isolation service. Resource quotas, stronger filesystem validation, trusted descriptor closure and hostile-tenant testing are release blockers. A restricted host may prohibit namespaces entirely.

## Acceptance vectors

| Case | Input and preconditions | Required observation |
|---|---|---|
| JAIL-T01 | Unknown assignment | No process launch |
| JAIL-T02 | Inspect planned mounts | No shared network, .git or /etc |
| JAIL-T03 | Live smoke in permitted Linux environment | Modify assigned source, fail Git discovery, see no host control socket |
| JAIL-T04 | Disable namespace support | Nonzero launch and source unchanged |
| JAIL-T05 | Reopen same assignment | Previous edits persist |

## Construction order

Read the published boundary and dependency list. Compile a consumer against an interface double before linking the provider. Run the cases above independently, then rerun them through the composed application wherever the port is externally observable. Capture inputs, observed outputs, process status and failure evidence for each case.
