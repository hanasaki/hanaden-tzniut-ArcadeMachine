# Reproduce the original Asteroid Belt 0.0.1

Copyright 2026 Frederick Bloom. Continuation prompt for a new ChatGPT Codex Cloud Linux session. This procedure was reviewed by static inspection. No build, test, branch, tag or deployment was executed for this proposal.

## Mission and authority

Reproduce the owner's original Asteroid Belt game and entire authored browser site. Prove fresh WASM compilation independently from separate clean checkouts. Run actual Chrome in a qualified loopback environment and verify online and offline play. Deliver the isolated branch and accepted tag with reproducible raw evidence. Give the owner separate verdicts for game binary, authored site, Chrome and unavailable provider data.

Use only `hanasaki/hanaden-tzniut-ArcadeMachine`. The pinned evidence commit on `recovery/0.0.2-alpha` is `20de1f1add71f0fc53227e78e4dc45f2424dd3af14e3106750336c872bbd9346`. Verify repository identity, full commit and ancestry; record the prompt revision separately. If the Git object format or ref is remapped, confirm the authoritative identity mapping and archive hashes before proceeding. Record the observed owner grant for execution, tooling and Git mutation. This prompt is a procedure, not standalone authorization. No other repositories, inherited legacy tool permission, 0.0.2 implementation, recovery branch changes, force operations, release, merge, or Site changes. The controller alone handles Git.

Proposed new branch `reproduction/0.0.1-original` and new annotated tag `reproduction/0.0.1-original-verified`. Bind exact names, local/remote visibility and push to the owner's grant. Use fresh worktrees and leave the owner's checkout alone. Check ref collisions before creation; only resume an exact authorized operation. Anchor the branch to the evidence commit. Tag only the exact accepted commit after gate completion. If authorized to push both, publish atomically when supported and read back the branch and peeled tag. Hold before any partial push. Quarantine failed candidates and retain evidence. Remote correction or deletion needs separate authority.

## Read before acting

Read `AGENTS.md`, `README.md`, `specs/engineering.md`, `engineering/recovery-gaps.md`, applicable nested instructions, and owner decisions. In `docs/recovery/`, read `ProductionRecovery-HandoffSupersession-0.0.2.md` before `ArcadeMachine-AI-Session-Continuation.handoff.0.0.2-draft-002.md`, then `IndependentProductionArchiveAudit-0.0.2.md` and `ChromeGameplayWitness-0.0.2.md`. Historical implementation plans are separate from this task.

| Input | Bytes | SHA-256 |
| --- | ---: | --- |
| `archives/0.0.1/AsteroidBelt-PublicSource-0.0.1-20261231.tar.gz` | 513988 | `14bf1e9c310721c4555dfa35a74bc65845c670e0b45512604e1eb2f11ae20ac4` |
| `archives/0.0.1/AsteroidBelt-PublicDeploymentCapture-0.0.1-20261231.tar.gz` | 795809 | `d9f1cd58e80b66055fa7975d34245d61dd4e55fe34b8d27a6d42b402bc208a84` |
| reference `game.wasm` in both archives | 22976 | `7512ef97004295b3b3907b04f4b44f872cb19d67885dc828ec6318f64a1f2b41` |
| separately reported Sites v2 saved tar | 1280000 | `174f665f729913ee2013af891df2661999ab2e91d494a784738339fd72bb064b` |

The independent archive audit supplies the two SHA-512 archive digests. Reference WASM SHA-512 is `37da0fffb83a25d5523416181cf4bc1f347254d39291982cf14f06c3d60dcb8f8e1519243c70cfe0e05cde70bfbd25ec716fd23dcdab3f97078aff29b7fd1291`.

The source's one `hanaden-arcade-machine/` root holds 71 regular files and 22 directories. Three local Rust 0.0.1 crates have no registry dependencies. The workspace root release settings specify size optimization, LTO, one codegen unit, abort-on-panic and strip. The archive supplies an offline locked Rust 1.101.0 WASM recipe. `docs/HAM-003-ENGINEERING-LESSONS.md` reports same-layout byte equality, an earlier standalone mismatch involving embedded source paths, and a matching clean export rebuild on the same provisioned machine. The new run must establish its own result. The original binary contains Rust source fingerprint `4fe83d837d4fb63f0c49e9bf5c74ea07cb8ced25`; compare it to compiler provenance as supplemental evidence. Native unit tests do not produce a native arcade product.

Historical `mise.toml`/`mise.lock` nominate Node 24.24.0, RTK OSS 1.4.0 and nightly 2026-12-28; `docs/TOOLCHAIN.md` nominates mise 2026.12.20. The WASM build needs the stable compiler, Cargo, linker and provisioned target. Qualify exact verified publisher payloads, approved tools, hashes, licenses, executable provenance and target. Use already qualified payloads or separately authorized publisher distributions. No blanket mise trust/install, lock regeneration, other Git repo access, or unapproved legacy Node/Python execution.

The source supplies authored HTML, JS, CSS, documents, license, manifest and SW. Shipped PNG icons can be reused; `browser-dist/generate-icons.cjs` supplies a separately qualifiable Node/zlib generation candidate. Only claim icon regeneration if separately authorized, run into an empty directory and byte-compared. HGL HTML bears Pandoc metadata but no exact regeneration recipe is established. Use both authored HGL HTML and Markdown as separate inputs. Retain the exact source gzip as an opaque download. It cannot contain itself and no original deterministic gzip packaging procedure is established. The complete authored site is an assembly using these inputs and fresh WASM; these retained files are not newly generated.

The capture contains 23 hashed payload files and its manifest. Twelve deployed assets directly match archived source `browser-dist`. Both HTML files match after exclusion of one 1,114-byte host insertion apiece for comparison only. Preserve all raw responses, including `index.html.response`, and serve only authored HTML. The separately reported provider tar is unavailable in these inputs. Historical live Chrome smoke at `https://hanaden-arcade-asteroid-belt-test.widepastry512.chatgpt.site/` proves the observed checks only. Repeat public browsing only under an authorized read and never as a substitute for offline replay.

## R0 — image and archive custody

Use Bash `set -euo pipefail` and `umask 077`. Set `CHECKOUT` and `CUSTODY` to approved distinct absolute directories. Preserve raw commands, exit codes and unfiltered logs. Broker-only commands, using the verified platform-selected recovery ref in place of `refs/remotes/origin/recovery/0.0.2-alpha` if required:

```bash
BASE=20de1f1add71f0fc53227e78e4dc45f2424dd3af14e3106750336c872bbd9346
git -C "$CHECKOUT" status --porcelain=v1 --branch
git -C "$CHECKOUT" rev-parse --show-object-format
test "$(git -C "$CHECKOUT" rev-parse --verify "$BASE^{commit}")" = "$BASE"
git -C "$CHECKOUT" merge-base --is-ancestor "$BASE" refs/remotes/origin/recovery/0.0.2-alpha
git -C "$CHECKOUT" ls-tree -r "$BASE" -- archives/0.0.1 docs/recovery docs/templates
git -C "$CHECKOUT" show "$BASE:archives/0.0.1/AsteroidBelt-PublicSource-0.0.1-20261231.tar.gz" > "$CUSTODY/source.tar.gz"
git -C "$CHECKOUT" show "$BASE:archives/0.0.1/AsteroidBelt-PublicDeploymentCapture-0.0.1-20261231.tar.gz" > "$CUSTODY/deployment.tar.gz"
cd "$CUSTODY"
wc -c source.tar.gz deployment.tar.gz
sha256sum source.tar.gz deployment.tar.gz
sha512sum source.tar.gz deployment.tar.gz
for archive in source.tar.gz deployment.tar.gz; do
  gzip -t "$archive"
  tar -tzf "$archive"
  tar -tvzf "$archive"
done
```

Require exact observed hash/length and independent member/type/path/size/count review before extraction. Reject escaping, noncanonical/duplicate names, links, special entries and unsafe modes. Use bounded exact named-member extraction into new private roots. After validating manifest paths against the expected 23 regular files, run `sha256sum -c SHA256SUMS` in the separate capture root. Directly `cmp` archive source against nested `deployed/source.tar.gz`. Independently compare both archived WASM objects and their expected digests. Custody holds both archives immutable and keeps target data inaccessible to builders.

## R1 — qualified execution

Prove Bwrap per worker and subswarm with harmless positive and negative fixtures and independent audit. Restrict immutable inputs and private writable output/temp, no parent or sibling workspace, Git metadata, credentials, inherited secret descriptors, privilege escapes or ambient network. Bound CPU, memory, processes, disk, time and retries. Use a separately authorized dependency-preparation network. For Chrome use a qualified private loopback shared only by scoped server and sandboxed browser. Demonstrate ambient egress denial and an actual Chrome version with its native browser sandbox intact. A spawned agent or separate directory is not isolation. Prior Bwrap failure does not establish current capability. If browser or isolation is unavailable, mark the affected gate BLOCKED and preserve independently usable static evidence.

## R2 — two fresh source builds

The controller provisions two independent clean checkout exports of the pinned commit, for the producer and the nonproducer. Each independently obtains and verifies its archive via the broker. Each receives a mounted projection of exactly these eight source files from the reviewed archive root. Stage only these regular members by explicit name into an empty parcel; emit the per-file manifest and verify it against the pinned source. Preserve the archive and candidate outputs away from the builders. No prebuilt WASM, browser-dist, packed source archive, deployment capture, ambient Cargo config/wrappers, or other lane's output/cache may be readable by either builder. Use matching canonical mount paths but independent physical filesystems/parcels and fresh target dirs.

```text
Cargo.toml
Cargo.lock
crates/ham-core-api/Cargo.toml
crates/ham-core-api/src/lib.rs
crates/ham-cartridge-api/Cargo.toml
crates/ham-cartridge-api/src/lib.rs
crates/ham-asteroid-preview/Cargo.toml
crates/ham-asteroid-preview/src/lib.rs
```

Inspect the actual package dependency graph. Record pinned toolchain, installed target, qualified compiler/linker payloads, environment/config identity, exact working path and release settings. Run the documented recipe with no added remap flags in the first attempt. The archive uses `mise exec --` before Cargo. Use that wrapper only with qualified narrowed tooling, or qualified direct binaries with the difference recorded. The +1.101.0 selectors below require rustup-compatible proxies. For a provisioned direct toolchain use its exact binaries with bare cargo and rustc commands and record their identities and adjusted commands. Set `SOURCE_INPUT` to the in-jail root and `TARGET_OUT` to a new output path.

```bash
cd "$SOURCE_INPUT"
test ! -e "$TARGET_OUT"
test ! -e browser-dist
test ! -e source.tar.gz
export CARGO_TARGET_DIR="$TARGET_OUT"
cargo +1.101.0 --version
rustc +1.101.0 -vV
cargo +1.101.0 build --offline --locked --release --target wasm32-unknown-unknown -p ham-asteroid-preview
FRESH="$TARGET_OUT/wasm32-unknown-unknown/release/ham_asteroid_preview.wasm"
test -s "$FRESH"
wc -c "$FRESH"
sha256sum "$FRESH"
sha512sum "$FRESH"
```

After both builds are sealed independently, grant the auditor read-only access to the sealed artifacts and target. Compare producer vs independent, producer vs archived deployed WASM and independent vs archived deployed WASM using `cmp --` and SHA-256/SHA-512. Preserve `cmp` exit and differences. Both builders must have real fresh compilation logs and input-exclusion evidence. If they agree between themselves but differ from history, report fresh reproducibility and historical mismatch separately. Investigate compiler/config/source paths and WASM sections with bounded, authorized trials; retain failed baselines. No patching the generated binary or normalizing discrepancies into equality. Before any alternate remap/tool recipe claim, register separate evidence and authority.

Run authorized `cargo +1.101.0 test --workspace --offline --locked` in a separate source and target projection with `crates/ham-core-api/tests/contract.rs` and `crates/ham-cartridge-api/tests/contracts.rs` added. Formatting and lint work only under qualified tools, optionally `cargo +1.101.0 fmt --all --check` and `cargo +1.101.0 clippy --workspace --all-targets --offline --locked -- -D warnings`. The historical `crates/ham-asteroid-preview/tests/wasm.test.mjs` and `browser-tests/tests/` are static oracle inputs. An expressly permitted WASM harness execution must set `HAM_WASM_PATH` to the fresh artifact because its default reads prebuilt WASM. Never execute the archived legacy server/test stack merely because it exists.

## R3 — assemble and compare the complete portable site

Use a separate networkless assembly lane after builders seal. Its input is a verified projection of authored `browser-dist` and the exact archive download, plus a sealed fresh WASM. Never build or run a game from within the downloaded archive or expose the archive as a compilation input. Serve only a fresh allowlisted document root. Keep the separate reference restore, if requested, in another directory with the archived WASM clearly identified as historical playback. Never qualify a source build by substituting that restore.

```bash
# AUTHORED is the verified clean browser-dist projection; PORTABLE is new.
mkdir -- "$PORTABLE"
for name in index.html styles.css game.js sound.js manifest.webmanifest icon-192.png icon-512.png sw.js specification.md cartridge-specification.md hgl-specification.md hgl-specification.html LICENSE; do
  install -m 0644 -- "$AUTHORED/$name" "$PORTABLE/$name"
  cmp -- "$AUTHORED/$name" "$PORTABLE/$name"
done
install -m 0644 -- "$SEALED_FRESH_WASM" "$PORTABLE/game.wasm"
install -m 0644 -- "$CUSTODY/source.tar.gz" "$PORTABLE/source.tar.gz"
cmp -- "$SEALED_FRESH_WASM" "$PORTABLE/game.wasm"
cmp -- "$CUSTODY/source.tar.gz" "$PORTABLE/source.tar.gz"
(cd "$PORTABLE" && LC_ALL=C find . -type f -print0 | LC_ALL=C sort -z | xargs -0 sha256sum)
(cd "$PORTABLE" && LC_ALL=C find . -type f -print0 | LC_ALL=C sort -z | xargs -0 sha512sum)
```

Independent assembly audit redoes the projection and compares exact filename set, lengths, every direct `cmp` and both digests. Require exactly 15 files; `/` and `/index.html` serve the same index file. Exclude development helpers and receipts from document root. Confirm the installed identical bytes for all 15. Compare 12 assets directly with deployed reference and the linked source gzip directly with deployed download. For both HTMLs independently verify direct match to authored files and exact difference limited to the previously captured hosting insertion for forensic purposes. Check links, MIME, WASM magic, license, manifest/icons and same-origin scripts. No unknown injection or dependency. Record any enabled local server's route/headers policy and compatibility differences from hosting. If a deterministic delivery container is requested, record exact sorted input list, tar metadata/mtime/ownership rules, gzip header policy and tool versions; separately compare two such new containers. Do not equate that derived packaging with the missing provider tar or original source gzip recipe.

## R4 — independent Chrome and deterministic replay

Start the reviewed exact static server with root `PORTABLE`, explicit `127.0.0.1` binding, chosen unused scoped port and no directory listings or redirects outside document root. Record exact approved command, port, MIME including `application/wasm`, process identity and shutdown. Open `http://127.0.0.1:<port>/` in actual approved Chrome with a fresh ephemeral profile in the qualified private loopback network. Record Chrome version, viewport/scale, source manifest, browser console/network, observed screenshots as appropriate and actual checks. Bind only this sealed candidate. Keep browser tooling/fixtures external to the site. Never report activated SW from a badge alone.

- Boot and launch; initial score 000000, lives 3, energy 100%, sector 01, 0/4 cores. Drive steering and pulse and observe actual effect, pickup score, controlled pause/resume, restart, on-demand settings, skills, Classic/Deluxe/Modern, add-life and sticky assistance. Verify touch controls with stated input method and local score/settings persistence in the designated profile. No external account or personal saves.
- Toggle planar/perspective during play and verify the relevant progress state is preserved. Exercise Modern depth and Z indicators separately. Verify observed behavior and distinguish numeric depth physics, projection and original renderer limits. Do not assume genuine 3D meshes or all future mode requirements.
- Set actual producer/independent/reference WASM ABI replay oracles from `crates/ham-asteroid-preview/README.md` and historical tests before viewing results. Fixed seeds (for example 123 and 124), exact `ham_reset`, `ham_tick(ax,ay,az,pulse)` and `ham_command(op,value)` sequence, all 17 scalar selectors, ordered entity fields 0–4, results and effects per checkpoint. Use a reviewed qualified harness on each sealed module; uniquely identify attempts, compare direct canonical JSON state and action outcomes. Include initial equality, repeat seed vs alternate seed, isolated instances, invalid/out-of-bounds commands without mutation, pause freeze, depth mode transitions, cooldown, score/sector and assistance boundaries. Replay equality does not replace byte comparison. Wall-clock timestamps, browser frame cadence and screenshots can vary; document the independently frozen normalization for separately comparing nondeterministic observations, never normalize the binary or site bytes.
- Require actual SW registration, installed cache `ham-asteroid-preview-v3`, active controller and every fixed cache entry including both root aliases and `source.tar.gz`. Within bounded time, stop the server or prove offline mode blocks origin network, perform a normal navigation in the same profile with service workers enabled and bypass disabled, and verify gameplay, documents, source download hash and cache response data. A fresh profile without installed cache must fail offline. Test missing mandatory asset only in a distinct disposable fixture/profile, never in the sealed site. Record network denials, MIME, service worker/CacheStorage response provenance rather than ordinary HTTP cache, and the actual offline fixture outcome.
- Check mute/unmute state and original short synthesized effects after user gesture with a measured authorized audio witness if available. If the audio device is inaccessible, distinguish control behavior from audible output as unmeasured. Do not substitute browser emulation for Chrome or claim physical/mobile, performance, security or coverage results from smoke checks.

## Recursive swarm and handoff contracts

Use actual delegated agents. The controller brokers worktrees, containment, tools, Git and immutable grants. Prefer Codex Cloud Linux and record the actual executor. An authorized alternate needs equivalent qualified isolation and Chrome. Discover capacity and reserve independents. Record executor/session for both builds and any common host or tooling. Two clean checkouts on a shared qualified host do not establish independent machine provisioning.

Read and hash `docs/templates/assignment-common.tmpl.0.0.2.md`, `swarm-status-monitor.tmpl.0.0.2.md`, `hitl-decision-blast.tmpl.0.0.2.md`, `test-suite.tmpl.0.0.2.md`, and `documentation-report.tmpl.0.0.2.md` from that directory. Bind applicable `AGENTS.md` and pinned `docs/references/swarm/Adaptive-AI-Workforce-Operating-Model-0.0.2-draft-r1.pdf` and `docs/references/swarm/Adaptive-AI-Workforce-0.0.2-Draft-R1-Architecture-Companion.md`. Report missing approved inputs. Use prior handoff roles R22, R24 and R25 within this narrower mission.

Fill each common template with concrete mission/ring/operation/attempt/parent/owner IDs, authority and ACK, purpose, base and digests, dependencies, allowed tools, RO/RW/exclusions, positive/negative/boundary oracles, resource ceilings, reviewer, return and rendezvous. Require narrower recursive child grants and sealed receipts. Invoke these prompt bodies with the exact filled common contract:

- **Recovery and environment lead** — “Own R0/R1 only. Send independent archive and containment specialists narrower parcels as capacity permits. Return archive identities, member and digest review, actual environment observations, positive and negative trials, exact tool receipts and grant bounds. Hold on a denied outcome. No product execution.”
- **Build lead** — “Own R2 producer after R0/R1 acceptance. Delegate the source projection and actual compilation to narrower specialist parcels where capacity permits. Produce fresh WASM and raw evidence under the bounded grant. No historical target or independent builder output access.”
- **Independent reproducer** — “Own a clean R2 repetition from your own brokered checkout export. Use only your independent projection, empty target and qualified tools. Compile, seal and report directly to the controller. No producer parcel or archived WASM access.”
- **Forensics and assembly lead** — “Own R3 after both builds seal. Use distinct byte audit and site assembly grants where capacity permits. Compare both rebuilds to each other and the reference, audit the full file matrix and seal the candidate.”
- **Chrome validator** — “Own R4 independently on the sealed site and fresh browser profile. Freeze oracles first and return actual browser/replay/cache receipts, including negative and boundary cases. No candidate edits.”
- **Continuity/acceptance auditor** — “Read raw grants, custody, attempts, digests, limits and stale evidence. Check independence and reconcile the same candidate. Report gaps and conflicting facts to the controller without upgrading claims.”

Use the same fill-and-ACK process recursively for subswarms. Sequence ready work: R0/R1 before build, both seals before byte review, site seal before actual Chrome. If capacity is limited, queue sequentially while preserving independent actors, clean inputs and exclusive writes. Track statuses with the actual monitor template and consequential questions through the HITL blast template. Stop affected work on stale input, failed isolation, exhausted budget or context loss. Report true blockers and continue independent authorized work.

## Finish and return

Revoke writers before comparison. Capture source, projection, fixture, compiler, target, branch and commit identity, both digests, direct comparisons, timestamps, exit paths, environment, actual outcomes and gaps. Include site manifest and offline Chrome evidence. Keep physical attempts distinct and label PASS, FAIL, BLOCKED or NOT RUN. Follow the Chronicle's frozen schema and object manifest; preserve exact evidence and append corrections. Unknowns remain unknown. Leave the record OPEN unless explicitly closed.

Requirements for the verified tag: independent authority/custody/containment review, two source-only builds matching the original deployed WASM, exact authored-site assembly, deterministic ABI replay, and actual isolated Chrome gameplay and offline validation. Explicitly list provider tar and any unregenerated asset/download as limits. A missing or failed required check blocks the verified tag. An owner-approved partial checkpoint must identify its exact scope and ref.

For authorized commits consult `.gitmessage` and verified live identity requirements. Stage only allowed recipe, candidate site and receipts; exclude browser profiles, caches, secrets and unrelated work. Preserve original archives. Parent reconstructs the admitted candidate from sealed inputs and verifies the exact diff, manifest and resulting commit. From a new isolated checkout verify the exact peeled local tag contains the accepted source and deliverables, and compare manifest/readback. After an explicitly authorized push of the branch and tag, independently read back the exact remote refs and peeled commit. The owner requires remote verification. Dispatch a different agent in a new independently provisioned Linux cloud session to fetch the pushed tag from GitHub, check its peeled commit, and repeat R0–R4 from a clean checkout without producer outputs or caches. Require identical accepted output before reporting success. Keep verification reports separate from that immutable commit. Preserve evidence if the tag check fails and stop before further promotion.

Return the exact result paths and refs, independent evidence, pass/fail by gate and unresolved limits. Plain English result example, only when supported: “Two builders started from clean copies of the original Rust source. Both produced the same game file as the recovered site. The complete authored site ran in Chrome and reloaded offline. The hosting service's original saved archive remains unavailable.”
