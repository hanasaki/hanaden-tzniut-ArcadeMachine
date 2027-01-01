# HAM cartridge format, ABI, security and tooling specification

Copyright © 2026 Frederick Bloom. AGPL-3.0-only official implementation. Design baseline, not full implementation.

## 6. Cartridges and security

**Status:** normative draft for HAM 0.0.1; not a claim of implementation or certification. The proposed ABI version, resource defaults, wire format and packaging profiles below are design decisions subject to qualification by the first vertical integration. All SHALL statements are obligations. Each SHALL ID is independently testable and has at least one corresponding acceptance vector. Negative vectors SHALL verify no unintended installed state change, unauthorized effect, or silent acceptance. Public-facing terms **install**, **scan**, **verified**, **qualified**, **repaired**, **accepted**, **signed** and **release** MUST NOT be used as synonyms.

### Design drivers and scope

The portable cartridge is both a playable software unit and a reconstructable engineering delivery. A cartridge is not a collection of direct host executables, arbitrary scripts, externally fetched assets, privileged native libraries, or an unreviewed patch to the HAM application. Its executable game behavior runs under a restricted host ABI, and the host alone controls rendering resources, audio, devices, persistence, network access, installation and release state. The runtime/compiler/SDK/security-tool versions are independently discoverable and pinned for releases.

| Driver | Motivator | Feature boundary |
|---|---|---|
| DRIV-CAR-01: one game cannot be maintained separately from the cabinet | MOTI-CAR-01: interchangeable independently versioned packages | FEAT-CAR-01 portable cartridges and compatibility |
| DRIV-CAR-02: downloaded code and assets can be malicious or nonconforming | MOTI-CAR-02: constrain capability, prove identity, and qualify before execution | FEAT-SEC-01 package and runtime trust |
| DRIV-CAR-03: cartridge development becomes dependent on one vendor or the original author | MOTI-CAR-03: contract-first independent development, verification and debugging | FEAT-DEV-01 SDK/studio/CLI |
| DRIV-CAR-04: damaged archives or deleted context can make games and HAM unrecoverable | MOTI-CAR-04: lossless evidence, repair, self-export and independent reconstruction | FEAT-REC-01 integrity, recovery and reconstruction |
| DRIV-CAR-05: desktop and mobile hosts provide different capabilities and distribution permissions | MOTI-CAR-05: one cartridge contract, channel-specific qualification without silent gameplay degradation | FEAT-SEC-02 distribution policy |

**Root trace reconciliation:** DRIV/MOTI-CAR-01…05 are subordinate to canonical driver/motivator pairs 05,06,07,09,10 where applicable. FEAT-CAR-01 → HAM-FEAT-06; FEAT-SEC-01 → 07; FEAT-DEV-01 → 08; FEAT-REC-01 → 09; FEAT-SEC-02 → 07,11. The registry of canonical test vectors and milestone allocation is generated from the atomic rows.

Every qualified native, mobile and web runtime exports the local documentation, specification, source/build references and evidence package without network access. Advanced compile/debug or arbitrary executable import is conditional on qualified distribution capability. Safe local diagnostics/validation and non-destructive repair are provided where qualified; an unavailable operation is explained with a supported desktop route. No qualification claim is inferred solely from a generic feature name.

### Architecture and authority

```mermaid
flowchart TD
    U[Player or developer] --> UI[HAM interface / CLI / Studio]
    UI --> M[Cartridge manager]
    M --> Q[Inert intake and quarantine]
    Q --> V[Safe archive parser and manifest / ABI validation]
    V --> I[Integrity, signature and license validation]
    I --> S[Static analysis, vulnerability and malware checks]
    S --> T[Conformance and sandbox qualification]
    T --> A{Policy decision}
    A -->|Reject or hold| Q
    A -->|Accept exact package| R[Immutable versioned cartridge registry]
    R --> H[Restricted cartridge host]
    H --> W[Portable WASM instance]
    H --> G[2D / 3D render, audio and input adapters]
    H --> P[Per-cartridge virtual storage and replay]
    H --> N[Authorized multiplayer adapter]
    M --> E[Package, reports, source and spec exporter]
    Q --> F[Read-only fsck and non-destructive repair]
    F --> X[Recovered candidate]
    X --> V
```

The cartridge registry stores content identities, selected active version, trust status, qualification records, dependency lock, source and documentation locators. Quarantined data is inert and cannot be started by the player, preview renderer, archive viewer, Studio, or import action. A candidate can move to the registry only after the exact staged bytes pass required controls; a mutation creates a new candidate. An installed cartridge cannot write registry metadata, another cartridge, arbitrary files, executable updates, or host resources directly.

### Package format and discovery

The baseline physical transfer unit is a single deterministic POSIX-compatible tar stream compressed with gzip, using a common package profile. Each original cartridge is its own versioned package and directory. Release source, binary and assets are held together, not obtained from remote references at play time. Logical layout (all names relative to the single root):

```text
ham-cartridge-<id>-<version>.tar.gz
└── <id>-<version>/
    ├── manifest.json
    ├── README.md
    ├── LICENSES/
    ├── NOTICES.md
    ├── src/
    ├── specs/
    │   ├── requirements.md
    │   ├── acceptance-vectors.json
    │   └── state-and-transition-model.md
    ├── tests/
    ├── build/
    │   ├── TOOLCHAIN.lock
    │   ├── dependencies.lock
    │   └── REBUILD.md
    ├── runtime/
    │   └── cartridge.wasm
    ├── assets/
    │   ├── two-d/
    │   ├── three-d/
    │   └── audio/
    ├── security/
    │   ├── sbom.spdx.json
    │   ├── qualification.json
    │   ├── scan-results.json
    │   └── signatures/
    ├── SHA256SUMS
    └── SHA512SUMS
```

A source tree may also contain locked, vendored dependencies or exact, lawfully redistributable dependency artifacts in a referenced offline kit; the complete reconstruction export shall include these prerequisites where redistributable. Missing prerequisites are listed as explicit blockers, never hidden behind an online build step.

The package profile specifies UTF-8 normalized path names, lexical ordering, stable file permissions, fixed owner/group/mtime, deterministic gzip metadata and pinned toolchain. Extraction and packing reject absolute paths, traversals, duplicate normalized paths, links, devices, FIFOs, special files, ambiguous Unicode/control characters, and unsupported metadata. Decompression bounds apply before allocation and before writing. Native case-insensitive filesystem collision rules must not create divergent package identity. The internal content identity is defined over canonical sorted paths and cryptographic digests of the manifest and payload. Both SHA-256 and SHA-512 checksum lists cover those same files. The checksum lists and detached-signature files are excluded from their own inventory. A detached signature authenticates a canonical statement binding the manifest, both checksum inventories, package ID/version, release profile, signer identity and signature algorithm. This explicit exclusion avoids circular self-hashing. A release envelope external to the archive records the complete compressed archive's byte count and both hashes.

A signature proves attribution to the corresponding key and the signed content, not absence of vulnerabilities or authorization. Signing occurs only after independent qualification. Re-signing, repackaging, modifying or repairing an artifact is a new artifact with distinct provenance; no original signature survives a content modification. Cryptographic algorithm identifiers and trusted-key policies are versioned; keys and private signing credentials are never included in the cartridge.

**Manifest contract (schema ID proposed `ham.cartridge.manifest/v1`).** The machine-readable JSON Schema distributed by HAM defines required fields, bounded cardinalities, normalized IDs, enumerated values, and rejection of unrecognized fields in a major schema version (explicit `extensions` namespace allowed only where declared). The manifest includes:

| Field | Required semantics |
|---|---|
| `schema_version`, `id`, `version` | Schema major version, stable publisher-scoped cartridge ID, independent SemVer |
| `title`, `description`, `authors`, `publisher` | Human-readable/attributed metadata; no executable content |
| `license`, `license_files`, `source` | SPDX identifier/expression, exact license/notices files, source location inside archive; corresponding source/build inputs for official and admitted third-party software |
| `runtime` | WASM core-module path, ABI range, state schema, entry point profile, required and optional capabilities |
| `requirements` | HAM version range, hardware feature flags, qualified platform profiles and required resource limits |
| `features` | Genres, tags, description, screenshots, player counts, multiplayer modes, input profiles, orientation, accessibility and language metadata |
| `gameplay` | Stable rule-profile IDs (e.g. classic, deluxe, modern), available difficulties and assist settings, state migration support and score classes |
| `presentation` | Required 2D and correct 3D presentation capabilities, camera modes, render assets, geometry and text/visual accessibility fallback requirements |
| `dependencies` | Exact lock identities and compatibility constraints; no automatic network fetch or unresolved dynamic code |
| `entry_assets` | Stable asset IDs, media types, format bounds, optional preview paths; manifest-controlled relative references only |
| `specification`, `tests`, `build` | Relative paths to traceable specification, executable acceptance vectors and build provenance |
| `security` | Declared resource budget, sandbox profile, SBOM, content-check and qualification report locators, trust metadata |
| `extensions` | Namespaced versioned optional fields; unknown extensions cannot grant capability |

The catalog indexes this metadata without invoking game code, provides compact list and gallery views, supports sort/filter/search by title, type, tags, control method, player count, rule variants and eligibility, selects an independently installed version, and exposes reports and exports.

#### Cartridge package requirements and executable acceptance vectors

| SPEC ID | Normative requirement | Test input | Expected observable result |
|---|---|---|---|
| HAM-SPEC-CAR-001 | Every distributable cartridge SHALL have one stable manifest ID, independent SemVer, declared ABI/schema version, complete bounded archive layout, and testable source/build/spec references. | Package omits manifest version; valid fixture includes all required fields. | Invalid package reports MISSING_FIELD and stays quarantined; valid package proceeds to integrity validation. |
| HAM-SPEC-CAR-002 | The package parser SHALL validate all normalized entries before a trusted extraction or installation and reject unsupported types. | Archive contains raw `../outside`, absolute path, symlink, repeated normalized filename, or special device entry. | Corresponding unsafe-archive diagnostic; no bytes written outside staged parcel and no install. |
| HAM-SPEC-CAR-003 | The packager SHALL use a versioned deterministic archive profile and both per-file hashes; a package checksum scope SHALL be unambiguous and noncircular. | Pack the same sealed inputs twice with the same toolchain, varied host clock and checkout path. | Canonical content identity and designated archive bytes match; both internal checksum lists verify; compressed archive digest is recorded externally. |
| HAM-SPEC-CAR-004 | Accepted cartridges SHALL contain or resolve from the supplied offline export all source, specs, assets, legal notices, dependency identities and executable tests necessary for independent reconstruction, with unavailable prerequisites explicitly blocking the full reconstruction claim. | Delete one local required dependency and disable network; repeat with complete offline kit. | First build reports explicit missing prerequisite, not a network fetch; second build executes with the pinned dependency only. |
| HAM-SPEC-CAR-005 | Catalog operations SHALL be metadata-only and support compact title/genre/attributes filtering, sorting and independent version selection. | Install known metadata fixtures and query "racing", sort title, select exact version. | Expected sorted matching entries; instrumented game code not executed by metadata query. |
| HAM-SPEC-CAR-006 | Every cartridge SHALL declare gameplay variants, supported control/action capabilities, difficulty, assisted settings, multiplayer limits, presentation modes and stable save schema. | Fixture declares unsupported/nonexistent rule profile or omits required official render support. | Schema/semantic rejection with exact missing or invalid field; no unsupported option shown as playable. |
| HAM-SPEC-CAR-007 | Compatibility SHALL be determined before activation using host API/ABI version, platform profile, resource capabilities and dependency constraints; unknown mandatory requirements SHALL hold activation. | ABI major mismatch; compatible ABI range and hardware profile; incompatible dependency. | Mismatch blocked, compatible path continues, incompatible dependency blocked; no partial activation. |
| HAM-SPEC-CAR-008 | Dependent artifacts SHALL be identified by immutable version/content locks; cycles, conflicting constraints and unavailable dependency bytes SHALL block installation. | A depends on B, B on A; second fixture has an unqualified dependency. | Cycle or dependency-not-qualified diagnosis; both remain nonactive. |
| HAM-SPEC-CAR-009 | Install, activate, update, disable, rollback, uninstall and export SHALL operate on one exact content identity and be journaled, with atomic active-version selection. | Interrupt update after staging before commit; then rollback after successful update. | Existing active version remains coherent after interruption; rollback selects previously qualified version and restores compatible saves or reports migration blocker. |
| HAM-SPEC-CAR-010 | A package's mutable player data, saved games and score state SHALL be separate from the immutable installed package content and scoped by cartridge/version/player. | Game saves state; compare package digests before/after. | Package unchanged; only authorized player-scoped data written. |
| HAM-SPEC-CAR-011 | Import SHALL support a local archive uploaded through the GUI/Studio and a local CLI path, with no network dependency; both routes SHALL share the same gates. | Import identical permitted archive through GUI and CLI with network disabled. | Same content identity, policy decision and diagnostic codes; no network request. |
| HAM-SPEC-CAR-012 | Official and third-party package sources SHALL be independently exportable with exact legal notices and qualification evidence. | Export selected installed version; compare with its registry content identity. | Exported package verifies and corresponds to selected version; no newer version silently substituted. |

### Contract-first portable ABI

The Rust SDK exposes typed traits, schemas, test doubles and source adapters; the actual portable plugin ABI is language-neutral, not Rust's internal trait object layout, Kotlin/JVM bytecode, or a native C++ object vtable. The baseline cartridge executable is a validated WebAssembly core `wasm32` module. An isolated host instance controls memory; the host can terminate it, and the cartridge cannot call native operating system or browser APIs directly. A future component-model ABI requires explicit versioned qualification.

**Proposed ABI v1 wire profile.** Commands and results use canonical bounded UTF-8 JSON according to a published schema/profile (no ambiguous duplicate keys, non-finite numbers, excessive nesting, or platform-dependent encoding; field ordering canonicalized for deterministic comparison). Use integer or fixed precision values for canonical gameplay state where required; binary buffers can be added as an explicitly versioned negotiated profile after benchmark evidence. The portable module exports its linear memory and exact ABI functions:

| Symbol | Signature / semantics |
|---|---|
| `ham_abi_version()` | `()->i32`: returns supported ABI major, negotiated before other command calls |
| `ham_alloc(n)` | `i32 -> i32`: allocates n bytes in module memory; host validates returned pointer and memory bounds |
| `ham_free(ptr,n)` | `(i32,i32)->()`: releases a previous bounded allocation |
| `ham_call(op,ptr,n)` | `(i32,i32,i32)->i64`: host passes a command envelope to module memory; result encodes upper unsigned 32 bits pointer and lower unsigned 32 bits length; host verifies overflow, bounds, size and type and copies result; no borrowed pointer survives call boundary |

Operation codes are held in a versioned registry (proposed fixed v1 values): 1 Describe, 2 Initialize, 3 Tick, 4 Snapshot, 5 Restore, 6 ApplyConfiguration, 7 DescribePresentation, 8 Shutdown. All results carry typed success/error codes and schema versions. Host writes an input copy to module allocation, invokes call, copies output after checks, frees both bounded allocations exactly once as specified, and treats an invalid export, invalid pointer, trap, OOM or timeout as a contained fault. Input/output allocations must not alias unless an explicitly qualified ABI revision permits it. A cartridge may generate presentation scene commands, audio cues, requests for virtual persistence and multiplayer events; the trusted host validates them and mediates actual side effects. No host access is granted solely because a module includes an import declaration.

The host owns simulation tick order, validated player actions, canonical RNG seed, clock/timer events, configuration transitions and allowed capability data. Configuration changes specify target render mode, rule profile, movement model, difficulty, lives and assist settings. Runtime rule or movement changes require a deterministic state-migration transaction. Presentation-only switching must be read-only with respect to gameplay state, and selecting 2D or 3D does not silently change game rules. 3D mode means actual geometry, camera and depth, not a visual filter. The canonical state carries player coordinates, rules profile, RNG state, timers, lives, campaign progress, AI state and score classification. All official cartridges must pass live 2D/3D conformance, first-use 2D and last-successful-mode restoration. The host—not the cartridge—records assist/mode and score-integrity events.

| SPEC ID | Normative requirement | Test input | Expected observable result |
|---|---|---|---|
| HAM-SPEC-CAR-013 | Each admitted cartridge SHALL implement a versioned portable ABI, with exact exports and pinned semantic contracts independent of source language. | Native mock and compiled WASM fixture execute initialization and 3 ticks with same inputs. | Conformance observations match canonical state and events; unknown ABI export/version fails. |
| HAM-SPEC-CAR-014 | Host SHALL validate all module buffers, lengths, pointer arithmetic, output schemas, resource handles, operation codes and event limits before consumption. | Malicious fixture returns pointer near address overflow, oversize length, malformed schema, invalid asset handle. | Contained fault; no undefined host memory access or unauthorized presentation/persistence effect. |
| HAM-SPEC-CAR-015 | Configuration transitions SHALL be transactional and preserve the declared canonical state; a rule/movement migration failure SHALL retain the prior profile and state. | Fixed game state, toggle 2D↔3D; then request a rejected rule migration. | Gameplay snapshot checksum unchanged after visual toggle; failed rule migration leaves previous profile/state intact; event and diagnostic retained. |
| HAM-SPEC-CAR-016 | Replaying the same qualified cartridge version, initial state and ordered input/seed/tick stream SHALL yield the canonical expected gameplay state for its declared determinism profile. | Run the same replay on native and browser reference hosts with equal ABI. | Canonical simulation result and score/event semantics match; any permitted nondeterministic presentation difference is separately reported. |
| HAM-SPEC-CAR-017 | Unsupported operations SHALL return a structured diagnostic without dropping the session silently; traps and fatal faults SHALL stop the instance safely and preserve last committed state. | Request unknown op, then inject trap during tick. | Unknown op rejected without state change; trap terminates only affected instance, preserves last checkpoint, exposes recovery option. |

### Security, trust and resource governance

A safe validation pipeline is **Intake → structural validation → integrity → license/provenance → static code/asset checks → conformance → authorized installation**. Intake bytes are immutable before review and not run for preview or identification. At the release boundary all submitted candidates are independently sealed; no producer can approve its own output. A malicious-code scan is required according to the applicable admission policy, but a passing malware scan never proves absence of malicious behavior. A sandbox remains mandatory.

**Proposed bounded baseline profile** (explicitly not a measured device capacity): maximum compressed package 128 MiB, expanded bytes 512 MiB, regular files 4,096, single file 128 MiB, normalized relative path 240 UTF-8 bytes, archive nesting zero executable subpackages, dependency depth 8, declared initial/maximum linear memory less than or equal to policy and device cap (default 64 MiB maximum), maximum command/result envelope 1 MiB, maximum scene commands and entity counts declared per capability profile, per-tick execution budgets calibrated by platform; a finite watchdog applies even if hardware lacks fine-grained instruction metering. Administrators may tighten these limits; enlarging limits is a new audited policy/version, and cannot enlarge beyond enforced host capability. Similar explicit limits apply to uncompressed media dimensions, mesh/texture/audio decoded size, persistence quotas, simultaneous workers and network queues; the manifest's request does not confer permission.

**Code boundary:** v1 permits only the required WASM memory/exports and a narrowly registered nonprivileged import allowlist, empty for core deterministic simulation unless a capability exposes a specific pure service. No general WASI, browser JS/DOM, filesystem, shell, native DLL, dynamic arbitrary module, OS socket, credential, clipboard, unrestricted network, clock, process spawn, or independent package-install imports. Host services use virtual namespaces and typed requests. In native hosts, enforce instruction/fuel/time/memory bounds where the qualified runtime supplies them; prefer an interpreter/AOT-supported profile on platforms where JIT or executable-page allocation is restricted. In web hosts, execute modules inside dedicated workers, bound declared memory and buffers and terminate stalled workers; no arbitrary cartridge JavaScript and no unbounded access to main-thread UI APIs. Isolation and resource limits require actual qualification; different host runtimes do not confer equivalent security automatically. If the required sandbox cannot enforce a capability, the host refuses execution.

**Security evidence:** every official build produces source and binary static-analysis reports, dependency vulnerability/license scans with a versioned database identity and retrieval timestamp, malware/static pattern scan, approved architecture threat model, SPDX or compatible SBOM, secret scan, package parser attack suite, ABI validation, sandbox negative tests, and independent composition/acceptance reports. Dependency scripts and compilers are treated as untrusted inputs until allowlisted. Do not run untrusted build scripts on a privileged host. Report scanner coverage, unsupported formats, finding severity, adjudication, false-positive disposition, stale databases and missing checks rather than equating unknown to pass. The offline scanner uses bundled pinned definitions; updates require explicit user action and verifiable authenticity. A low-capability host may validate a signed independent scan attestation only under explicit policy and still performs local archive/ABI/integrity checks; absence of a required current scan holds installation. Existing qualified installed offline games remain playable according to policy unless a known revocation or local integrity fault blocks them.

**Store and platform qualification:** Android native distributions use APK and AAB, and Apple distributions use signed iOS/iPadOS applications through permitted channels. Restricted downloadable game code and source export are feature requirements subject to platform-specific security, app store terms and review, not an assumption that arbitrary WASM imports will be accepted. In Apple App Store distributions, use a review-qualified cartridge profile (e.g., approved bundled official cartridges or otherwise approved limited software) and do not expose native APIs without required permission; arbitrary third-party imports are not advertised if not supported by that channel. Store builds never self-install native updates. If general-purpose cartridge loading cannot be qualified for a channel, the release matrix marks it blocked or offers the downloadable/web edition where permitted rather than silently claiming parity. The desktop/browser reference host retains the full cartridge workflow. No platform restrictions are bypassed. A mobile restricted release must clearly identify unsupported tools/capabilities and provide full source/specification export and gameplay parity for the cartridges it qualifies. Reference checks against current policies must be rerun at release:

- Apple App Review Guidelines §§2.5.2, 4.7: https://developer.apple.com/app-store/review/guidelines/
- Google Play Device and Network Abuse policy: https://support.google.com/googleplay/android-developer/answer/16559646
- Apple signed distribution: https://developer.apple.com/documentation/xcode/distributing-your-app-for-beta-testing-and-releases

**License admission:** HAM and official cartridges are AGPL-3.0-only; original copyrightable user-owned material carries `Copyright © 2026 Frederick Bloom`. Third-party cartridges may use any recognized open-source license (identify exact license via SPDX identifier/expression and retain notices), provided the actual code, assets, source, dependencies and any combined distribution satisfy applicable obligations. Separate independent cartridges and combined derivative works are distinct legal questions, not resolved by a manifest or WASM ABI alone. Automatically reject missing/unrecognized licenses, unknown origins, asset rights failures, incompatible combination, or permission not established; hold indeterminate cases for an authorized license review rather than silently relicense. No unsupported or protected content is reconstructed, fetched or bundled without authorization. Official games use original mechanics/assets/designs within broad genres and no recognizable duplication of proprietary source, artwork, characters, levels, melodies or recordings. The architecture may admit user-authorized material only within the actual license and applicable platform policy; official distributions do not bundle unauthorized commercial games.

| SPEC ID | Normative requirement | Test input | Expected observable result |
|---|---|---|---|
| HAM-SPEC-SEC-001 | No executable code or active asset SHALL run during intake, cataloging, validation, unpacking, preview or quarantine. | Malicious init/start marker in rejected cartridge; browse metadata and import. | Marker never observed; only inert inspection; no game execution. |
| HAM-SPEC-SEC-002 | Packages SHALL pass bounded parsing, media-dimension checks and policy quotas before materializing or decoding untrusted data; limits SHALL refuse before exhausting resources. | Compressed bomb expands beyond 512 MiB, 4,097 files, malformed gigapixel texture. | BOUNDED_LIMIT finding; no active install, no unbounded disk or allocation. |
| HAM-SPEC-SEC-003 | Host SHALL verify both internal digests and authenticate/record detached signatures or unsigned status before any trust decision; signatures SHALL bind exact content and policy identities. | Mutate one byte of source or WASM after sealing. | Either digest fails; prior signature invalid/unusable; exact candidate held. |
| HAM-SPEC-SEC-004 | Each official cartridge/runtime release SHALL include authenticated qualification metadata, source and binary static checks, vulnerability/malware scan, SBOM, license and provenance evidence; accepted third-party packages SHALL meet the selected trust policy. | Submit valid binary with no scan evidence/SBOM while policy requires them. | MISSING_EVIDENCE; not admitted even if hashes match. |
| HAM-SPEC-SEC-005 | Locally cached scan database age, scanner identities, findings and unknown coverage SHALL be visible and exportable; unavailable or stale mandated evidence SHALL not be reported as pass. | Disable network, load database older than policy maximum, scan new fixture. | Report dated STALE/UNKNOWN evidence; hold new install requiring current scan; offline existing game policy unaffected. |
| HAM-SPEC-SEC-006 | Sandbox SHALL deny imports outside the versioned allowlist and prevent cartridge access to arbitrary host/device/network resources. | Fixture imports unrestricted filesystem, HTTP, process, credential or native library function. | IMPORT_DENIED before activation; no unauthorized resource access. |
| HAM-SPEC-SEC-007 | Native and browser runtimes SHALL enforce declared/approved linear memory, execution deadlines and finite output/persistence/event budgets; failure SHALL contain the cartridge without freezing the cabinet. | Module requests excess memory, loops indefinitely, emits unlimited scene commands. | Resource trap/termination within policy bound; cabinet responds and other sessions unaffected. |
| HAM-SPEC-SEC-008 | Player storage and game networking SHALL be capability-scoped and mediated by host; unauthorized player/other game data and destination requests SHALL be denied. | Malicious game requests neighboring save namespace and undeclared outbound endpoint. | Denied with typed diagnostic; no affected bytes or network connection. |
| HAM-SPEC-SEC-009 | Qualified package code and assets SHALL be immutable in active registry; changes after policy check SHALL invalidate acceptance and require fresh qualification. | Modify staged file between validation and install, attempt TOCTOU replacement. | Seal/hash mismatch; promotion refused, prior active version untouched. |
| HAM-SPEC-SEC-010 | Host SHALL keep quarantine distinct and prevent forced activation of failed candidates by GUI/CLI/debug/export workflows. | Reject invalid package then try run via CLI and Studio. | Both refuse with same trust-state result; inert diagnostics export allowed. |
| HAM-SPEC-SEC-011 | Official cartridges SHALL use AGPL-3.0-only and proper original ownership notices; third-party cartridges SHALL identify recognized open-source licenses and conform to source/asset/distribution compatibility policy. | Official manifest MIT; third-party MIT complete and compatible; unknown/closed license. | Official rejected; compatible third-party eligible; unknown or closed blocked; no silent relicensing. |
| HAM-SPEC-SEC-012 | On upload or release, any scanner finding SHALL have severity, observed evidence, current disposition, reviewer identity and candidate identity; mandatory unresolved findings SHALL block qualification. | Inject blocking secret or vulnerability into candidate; attempt release. | Finding and reproduction retained; release blocked until corrected, resealed and revalidated. |
| HAM-SPEC-SEC-013 | Installer SHALL verify host distribution channel and required platform permissions, use only qualified execution profiles and not claim unapproved mobile dynamic code capabilities. | Request arbitrary third-party imports on channel marked BUNDLED_ONLY. | Refused/feature unavailable with reason; qualified bundled cartridge remains playable; browser/desktop export option shown. |
| HAM-SPEC-SEC-014 | App builds SHALL update only via their permitted channel; cartridge manager SHALL never install/replace privileged host binaries. | Uploaded cartridge includes native host update or script to alter executable. | Archive/type/classification gate rejects; host executable unchanged. |
| HAM-SPEC-SEC-015 | Host security checks SHALL be performed by the actual target runtime and independently audited; no trust claim shall rely solely on a producer self-attestation. | Candidate passes source checks but sandbox host cannot enforce deadline or filesystem denial. | Host/profile not qualified; no launch/publication for profile; required regression evidence pending. |
| HAM-SPEC-SEC-016 | Security events and reports SHALL be locally retained with versioned diagnostic codes, artifact identities, timestamps and actor/authority trace; no automatic private telemetry. | Scan candidate offline and inspect/export audit report. | Complete bounded local record; no network request; no signing secrets included. |
| HAM-SPEC-SEC-017 | Artifacts SHALL reference lawful original or authorized source and asset provenance; a missing or protected unauthorized asset SHALL not be reconstructed by tooling. | Missing protected media; supplied lawful original asset in separate test. | First candidate blocked with missing/rights diagnostic, no generated imitation; second validated against provenance/asset bytes. |

### Developer capabilities and maintenance interface

Developer mode is optional and isolated from normal play. The browser and mobile interfaces provide appropriate editing, inspection, diagnostics, export and debugging within qualified capabilities; a desktop/CLI offline SDK delivers the complete toolchain. Toolchain binaries are pinned and qualified for the host; mobile devices need not bundle compilers or raw malware scanners, but must provide complete source/spec export to a compatible offline development host. A signed attestation may substitute for a scan performed on a restricted device only according to a documented policy. If a debugger, renderer, scanner, or compiler is not available, the user sees that limitation; no fabricated result. A CLI command and the equivalent GUI action invoke the same semantic API and return consistent diagnostic codes.

| Capability | Proposed CLI | Required observable contract |
|---|---|---|
| Generate game | `ham cartridge init <id>` | Creates a source/spec/test skeleton, valid manifest template, and ABI mock with no hidden online dependencies. |
| Compile | `ham cartridge build <project> --offline` | Compile pinned sources/assets to WASM and generate source/build/debug metadata; failure if missing imports/dependencies. |
| Launch | `ham cartridge run <id>@<version>` | Execute exact qualified version; dev-only unqualified debug builds confined to restricted separate sandbox and not installed as official. |
| Debug | `ham cartridge debug <project-or-version>` | Debug session supports break/single-step where applicable, state/entity inspection, fault diagnostics, tick/replay, and annotated memory/resource metrics. |
| Test | `ham cartridge test <project>` | Execute atomic tests and recursive suites; output machine-readable outcomes and evidence. |
| Validate | `ham cartridge validate <archive>` | Structural, ABI, schema and compatibility validation without activation/execution. |
| Scan | `ham cartridge scan <archive> --offline` | Bounded security scan/attestation, report database age + coverage; no activation. |
| Pack | `ham cartridge pack <project>` | Deterministic package; require legal/source/spec/test evidence and create exact checksum inventories. |
| Inspect | `ham cartridge inspect <archive-or-id>` | Inspect metadata, contents and identity through safe bounded reader and no code launch. |
| Verify | `ham cartridge verify <archive-or-id>` | Verify digest, signature, provenance and report exact candidate identity, status and reason. |
| Check | `ham cartridge fsck <archive-or-id>` | Read-only structural/hash/state/dependency check, emits bounded diagnostic + report. |
| Repair | `ham cartridge repair <archive-or-id> --output <new-path>` | Create a new candidate using verified source/bytes, preserving original. Never install automatically. |
| Migrate | `ham cartridge migrate <id> --to <schema>` | Transactional, validated copy/migration of package or player-state schema using specified migration; original retained. |
| Benchmark | `ham cartridge benchmark <id>@<version>` | Execute defined workload, record host/tool/source identity; no unsupported metric implied as zero. |
| Install / export | `ham cartridge install <archive>`, `ham cartridge export <id>@<version>` | Apply all trust gates to exact content; export that immutable version + documentation. |
| Cabinet equivalents | `ham build`, `ham test`, `ham verify`, `ham fsck`, `ham repair`, `ham export` | Same semantics for HAM itself, with safer staged replacement and channel governance. |

CLI failure classes are stable and machine-readable; proposed baseline exit categories: 0 completed with required checks passing; 1 findings/validation failed; 2 invalid arguments/input; 3 blocked or unavailable capability; 4 internal failure. Structured status distinguishes no-op, warning and a qualified result; a blocked or partial outcome is never reported as full success. Output modes include human-readable concise report and JSON/NDJSON events with UUIDv7 and ISO-8601 UTC timestamp where appropriate; signing keys, secrets and raw personal data excluded.

Studio includes 2D and 3D authoring previews, scene and asset source editing, template generators, input/rules configuration, API reference, compatibility analysis, test vectors and fixtures, test execution/traceability, profiler and debugger, explicit export/pack/validate controls. Its preview executes only in the same required sandbox. Studio does not need to run in a phone's foreground gameplay UI, and the mobile developer interface may export the project for full desktop build/debug subject to capabilities. SPECTRA-backed generation or other formal generation features use versioned deterministic contract input and machine-testable oracles; generated stubs are not reported as games or validated providers.

| SPEC ID | Normative requirement | Test input | Expected observable result |
|---|---|---|---|
| HAM-SPEC-DEV-001 | SDK SHALL publish the versioned manifest schema, ABI, Rust traits, interface mock/test fixtures, documentation, source, acceptance suite and offline build instructions from the running HAM. | Export SDK and disable network, compile reference skeleton with provisioned toolchain. | Build consumes approved SDK package and fixtures; no online dependency request; output ABI accepted. |
| HAM-SPEC-DEV-002 | Init/scaffold SHALL produce a minimally valid independently versioned project with distinct test/spec IDs and an explicit unimplemented or reference provider. | Run init for a unique ID and invoke validate/test. | Manifest/spec files and tests exist; unfinished functionality fails expected assertions rather than reporting complete. |
| HAM-SPEC-DEV-003 | Build SHALL consume sealed source and locked tools/dependencies, produce WASM, provenance and debug mapping (where toolchain supports), and refuse silently unresolved dependency or incompatible ABI. | Build fixture with dependency hash mismatch; rebuild corrected source offline. | First build blocked with content mismatch; second emits WASM and exact build identities. |
| HAM-SPEC-DEV-004 | Debugging SHALL expose deterministic tick stepping, state inspection, event trace, breakpoints/source mapping when qualified, presentation/physics diagnostics and structured WASM faults. | Load reproducible fixture, pause at tick 5, step once, inspect state, force trap. | State moves to tick 6 once, expected entity state readable, fault and checkpoint recorded; unavailable source mapping explicitly labeled. |
| HAM-SPEC-DEV-005 | Debug unqualified candidates SHALL run only inside dev sandbox, isolated from active registry, production saves/scores and network grants. | Debug candidate writes score and requests active player data. | Dev score stored separately; production score/data unchanged; unauthorized request denied. |
| HAM-SPEC-DEV-006 | Test tools SHALL execute atomic assertions/recursive suites, deduplicate evidence identities and preserve separate attempts, including negative checks and regression history. | Three nested suites reference same test and one grandchild fails. | Root counts unique checks correctly, retains suite paths and attempts, reports failing mandatory gate. |
| HAM-SPEC-DEV-007 | GUI and CLI actions SHALL share cartridge services and produce consistent identity, status and diagnostic schemas. | Same archive, invoke validate and fsck in both surfaces. | Equal content identity and findings; no duplicated or contradictory effects. |
| HAM-SPEC-DEV-008 | Benchmarks SHALL record workload seed, game/build/runtime/host identities, actual measured latency/percentile frame timing and resource usage; unsupported statistics SHALL be unknown. | Identical prescribed replay on two hosts, one lacks GPU timing instrumentation. | Comparable recorded workload/results; missing GPU metric explicitly unavailable, not zero. |
| HAM-SPEC-DEV-009 | Studio SHALL allow original 2D/3D asset authoring, rules/input editing, playable previews, schema validation, test scaffolding and package export without network. | Create tiny maze fixture, edit spawn, validate/test and export on provisioned offline host. | Preview reads revised state; tests inspect expected spawn; deterministic package emitted; no external network request. |
| HAM-SPEC-DEV-010 | Generation from machine-readable game specification SHALL produce traceable scaffold and executable tests; no generated code is accepted without test and review. | Supply rule/behavior spec with expected transition and negative oracle. | Versioned scaffold, generated tests with references; failing provider remains blocked, then corrected provider passes. |
| HAM-SPEC-DEV-011 | Build/pack/scan/repair tools SHALL remain available from a separately downloadable offline SDK where the runtime host cannot execute the full toolchain. | From restricted phone build export complete project; import on offline qualified desktop SDK. | Full project/source/assets/spec evidence restored; required desktop operation runs; phone reports unavailable operation with export path. |
| HAM-SPEC-DEV-012 | Every accepted improvement to ABI, SDK, Studio or toolchain SHALL version the contract, qualify backwards compatibility or provide explicit migration and rerun impacted recursive suites. | Upgrade an ABI minor revision where existing cartridge uses supported functionality; try incompatible major. | Compatible cartridge remains qualified after required tests; major mismatch requires explicit migration. |

### Integrity, repair, evidence preservation

The running HAM and each cartridge shall implement a read-only integrity check (fsck) and a distinct repair path. Repair is not an uninstall/reinstall shortcut, and a fresh archive with incomplete source must not be reported as recovered. A report includes original package ID/digests or explicit unknown, observed violations, byte/entry offsets when available, recoverable and nonrecoverable components, trusted source references, actions proposed/performed, output identity and requalification status. Recoverable cases include corrupted or missing derived binary/generated asset that can be rebuilt/rederived exactly from verified source and deterministic recipes, missing duplicate content available under its exact trusted identity, a deterministic archive metadata error whose payload is intact, and a failed save migration where an authorized original checkpoint exists. Irrecoverable cases include absent source or the only original asset with no trusted copy, unstable or incompatible dependencies, unknown authenticity, or malicious code requiring authorized correction. Untrusted data is never repaired into an assertively trusted release; repairs generate new candidates, never mutate original evidence and never silently invent source, copyrighted content or missing assets.

```mermaid
stateDiagram-v2
    [*] --> InertInput
    InertInput --> Checked: read-only fsck
    Checked --> Healthy: all required checks pass
    Checked --> RecoveryPlan: findings
    RecoveryPlan --> Quarantined: irrecoverable or policy blocked
    RecoveryPlan --> CandidateCopy: explicit authorized recovery
    CandidateCopy --> CheckedCopy: regenerate or restore verified bytes
    CheckedCopy --> QualifiedCopy: rescan and conformance pass
    CheckedCopy --> Quarantined: requirements fail
    QualifiedCopy --> Installed: separate authorized installation
    Healthy --> [*]
    Installed --> [*]
    Quarantined --> [*]
```

### Self-export and independent reconstruction

A running installation of HAM provides a concise **Downloads & Developer Center** with an offline export action for complete HAM, selected cartridge, SDK, all documentation, conformance suites and engineering evidence. The exports contain real source and exact inputs, not merely a remote URL, binary, or generated summary. Exports have independent version/content IDs and a verified inventory. Required content is accessible without loading untrusted game code. Source may exist compressed in the running distribution to conserve disk; extraction/export is local and independently verifiable. No requirement to store every optional third-party game's entire source in cabinet at all times beyond the installed package/export policy; the export manifest distinguishes installed and absent items. Official release exports are dependency-complete for designated offline reference toolchains, including lawfully redistributable prerequisites. Unredistributable external toolchain components (e.g., proprietary platform SDK or signing services) must have exact pinned references, installation/provisioning requirements and clear reconstruction limitations; no claim of a fully offline build for a missing prerequisite. Private signing credentials or production secrets never appear in a reconstruction archive.

The full engineering package comprises human-readable Markdown with embedded Mermaid and machine-readable specs/schemas, STRAT/DRIV/MOTI/ARCH/FEAT/SPEC/TEST links, rationale and decision records, implementation source, dependency/toolchain locks, offline build scripts and vendored inputs where lawful, original assets, legal notices, diagrams, tests/conformance fixtures, executable recursive suites, runtime and cartridge sources/packaging, reproducibility recipes, checksums in SHA-256 and SHA-512, SBOMs, scan results and known limitations, acceptance/verification/provenance reports, and the approved assignment/governance/handoff record. Export provides per-artifact identities and provenance. It preserves the exact installed baseline and release evidence, including failed/superseded decisions where within authorized scope. It does not include unrelated proprietary projects, secret keys, user private saves/profiles or raw personal telemetry by default. Optional player data export is a separate explicit action with its own schema/version and validation/migration.

Two reconstruction guarantees shall not be conflated:

1. **Reproducible release build:** with identical sealed implementation/source, pinned input/dependency identities, qualified toolchain/environment and deterministic packaging, an independent verifier rebuilds and compares the designated unsigned reproducible outputs byte-for-byte, then calculates SHA-256 and SHA-512 independently. Every comparison scope and any nondeterministic signing/store metadata are explicit. Signed Apple/Android store wrappers may require externally controlled signing/account/provisioning and need signature/content verification rather than a false promise of identical timestamped signatures. A discrepancy in designated reproducible bytes blocks qualification, even if gameplay passes.
2. **Specification-driven behavioral reconstruction:** an independent implementer, without original implementation, builds against the complete normative system/ABI specs, schemas, data contracts, acceptance vectors and lawful assets/reference fixtures. The resulting different implementation is judged by observable behavior/conformance and composed intended use; it need not have identical implementation bytes. This demonstrates specification completeness, not identity of machine code.

Independent evaluator runs on sealed candidate with separate writer custody. A parent accepts the exact candidate only after actual required verification and validation, including composed behavior. A feature-level green check does not prove integrated system readiness. Independent reconstructability of the entire platform is established incrementally for qualified targets; absence of a target/toolchain/account, store review, independently isolated evaluator or required test is a recorded blocker rather than a certified pass.

| SPEC ID | Normative requirement | Test input | Expected observable result |
|---|---|---|---|
| HAM-SPEC-REC-001 | `fsck` SHALL inspect cartridge and cabinet integrity through read-only bounded operation, with exact affected identity and diagnostic output. | Check healthy package and package with missing payload byte; measure original digests before/after. | First reports healthy; second reports affected file/hash; both originals unchanged and no execution. |
| HAM-SPEC-REC-002 | Repair SHALL create a separate output candidate, preserve original bytes/digests and original metadata, and require explicit target path. | Request repair with target equal to source; then provide fresh destination. | Destructive overwrite rejected; fresh candidate generated only from verified data; original unchanged. |
| HAM-SPEC-REC-003 | Verified generated artifacts SHALL be reconstructable from pinned inputs and deterministic recipes; missing unique source/assets cannot be fabricated. | Delete derived WASM from otherwise verified source and rebuild; then delete only original asset without backup. | First recovery creates artifact and verifies expected byte comparison; second reports irrecoverable material, remains quarantined. |
| HAM-SPEC-REC-004 | A repaired or migrated artifact SHALL be new candidate identity and require all applicable validation, scans, conformance and authorized install; original signatures shall not be reused after change. | Change one manifest field in recovery copy, attempt immediate activation and prior signature check. | Previous signature not valid for modified content; activation blocked until requalified and approved. |
| HAM-SPEC-REC-005 | Failed or interrupted repair/migration SHALL retain original evidence, data and last valid installed state; no partial activation. | Interrupt process while writing output candidate or during saved-game migration. | Original source/data and selected version remain unchanged; incomplete output marked aborted or quarantined. |
| HAM-SPEC-REC-006 | Recovery reports SHALL include every known input/output identity, findings, proposed/performed action, trusted source evidence, status, and missing inputs explicitly. | Recoverable and irrecoverable cases with unavailable hash evidence. | Reports distinguish recoverable vs blocked and unknown vs verified checksums; no success on incomplete evidence. |
| HAM-SPEC-REC-007 | Running HAM SHALL export entire installed edition's reconstructable engineering package with source, specs, tests, diagrams, dependencies/build metadata, exact cartridge inventory and evidence offline. | Disable network, export complete HAM from reference runtime, inspect manifest/archive. | All mandatory files resolve locally; both checksum lists verify; absent/unqualified dependencies or platforms explicitly disclosed; no online service contacted. |
| HAM-SPEC-REC-008 | Runtime export SHALL support complete and individual system/cartridge/SDK/specification packages, with correct version and machine/human-readable forms. | Export full spec, SDK and one cartridge version independently. | Each matches selected identity and contains required files; no context-dependent links to inaccessible chat/repository. |
| HAM-SPEC-REC-009 | With provisioned sealed inputs and pinned offline toolchain, a nonproducer verifier SHALL rebuild designated unsigned outputs, compare every byte, and independently calculate SHA-256/SHA-512; mismatches block acceptance. | Rebuild exact fixture in independent environment; mutate one output byte before compare. | Exact build passes both hashes and byte comparison; mutated artifact fails and retains finding, no release. |
| HAM-SPEC-REC-010 | Specification reconstruction SHALL be independently assessed against behavioral/conformance and integration suites without consuming original implementation source. | Give evaluator specs/ABI/fixtures only; produce alternative reference provider. | Execute observable tests against both providers; report pass/fail per mandatory case; different binary bytes alone do not fail behavioral equivalence. |
| HAM-SPEC-REC-011 | Exports SHALL not embed private signing keys, unrelated reference project source, credential material or personal player data by default; player-data export is a separate authorized action. | Export complete engineering bundle from fixture containing separate player profile and signing key in host vault. | Neither private data nor keys appear in bundle; matching source/license/evidence included; explicit player export emits only approved schema/data. |
| HAM-SPEC-REC-012 | Reproducibility scope SHALL identify platform, unsigned artifact, exact source/toolchain, external signing/store controls and incomplete targets separately. | Compare Android unsigned package vs timestamped signed package and attempt iOS build without signing account. | Unsigned comparison reported precisely; signature verification separately recorded; iOS signing/qualification blocked—not reported as byte-for-byte passed. |
| HAM-SPEC-REC-013 | A published reconstruction bundle SHALL be independently consumable without ChatGPT, Codex, GitHub or a network connection after necessary platform tooling is provisioned. | Fresh isolated reference development host using exported bundle, all external network denied. | Build and tests run with supplied locks/source/fixtures; external prerequisites unavailable => explicit failure, never hidden substitution. |

### Integration gates for the initial vertical cartridge increment

The trusted parent composes actual sealed runtime, cartridge and SDK/maintenance artifacts—not just conceptual documents. Execute positive and negative vectors in independent acceptance over native Linux and browser reference hosts first; platform-specific mobile and other native profiles remain pending until physically/device-qualified. Each test is a leaf in a recursive suite; unique test identities and raw evidence roll up, attempts remain distinct. The most important early vertical gates are:

| Integration suite | Cross-boundary input | Expected composition result |
|---|---|---|
| HAM-SUITE-CART-INT-001 | Manifest fixture → compiled WASM module → archive digest → import → game launch | Exact qualified content executes only via host ABI, both presentation modes work, input/score/save contracts hold. |
| HAM-SUITE-CART-INT-002 | Rejected traversal, import escape, resource bomb, source/asset tamper, stale evidence | Every prohibited path fails closed, no active install/host effect, complete diagnostics. |
| HAM-SUITE-CART-INT-003 | SDK-generated source/spec/test → native and web host conformance replay | Same canonical state, correctly classified rule/assist events; real 2D/3D presentation verified separately. |
| HAM-SUITE-CART-INT-004 | Damage derived cartridge artifact, fsck, repair new copy, rescan, requalify, explicit install | Original package preserved; recovered candidate digest/provenance identified; acceptance only after both gates. |
| HAM-SUITE-CART-INT-005 | Complete running HAM export → independent clean offline rebuild and spec-driven alternative provider | Designated artifacts byte-compare, behavioral alternative passes specified tests, complete evidence and explicit unavailable qualifications. |
| HAM-SUITE-CART-INT-006 | Channel-constrained mobile profile, bundled qualified game and prohibited arbitrary import | Qualified game has gameplay parity; arbitrary import status documented; no native update or unapproved capability exposure. |

The actual release report distinguishes planned, executed, failed, blocked, passed and independently accepted tests. No claim of measured capacity, malware immunity, cross-device storefront approval, full debugger functionality, complete implementation, reproducibility or behavioral equivalence is established by this specification alone.


## Implemented preview-specific ABI

# Asteroid Belt: simulation vertical slice

Copyright © 2026 Frederick Bloom. AGPL-3.0-only. See LICENSE.

This is an original arcade game simulation about navigating an energy field,
collecting cells, avoiding moving hazards, and repelling hazards with a
limited-energy defense pulse. It uses no content from existing commercial
games. It is a bounded, deterministic 60 Hz integer simulation in Rust. The
browser/native host is responsible for rendering and input scheduling. The
compiled WebAssembly module requires no host imports.

## Build and check

Use the parent Hanaden mise configuration (Rust 1.101.0, Node 24.24.0 and
RTK 1.4.0). This standalone crate has no Rust package dependencies. The target
must already be installed.

```sh
mise exec rust@1.101.0 -- cargo +1.101.0 fmt --manifest-path /path/to/Cargo.toml -- --check
mise exec rust@1.101.0 -- cargo +1.101.0 clippy --manifest-path /path/to/Cargo.toml --all-targets -- -D warnings
mise exec rust@1.101.0 -- cargo +1.101.0 test --locked --manifest-path /path/to/Cargo.toml
mise exec rust@1.101.0 -- cargo +1.101.0 build --locked --manifest-path /path/to/Cargo.toml --release --target wasm32-unknown-unknown
```

Copy the resulting release `ham_asteroid_preview.wasm` to `asteroid.wasm` next
to this README. The JavaScript tests instantiate that exact binary, without a
browser shim.

```sh
mise exec -- node --test /path/to/tests/wasm.test.mjs
mise exec rust@1.101.0 -- sh /path/to/tests/mutation-check.sh
sha256sum -c SHA256SUMS
```

The mutation runner makes isolated disposable copies of this crate and tests
one controlled fault at a time. It requires both an actual target-test failure
and nonzero exit, not merely failure to compile.

## Numeric ABI v0 (preview)

The public Rust C-style functions are exported as WebAssembly functions with
i32/f64 numeric types. No pointers cross the boundary and no host imports are
required.

| Function | Contract |
|---|---|
| `ham_reset(seed: u32)` | Reset complete run; repeat seed for deterministic positions and history. Seed zero maps to a fixed nonzero seed. |
| `ham_tick(ax, ay, az, pulse: i32)` | Advance one 60 Hz physics step; axes clamped to [-32767,32767]; only pulse=1 requests defense. Pause or game-over freezes tick. |
| `ham_command(op, value: i32) -> i32` | Accept valid commands (1); reject invalid values/opcodes without mutation (0). |
| `ham_value(field: i32) -> f64` | Read a game scalar. Unrecognized fields return -1. |
| `ham_entity_count() -> i32` | Current count of energy and hazard entities, up to 32. |
| `ham_entity(index, field: i32) -> f64` | Read a numeric entity field. Negative, out-of-bounds index or invalid field returns -1. |

Command operations:

| Operation | Values |
|---|---|
| 1 skill | 0 Easy, 1 Normal, 2 Hard, 3 Adaptive (progress-based hazard rate) |
| 2 rules | 0 Classic, 1 Deluxe (faster hazards and larger subsequent sectors), 2 Modern (depth navigation and hazards) |
| 3 add lives | 1–10. Lives are capped at 99; can revive a game-over run with new grace. |
| 4 pause | 0 resume, 1 pause. |

Scalar selectors:

| Field | Value |
|---:|---|
| 0 | player x, world 0–1000 |
| 1 | player y, world 0–720 |
| 2 | player z, world -180–180 |
| 3 | score (u32, saturating) |
| 4 | lives (initially 3, maximum 99) |
| 5 | energy (0–100; starts 100) |
| 6 | sector (starts 1, saturates 9999) |
| 7 | collected cells this sector |
| 8 | target cells this sector |
| 9 | game over (1/0) |
| 10 | paused (1/0) |
| 11 | difficulty |
| 12 | rule profile |
| 13 | score class: 0 standard, 1 changed, 2 assisted, 3 reserved for host sandbox policy |
| 14 | simulation ticks (u32, saturating) |
| 15 | defense-pulse cooldown ticks |
| 16 | damage grace ticks |

Entity selectors: 0 x, 1 y, 2 z, 3 radius, 4 kind (0 hazard, 1 energy).
Indices are a current frame snapshot and can shift on collection.

## Gameplay and host responsibilities

- Fresh runs are Classic/Normal, centered at (500,360,0), with 3 lives,
  energy 100, and 120 ticks of collision grace.
- Skill modifies hazard speed; Deluxe increases pace and later sector target.
  Modern has spatial physics. Rule-profile switches do not reset score or
  lives, but crossing the planar / spatial boundary resets player depth,
  places the live entities in the new dimensional field and grants grace.
- Render mode (2D / 3D) is independent of simulation. The host should
  preserve run state and score classification on purely visual changes.
- Any non-no-op skill/profile change stays classified `changed`; adding
  lives permanently marks `assisted`, which takes precedence.
- A pulse costs 25 energy and has 48 ticks cooldown; holding a valid pulse
  request may repeat once the cooldown is finished. Energy slowly regenerates
  and gains 18 from a collectible. Four starting-cell pickups, at 100
  points each, clear the first sector and award a 250-point bonus. Hazard
  collisions cost a life and grant grace.
- The host must call `ham_tick` at a stable 60 Hz, handle user input and
  release, implement display and UI, save high scores under a documented
  class/rules/skill policy, and implement trusted cartridge and platform
  controls. Those are outside this crate.
- This preview contains no package loader, multiplayer networking,
  untrusted-code execution policy, physical isolation, OS installers, or
  browser/device-compatibility guarantee.

## Test evidence

- 22 Rust native unit tests passed.
- 11 actual compiled WASM runtime tests passed, including deterministic reset,
  independent instances, live commands, malformed/hostile input, state
  bounds, and steering to collect all cells and advance a sector.
- Five targeted fault injections were detected: invalid command acceptance,
  pause bypass, collision grace bypass, pulse-cooldown bypass, and missing
  assisted-classification. All failed their named tests (rather than failed
  compilation).
- Rust format check, strict Clippy all-target lint, and release WASM build
  succeeded. See `evidence/` for raw logs and exit codes. This is narrowly
  scoped evidence for this original game preview, not exhaustive mutation,
  safety, platform, or entire product coverage.


---



# Cabinet–cartridge execution model — authoritative revision
Copyright © 2026 Frederick Bloom. Design decision approved in conversation 2026-12-29.
**This supersedes the executable/native/WASM cartridge proposals** in the earlier baseline.

The cabinet owns a generic, built-in meta-game engine: scheduling, deterministic state,
collision/physics services, scene construction and rendering, audio, input, persistence,
scores, multiplayer, debugging, library, package validation and security. The cabinet is
implemented in Rust; a browser may run the cabinet's trusted Rust engine compiled to WASM.
WASM is a distribution format of the cabinet, never a cartridge payload.

Cartridges are **pure data**: declarative game metadata, validated assets, levels,
mechanics, scene/style declarations, rule graphs, a game-domain source language
(working name HGL), and its cabinet-specific validated bytecode. The bytecode is data to
a constrained interpreter built into every cabinet, not arbitrary native/OS/JavaScript/
WASM code. The cabinet interprets instructions and exposes only the defined game
operations. It never loads a cartridge DLL, runnable program, browser script, WASM,
native library or service executable, regardless of whether independently sandboxed.
No direct filesystem, network, OS, host device, dynamic code loading or shell access.

The HGL specification must define source grammar, types and semantics, category-specific
game behavior, appearance and feel, live 2D/3D representation, skill and rules changes,
controllers, deterministic multiplayer, compiler/decompiler/disassembly, debugger,
source maps, canonical serialization, verifiers, compatibility and migrations. A
canonical decompile must reconstruct equivalent source and exact canonical bytecode on
recompile; byte-identical original source requires separately preserved original text,
comments and formatting.

Resource controls remain necessary for hostile data: archive traversal/expansion,
content type limits, structured asset decoders, validation of typed VM instructions and
control flow, memory/fuel/stack budgets, deterministic calls, bounded loops and rendering
limits. Reject malformed content before interpretation; enforce runtime budgets
as defense in depth. A package scanner never proves arbitrary code or data harmless.

## Preview qualification boundary
The first original Asteroid Belt gameplay experiment embeds game-specific Rust/WASM
logic in the prototype cabinet, with a hard-coded numeric ABI and browser renderer.
It demonstrates live view, controls, scoring and offline delivery, **not a valid HGL
cartridge, generic meta-engine, VM/compiler/decompiler/debugger or data-only package**.
No third-party cartridge executes. This binary is only the first mechanics prototype.
New specialist contracts will supersede the legacy cartridge API/format before further
game implementation.

```mermaid
flowchart TD
 H[Universal cabinet: trusted Rust engine] --> V[Cabinet meta-game VM and verifier]
 H --> R[Host rendering input physics persistence]
 P[Cartridge tar.gz: pure game data] --> V
 P --> A[Declarative assets and levels]
 P --> S[Game language source and VM bytecode]
 S --> V
 A --> V
 V -->|Bounded game operations only| R
 V --> D[Debugger and deterministic replay]
```
