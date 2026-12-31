# Notification transport

Deliver optional application notifications independently of authoritative transaction completion.

## Required behavior

**COMMUNICATION-01**  Publish a serialized reply only after a ledger return. Replayed notifications may repeat. Consumers deduplicate by request ID. No ordering beyond the ledger is promised. A transport failure cannot undo a committed transition.

**COMMUNICATION-02**  Implement a bounded, nonblocking local channel with explicit full/disconnected failure. Supply a no-op sink. The standard CLI selects that sink.

**COMMUNICATION-03**  The optional peer feature opens Zenoh TCP on an explicit loopback endpoint with multicast and gossip disabled. Publish JSON on comboard/observations. Never dispatch remote shell commands. The loopback example starts a listener then a sender and checks payload equality within bounded retries.

## Acceptance vectors

| Case | Input and preconditions | Required observation |
|---|---|---|
| COMMUNICATION-T01 | Second send to full capacity-one local channel | Failure without blocking |
| COMMUNICATION-T02 | Receive first value | Original JSON value |
| COMMUNICATION-T03 | Zenoh example with two local sessions | Receive ping payload |
| COMMUNICATION-T04 | Unavailable sink after ledger commit | State and reply remain durable |

## Construction order

Read the published boundary and dependency list. Compile a consumer against an interface double before linking the provider. Run the cases above independently, then rerun them through the composed application wherever the port is externally observable. Capture inputs, observed outputs, process status and failure evidence for each case.
