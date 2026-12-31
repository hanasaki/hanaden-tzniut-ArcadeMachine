# Local authorization boundary

Make denied actions testable while production identity, cryptography and delegation remain deferred.

## Required behavior

**SECURITY-01**  Provide the security ports documented in the public contract. Local identity strings are asserted by the caller. They are suitable only for a trusted single-user host. Reject blank identifiers, actor longer than 80 bytes or id longer than 128 bytes.

**SECURITY-02**  Deny an actor in the configured denied list before mutation. A deny-all fixture always returns DENIED. Every unsupported production operation returns UNSUPPORTED, including signing, verification and encryption. Never manufacture proof.

**SECURITY-03**  Keep the trusted host controller distinct from the JSON application boundary. Do not expose generic host commands, remote credentials, or agent-driven Git controls over a network. Cedar remains optional future policy work.

## Acceptance vectors

| Case | Input and preconditions | Required observation |
|---|---|---|
| SECURITY-T01 | Configured denied actor attempts a board | DENIED, no ledger entry |
| SECURITY-T02 | Empty actor | BAD_IDENTITY |
| SECURITY-T03 | Invoke verify with empty proof | UNSUPPORTED |
| SECURITY-T04 | Call the deny-all adapter | DENIED |

## Construction order

Read the published boundary and dependency list. Compile a consumer against an interface double before linking the provider. Run the cases above independently, then rerun them through the composed application wherever the port is externally observable. Capture inputs, observed outputs, process status and failure evidence for each case.
