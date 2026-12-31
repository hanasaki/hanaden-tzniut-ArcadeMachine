# Hanaden Arcade Machine

Original arcade gaming cabinet and independently collectible source-only game cartridges. Frederick Bloom © 2026. **0.0.2-alpha: documentation-only handoff; implementation BLOCKED. Product tests NOT RUN.** Prior production URL and exact historical artifact/source identity remain unverified.

## Start here

- [Handoff and next gates](engineering/HANDOFF.md)
- [Agent contract](AGENTS.md) (approved predecessor and owner-directed amendment; see authority).
- [Proposed Constitution](CONSTITUTION.md) (ratification distinct from documentation checkpoint).
- **Approved immutable architecture/design snapshot:** [Draft003 Markdown](docs/arch-design/ArcadeMachine.arch.0.0.2-draft-003.md) and [PDF](docs/arch-design/ArcadeMachine.arch.0.0.2-draft-003.pdf). Approval of design documentation does not authorize implementation. Historical [Draft001](docs/arch-design/ArcadeMachine.arch.0.0.2-draft-001.md), [Draft002](docs/arch-design/ArcadeMachine.arch.0.0.2-draft-002.md), [0.0.1 design](docs/arch-design/ArcadeMachine.arch.0.0.1-draft-001.md).
- [Owned requirements](specs/strategies/), [integrated view](specs/engineering.md), [test contracts/status](tests/README.md), [requirement report](tests/requirements-report.json).
- [Recursive assignment templates](docs/templates/), [Kanban](engineering/kanban/board.md), [execution qualification ADR](docs/adr/ArcadeMachineExecutionQualification.decis.0.0.2.md), [recovery gaps](engineering/recovery-gaps.md).
- [Engineering reference applicability and read-order](docs/references/EngineeringReferenceApplicability-0.0.2.md): exact upstream SDLC/TDD, workforce and UTCRS source contracts; [per-file provenance](docs/references/EngineeringReferenceProvenance-0.0.2.jsonl). Reference evidence, not automatic tool or execution permission.
- [Continuity report](docs/recovery/ContextContinuityReport-0.0.2.md), [historical artifact evidence](docs/recovery/HistoricalArtifactRecovery-0.0.2.md), [private game-local Chronicles](docs/ai-hitl/chronicles/), [identity standards](specs/standards/), [version history](CHANGELOG.md).

Branch `recovery/0.0.2-alpha`: controller-verified pre-reconciliation audit basis `8d372215142fb4743c4ec534384f34f99c834e475bdfc6ddc2b5346257e1621d`. Recheck actual tip and authorization after new controller checkpoint; do not infer a release. Audit: persistence PASS, completeness PARTIAL, implementation BLOCKED. Canonical owned requirements have stable HAM IDs and their own positive/negative/edge suites; no invented results. Test contract files are specifications/fixtures for future qualification, not executed evidence. Historical 0.0.1 Python `specs/assemble.py` and `tests/verify_requirements.py` are **unapproved and stale for revised hierarchy**, unmodified and NOT RUN. Never invoke; replace their functions in Rust/Bash after separate authorization and independent qualification; generated view/status reviewed as documentation only.

## Intended product

Native Rust and existing-browser standard WebAssembly runtimes share deterministic logical gameplay, verified host library interfaces, original games, off-line play, configurable controls, live presentation/settings and developer workflow. One native executable per target embeds trusted libraries, extractable VS Code extension, browser export and reference source-only HGL cartridges; no bundled browser, custom game VM or native executable game payload. Complete original direct-host asteroid reference on both runtimes before freezing ABI/HGL. Network multiplayer deferred.

## Authority
Owner-corrected allowlist: Bash, Rust, Rust scripting/ZScript, JSON/JSONL; prior approved Git (controller only), mise and Zenoh Rust messaging library. Exact verified Rust stable and dated nightly for ZScript pinned in mise. Prefer established permissive generic libraries/minimal dependencies; any other language/tool/library needs explicit owner approval with alternatives, rationale and blast. No Python. Candidate tooling in immutable Draft003 is not approval. Earlier Python documentation editing/validation was noncompliant; the corrective amendment and digest manifest use Bash only. No product tests or legacy scripts ran.


Owner approves exact next scope. Root coordinator farms specialist work; independent auditors qualify evidence. Controller alone performs authorized Git operations. Prefer agent-driven Codex Cloud if actual Linux environment, containment, exact pins and target facilities independently qualify; otherwise fail closed. No product code/tests, tooling installation, schedules, site generation or deployment under documentation scope. Release links require actual qualification and express authorization.

AGPL-3.0-only project and official first-party content, with approved permissive/noncopyleft dependencies; see LICENSE and NOTICE.md. Original/lawfully supplied assets only. No disclosure of private Chronicle in public artifacts.
