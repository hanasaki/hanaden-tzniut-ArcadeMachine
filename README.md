# Hanaden Arcade Machine

An original arcade gaming cabinet and collectible game-cartridge system. Version 0.0.2 alpha has initial documentation-only governance and continuity checkpoints on the authorized recovery/0.0.2-alpha branch; full design documentation follows under independent audit. No independently qualified executable gameplay, deployment or production release is claimed.

Planned native Rust and existing-browser WebAssembly runtimes share deterministic logical gameplay and trusted versioned library contracts. One per-target executable will embed host libraries, a self-extractable VS Code extension, browser export and original source-only HGL cartridge/developer references. No native game payload, custom VM or bundled browser. The first direct-host reference tests an original asteroid game before deriving the cartridge ABI/language. Offline play, controls, live presentation/settings, catalog and safe admission are in scope; network multiplayer is deferred.

## Read the design

- [Constitution](CONSTITUTION.md)
- [Approved agent contract](AGENTS.md)
- [0.0.2 Draft003 architecture](docs/arch-design/ArcadeMachine.arch.0.0.2-draft-003.md)
- [Historical recovery architecture](docs/arch-design/ArcadeMachine.arch.0.0.1-draft-001.md)
- [Engineering specification (generated view)](specs/engineering.md)
- [Owned requirement tree](specs/strategies/)
- [Engineering recovery gaps](engineering/recovery-gaps.md)
- [Continuity and recovery evidence](docs/recovery/ContextContinuityReport-0.0.2.md)
- [Game-local Chronicle (private)](docs/ai-hitl/chronicles/)
- [Identity standards](specs/standards/)
- [Version history](CHANGELOG.md)

Verify paths at approved checkpoint; older designs remain historical evidence, not qualification. Preserve stable HAM identifiers and acceptance suites per node, with independent verification/validation. Consult the approved AGENTS.md and pinned swarm references/templates before authorized work. Product implementation is blocked until qualified isolation, exact tools, target facilities and approved scopes are demonstrated.

## Verify documentation

Historical repository commands, to be invoked only after authorized scope, confirmed paths and preflight:

    python3 specs/assemble.py
    python3 tests/verify_requirements.py

The first regenerates the integrated view from owned requirement documents; the second verifies documentation structure and trace/suites. These are not gameplay tests, and no execution of them is claimed by this document. Code, test execution, deployment and external site generation are not part of initial documentation checkpoint.

## Publication and license

Existing marketing source is under docs/site-src. Configure Play only on verified qualified release URL; 0.0.1 production identity/link is not yet substantiated. Preserve private Chronicle and evidence capture gaps; do not publish owner discourse or private payloads. Original 0.0.1 release, if verified, stays read-only.

Copyright 2026 Frederick Bloom. AGPL-3.0-only official project and cartridges; see LICENSE and NOTICE.md. External dependencies subject to approved permissive/noncopyleft policy and compatible attribution. No unlicensed copied commercial game or asset.
