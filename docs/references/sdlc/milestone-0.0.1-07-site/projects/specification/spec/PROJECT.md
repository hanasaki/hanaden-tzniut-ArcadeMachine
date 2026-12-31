# Specification compiler

Compile the authoritative subset of embedded Mermaid into deterministic transition triples without a runtime JavaScript dependency.

## Required behavior

**SPECIFICATION-01**  Accept one Markdown fence beginning with three backticks immediately followed by mermaid, LF, stateDiagram-v2 and LF. Require one nonempty edge per line, using FROM space --> space TO space : space TRIGGER. Identifiers contain ASCII letters and underscores. Preserve order.

**SPECIFICATION-02**  Reject repeated source/trigger pairs, multiple definitions, unsupported labels, a missing close fence, unreachable source states and a graph without a path from Ready to Released. Return ordered triples of source, trigger and target. Rust enum matching rejects unknown states during the TDD build.

**SPECIFICATION-03**  The TDD build script consumes the graph and emits a match function to OUT_DIR. The compiler owns syntax. The diagram owns legal edges. The provider owns guards. ER, sequence and flowchart conventions are documented for expansion and are not executable in this version.

## Acceptance vectors

| Case | Input and preconditions | Required observation |
|---|---|---|
| SPECIFICATION-T01 | Parse lifecycle.md | Nine edges in declared order |
| SPECIFICATION-T02 | Parse examples/invalid.md | AMBIGUOUS |
| SPECIFICATION-T03 | One unconnected source state | UNREACHABLE |
| SPECIFICATION-T04 | Missing trigger | NO_TRIGGER |

## Construction order

Read the published boundary and dependency list. Compile a consumer against an interface double before linking the provider. Run the cases above independently, then rerun them through the composed application wherever the port is externally observable. Capture inputs, observed outputs, process status and failure evidence for each case.
