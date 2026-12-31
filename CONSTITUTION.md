# Hanaden Arcade Machine Constitution

Copyright 2026 Frederick Bloom. Proposed 0.0.2 charter, subject to owner ratification; documentation handoff does not ratify the charter. The owner's recorded express authorization controls, not this draft.

## Purpose and product boundary

The mission is a safe, portable, original arcade cabinet with independently collectible source-only HGL game cartridges, shared host library contracts, accessible player controls and an offline developer workflow. Native Rust uses measured hardware adapters; browser uses its installed WebAssembly facilities. Original games and lawful assets only. Network multiplayer and external extension implementation deferred in 0.0.2; future separately verified native extensions are approved direction only, under separate trust-boundary design/authorization. Project and official cartridges AGPL-3.0-only; dependencies approved permissive/noncopyleft and compatible, rights verified.

## Invariants

1. One authoritative owned requirement per node. Constitution, STRAT, MOTI, DRIV, FEAT, SPEC and owned test suites form acyclic ownership with typed dependencies. Preserve HAM identifiers and trace all changes to decisions, independent test results and artifacts.
2. Host-owned verified libraries with explicit interfaces; cartridge distributes source/metadata/nonexecutable assets only. Load-time HGL compilation to standard WASM, independent admission and bounded capability sandbox. No custom VM, no cartridge native binary, no cache bypass; trusted host internal JIT not cartridge payload.
3. Native and browser canonical logical game behavior under identical declared inputs, never cross-target binary identity. Prove direct-host original asteroid reference completely before deriving stable ABI/HGL. Live settings are game-declared, bounded and transactional, preserve replay/state; settings explicitly requested and accessible.
4. API-first, testable increments; every tier owns suites and actual positive/negative/edge oracles; independent nonproducer verification and intended-use validation, exact reproducibility, parent composition and impact requalification. Missing/failed/blocked/NOT RUN never counts as pass.
5. Recursive swarm, scoped one-parent grants, exact immutable input, independently qualified bwrap or specifically approved equivalent sandbox, no worker Git privilege. Trusted controller alone may promote reviewed exact artifacts under authorization. Every HITL question evaluates alternatives, risks, benefits and complete blast, records answer and replans.
6. Preserve exact original evidence and private append-only AI-HITL Chronicle. Recovery observations separate evidence, testimony and uncertainty. Never fabricate provenance, identities, usage or test results. Protect owner data, no public Chronicle. Maintain immutable version history and qualified release links only.
7. Explicit owner approval for scope/policy/ABI/security/license choices, initial implementation increment, release/promotion and exception. Alpha remains documentation-only; implementation BLOCKED until separately authorized exact initial increment and actual tool, environment and isolation qualification. Prefer agent-driven Codex Cloud if independently proven; fail closed. A test pass is not release authority.

8. All communication is concise, objective, complete and evidence-first. No fluff, repetition or unsupported conclusions; brevity shall not remove source traceability, evidence, risks, limitations, alternative appraisal or impact analysis. Every HITL question preserves approved option/blast/recommendation contract.

9. Tooling invariant: Bash, Rust, Rust scripting/ZScript, JSON/JSONL; approved Git/mise and Zenoh Rust messaging library. Exact verified Rust stable and dated nightly for ZScript pinned in mise. Prefer established permissive generic libraries, minimal dependencies; any other language/tool/library requires explicit owner approval with alternatives, rationale, risks and impact closure. No Python; prior immutable design tool candidates are not approvals.

## Authority and amendment

Frederick Bloom is the owner. Approved AGENTS.md and owned specification tree govern execution; the immutable owner-approved Draft003 snapshot guides discovery; an approved design snapshot is not authorization to implement, execute tests, deploy or change the charter. Handoff decisions and environment qualification are separate records. Any amendment records exact before/after versions and requirement, implementation, tests, evidence, docs/release and lateral impact; independent audit and owner approval before effective change. Preserve historical versions.
