# Arcade Machine

Arcade Machine is a browser arcade design with original, data-only cartridges, offline play, accessible controls, help, local state and a marketing entry page. This repository currently contains recovered engineering specifications and their acceptance suites. Executable gameplay and production deployment remain unqualified.

## Read the design

- [Architecture and technical contracts](docs/arch-design/ArcadeMachine.arch.0.0.1-draft-001.md)
- [Complete engineering specification](specs/engineering.md)
- [Individually owned requirements](specs/strategies/)
- [Recovery limitations](engineering/recovery-gaps.md)
- [Game-local collaboration history](docs/ai-hitl/chronicles/)
- [Recovered identity standards](specs/standards/)

The product is Arcade Machine. Browser delivery is the active scope. Historical native/editor material is retained as source context and requires explicit scope approval before implementation.

## Verify the documents

Run from the worktree root with Python 3 and the dependencies declared by the verification scripts.

```sh
python3 specs/assemble.py
python3 tests/verify_requirements.py
```

The first command regenerates the integrated specification from its owned requirement documents. The second checks requirement structure, links, suites and other declared documentation invariants. A successful documentation check does not establish a passing browser gameplay test. Every requirement records its actual execution status and evidence separately.

## Engineering ownership

Strategies own motivators, motivators own drivers, drivers own features, and features own specifications. Every node has acceptance suites with inputs, expected outputs, verification and validation. Parent regression incorporates child executions once and retains its own acceptance tests. Preserve stable HAM identifiers when editing a requirement.

## Publication

The marketing source is under docs/site-src. Configure its Play link after a qualified game release URL exists. The local Chronicle preserves selected visible dialogue with explicit coverage gaps. Preserve original source bytes and attribution when creating exports.

Copyright 2026 Frederick Bloom. See LICENSE and NOTICE.md for distribution terms.
