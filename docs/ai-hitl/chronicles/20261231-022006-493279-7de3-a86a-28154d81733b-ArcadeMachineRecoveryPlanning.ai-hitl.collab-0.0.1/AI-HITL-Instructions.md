# AI-HITL Instructions

## Recorder and reader flow

For the proposed DRAFT-1 journal, write the self-contained schema header first. Preserve the original input, bind its event family to a local payload schema, then validate the envelope and payload. On failure report the offending field without advancing the accepted sequence. On success persist local content before acknowledging the journal append. A reader loads the header and validates each selected complete record. Full replay verifies the chain and rebuilds state. Closure requires an explicit decision. The GEE examples below retain their original wire format.

```mermaid
flowchart TD
    A[Write or read header] --> B[Resolve local schemas]
    B --> C[Validate event and payload]
    C -->|Invalid| X[Report error]
    C -->|Valid capture| D[Persist payload then append event]
    D --> E[Acknowledge capture]
    C -->|Full replay| F[Verify chain and rebuild state]
```

A user request starts an attempt. A reply and an observed outcome complete it. Usage attaches to the same attempt when available. Missing outcomes stay incomplete.

```mermaid
sequenceDiagram
    participant H as Human
    participant R as Recorder
    participant A as Agent
    H->>R: Original request
    R->>A: Start attempt
    opt Reply observed
        A->>R: Original reply
    end
    opt Terminal observed
        A->>R: Outcome
    end
    opt Usage available
        A->>R: Receipt for attempt
    end
```

The Chronicle stays open across individual attempts. An explicit close records the reason, conclusion and unresolved items.

```mermaid
stateDiagram-v2
    [*] --> OPEN
    OPEN --> CLOSED: Explicit closure
```

## Purpose and fit

Record one conversation in one portable directory. Use the Generic Event Engine (GEE) v2.0.0 event as the JSONL record. Use its typed payload descriptors for dialogue, usage receipts, and original UTCRS evidence. Store referenced bytes inside the directory. This keeps the existing contracts usable without creating another universal schema. A reader needs the directory to recover the transcript; the JSONL alone contains references.

## Schema decision and filename example

**UTCRS v1.0.0 alone: no.** Its event-type list excludes chat messages, and its log payload rejects structured model usage. Preserve native UTCRS test evidence unchanged inside the Chronicle. Use GEE v2 for the enclosing journal.

The filename stem means the full Hanaden Extended UUIDv7 directory name, including slug, class and version. Copy it verbatim before the file extension. Using your supplied name:

```text
docs/ai-hitl/chronicles/20261001-151013-986219-73d5-a7f2-0ce763998b52-HanadenEcosystemArchitectureDesign.ai-hitl.collab-0.0.1/
  20261001-151013-986219-73d5-a7f2-0ce763998b52-HanadenEcosystemArchitectureDesign.ai-hitl.collab-0.0.1.jsonl
  20261001-151013-986219-73d5-a7f2-0ce763998b52-HanadenEcosystemArchitectureDesign.ai-hitl.collab-0.0.1.schema.json
  AI-HITL-Instructions.md
  STATE.md
  objects/
```

## How an IDE consumes the directory

An adapter for Cursor, Antigravity or Zed can use this offline mapping. It describes expected adapter behavior; native integration remains untested.

| IDE view | Fields or evidence | How to display it |
|---|---|---|
| Transcript | context.session_id, sequence, actor_kind, local message descriptor | Read in order, verify local payload length and digest, decode the exact text and label the speaker. |
| Replies and corrections | context.causation_ids | Link back to the earlier message; keep both texts visible. |
| Timeline | operation_id, attempt_id, phase, outcome | Group retries by operation. Give each attempt its own status. |
| Usage | resource.usage and local typed receipt | Deduplicate receipts; show unknown counts as unknown. |
| Test panel | Native UTCRS record | Display run_id, test_id and the reported outcome. Keep an unsupported claim in the transcript. |

**Consumer test:** Read scenario 9 one line at a time. The IDE shows a running review after line 1, a stop request with the attempt still open after line 2, and a cancelled attempt after line 3. The conversation stays open.

## Directory contract

Use the full Hanaden Extended UUIDv7 name, including slug, class and version, for the directory. Repeat that exact name before the extensions `.jsonl` and `.schema.json`. The latter is the local event schema. Include its complete schema dependencies and referenced definitions locally, resolving their original identifiers offline. Include `AI-HITL-Instructions.md`, `STATE.md`, and the content files addressed by the events. Use the same instructions across Chronicles. Freeze schemas with each Chronicle.

## Capture and replay

1. **Append one GEE event per observed action.** Use the Chronicle identity in `context.session_id`. Preserve the engine's required fields and types. Reuse `operation_id` across retries, mint a distinct `attempt_id` per execution, and link replies or corrections with `causation_ids`. Resolve every required reference inside this directory. A downstream index can link different Chronicles.
2. **Record exactly what was available.** Save original text bytes as a local payload using `storage: cas`, its digest, byte count, media type and fidelity. Use human and agent actor kinds for their respective messages. Preserve source order. On import, keep available native data, record capture limitations, and distinguish source time from observation time. Use live UTC with six fractional digits for new Chronicle observations. Keep original precision for historical data. Preserve GEE decimal-string nanoseconds for measured duration.
3. **Keep typed evidence.** Use the existing event types `operation.start`, `operation.terminal` and `resource.usage` for model attempts. A provider usage receipt uses the GEE usage schema with attempt, provider, model, basis and token counts. Keep the reported effort in the original local provider receipt when available. Record unknown counts as null. UTCRS events retain their original envelope and payload schema. Copy evidence that belongs to the conversation locally. A message reporting that a test passed is evidence of the statement; the test result itself requires the actual UTCRS record.
4. **Replay deterministically.** Check line structure against the bundled schemas, then verify sequence, local references, payload length and digest, and start/terminal pairing per attempt. Deduplicate repeated receipts by their source identity; flag conflicting copies. Append corrections, clarification and recovery observations. Preserve the original bytes. Rebuild the state file from the event history.

### Example interaction

```text
Human message ──► attempt start ──► agent reply ──► terminal(succeeded)
                        │
                        └── usage receipt, when available (same attempt)
```

For a human message containing exactly `Show the plan.`, the human event can carry the following validated payload descriptor. The locator is relative to the Chronicle directory. A reply links back with `causation_ids`.

```json
{
  "sha256": "700ff786f57d014faa094c6dcd209becdbce46573cb9c2b3b72345bc249df920",
  "bytes": "14",
  "media_type": "text/plain; charset=utf-8",
  "fidelity": "original",
  "privacy": "private",
  "storage": "cas",
  "locator": "objects/700ff786f57d014faa094c6dcd209becdbce46573cb9c2b3b72345bc249df920",
  "reason": null,
  "schema": null
}
```

### Chronicle state

```text
OPEN ── explicit close(reason, conclusion, unresolved items) ──► CLOSED
```

An attempt with a start and no observed terminal remains incomplete. A failed attempt can coexist with an open Chronicle. Generate `STATE.md` with five entries: **State**, **Through sequence**, **Closure reason**, **Conclusion**, **Unresolved items**. An explicit close records the source or actor for the decision. A gap in the transcript cannot establish closure.

## Acceptance cases

Inputs below are illustrative unless labeled archived. Run each case against one directory. The expected output is the acceptance criterion.

| Case | Input | Expected output |
|---|---|---|
| 1 · Planning and authorization | Human says “Draft the plan only”, then later “Dispatch one specialist”. A tool receipt follows the second message. | Both instructions replay verbatim in order. Only the later request links to the dispatch. A plan by itself produces zero dispatch records. |
| 2 · Correction and clarification | Human writes “develop ranch”. Later confirms “develop branch”. | Original text remains retrievable. The correction points to the original and the confirmation. Before confirmation the intended target stays unresolved. |
| 3 · Historical multi-provider paste | Import the archived Cross-AI Raw Harvest with Claude, ChatGPT and Gemini headings and one capture timestamp. Import the same bytes again. | Recover the paste byte for byte, identify three labeled sections in source order, retain one logical import. Individual request times, model versions and token counts remain unknown unless supplied by the source. |
| 4 · Interrupted attempt and retry | A starts and capture stops. B retries the same operation, succeeds, and reports 100 input / 20 output tokens, including 30 cached input. B’s receipt arrives twice. | A remains incomplete. B has one terminal and one receipt. Known usage is 100 input / 20 output; total for both attempts remains unknown while A's usage is missing. |
| 5 · UTCRS build evidence | Attach the archived test stream containing RUN-1 / TEST-100. Separately provide only a chat message claiming a successful run. | Recover the original test stream, its test identity and reported pass. The chat-only case yields a statement with no verified test outcome. A chat-specific event type fails the UTCRS v1.0.0 envelope. |
| 6 · Concurrent history | Replay the archived Hanaden Reality ledger. Some registrations share a timestamp. | Retain all 41 rows in original order. Each of eight deliverable verifications matches an earlier completion of the same deliverable. These matches alone do not prove human acceptance. |
| 7 · Telemetry export | An observed start/end pair is 543 microseconds apart. A second start has no end. Retry the export after an unavailable collector. | The first interval maps to 543000 ns. The second has no observed duration. Replay preserves both attempts, and re-export leaves local event and usage totals unchanged. |
| 8 · Offline copy and failure | Copy a closed Chronicle with its conclusion. Rebuild state offline. Then remove one referenced text payload in a disposable copy. | Intact copy reproduces the dialogue and identical state. Damaged copy reports the precise missing payload and affected event; replay cannot certify complete capture. |
| 9 · Cancellation | A specialist starts, receives a human stop request, and acknowledges cancellation. | Only the acknowledgement closes the attempt as cancelled. The conversation remains open. |
| 10 · Interrupted stream | A model starts, sends two fragments, and disconnects before a terminal. | Preserve exact whitespace and fragment order; retain the incomplete attempt. |

**Evidence used to design the cases.** The visible planning and dispatch dialogue in this conversation; the archived Cross-AI Raw Harvest; the Hanaden Reality collaboration ledger; and UTCRS v1.0.0 `example-stream-03.jsonl`. All numeric usage and duration examples in cases 4 and 7 are synthetic. The ten cases specify expected behavior; passing JSON Schema validation alone establishes only record shape.


## Fit check against the archived contracts

- **GEE v2.0.0:** Its offline validator accepted five synthetic events, four payload descriptors, and two usage records. Two UTF-8 messages round-tripped exactly. The fixture preserved an unfinished second attempt and unknown usage. Procedure and authorization references in this fixture were synthetic.
- **UTCRS v1.0.0:** All ten archived example records passed envelope validation. Its strict log payload accepted the native log and rejected an added model field. Keep the original typed UTCRS record as evidence inside a Chronicle.
- **Portability:** The archived 7,508-byte cross-AI paste passed a local content copy and byte comparison. Removing its payload made the missing locator detectable. The 41-row ledger reproduced all eight completion-to-verification matches.
- **Qualification boundary:** The schemas suffice for the examples with local content files. A registered chat application, production recorder, full offline state replay, and live telemetry export have yet to pass end-to-end qualification. No schema amendment was needed for the fit check.

## Worked test cases

Each numbered record is one stored JSONL line. Read its definition and payload first. Expand **Full indented record** for the complete JSON object in fixed-width type. Expand **Copy as JSONL** at the end of each case for the same objects, one per physical line. Do not include the headings or Markdown fences in a journal.

Each scenario starts a separate synthetic Chronicle. Event type and operation names come from GEE v2.0.0. Reference digests are calculated from fixture definitions. Authorization, provider, procedure, timing and actor details are examples. Source payloads below are exact decoded text or JSON strings: quotes, escapes and newlines follow JSON string rules. The UTCRS test result is an archived source line. The short paste and three deliverable events are reduced fixtures for the larger archival cases above.

Read **sequence** for append order, **context.causation_ids** for causal links, **phase/outcome** for attempt state, and **outputs** for the local evidence associated with the record. Observation time is distinct from source time. A null duration or unknown token count stays unknown.

### 1. Planning and authorization

**Record 1.1 — Planning request.** The human permits planning only. Replay at this point must show zero dispatches.

Local payload (JSON string literal):

```json
"Draft the plan only."
```

<details>
<summary>Full indented record 1.1</summary>

```json
{
  "schema_version": "2.0.0",
  "event_id": "case1.e1",
  "event_type": {
    "id": "domain.observation",
    "version": "2.0.0",
    "sha256": "e5e6d622aacbf27163d1b795ddbf73f654229e6caf01a0c99e788389e192fc7f"
  },
  "sequence": "1",
  "previous_sha256": null,
  "context": {
    "session_id": "20261230-190433-743172-72c0-9a9e-60c04ddc71ce-ChronicleCase1.ai-hitl.collab-0.0.1",
    "run_id": "fixture-run-1",
    "actor_id": "fixture-human",
    "actor_kind": "human",
    "subject_refs": [],
    "domain": "chronicle",
    "operation_id": "case1.model.request",
    "attempt_id": "case1.model.request.event1",
    "parent_operation_id": null,
    "correlation_id": "case1",
    "causation_ids": [],
    "authorization_ref": "fixture-scope",
    "registry": {
      "id": "fixture.registry",
      "version": "2.0.0",
      "sha256": "55954d0983e066bc86c179a3c0734d223badae61489f920047e122e5d4c097e0"
    },
    "trace": null
  },
  "producer": {
    "id": "fixture-recorder",
    "epoch": "epoch-1",
    "sequence": "1"
  },
  "procedure": {
    "id": "model.request.procedure",
    "version": "2.0.0",
    "sha256": "88070b17f34495c23dab2640866a876765a1631cf0b00f516665b8695b41a390"
  },
  "operation": {
    "id": "model.request",
    "version": "2.0.0",
    "sha256": "e83db50b344893460ac1028018a7ba923ccf9720e6ed78c5691934f3342d3262"
  },
  "phase": "observation",
  "outcome": null,
  "item_id": null,
  "observed_at": "2026-01-01T00:00:00.001000Z",
  "source_time": "2026-01-01T00:00:00.001000Z",
  "clock_domain": "fixture-monotonic",
  "monotonic_ns": "1000000",
  "duration_ns": null,
  "capture": "intercepted",
  "witness_ids": [],
  "inputs": [],
  "outputs": [
    {
      "sha256": "673d399d381ea4404e53d49ab021af6b8a8b6ecd1443d220a272740e3f6818d2",
      "bytes": "20",
      "media_type": "text/plain; charset=utf-8",
      "fidelity": "original",
      "privacy": "private",
      "storage": "cas",
      "locator": "objects/673d399d381ea4404e53d49ab021af6b8a8b6ecd1443d220a272740e3f6818d2",
      "reason": null,
      "schema": null
    }
  ],
  "error": null,
  "transaction_id": null,
  "limitations": [],
  "sha256": "ac0a12ba4bfd206e8c75234d9e845693574a8fdc9f8c8e007fac014484293111"
}
```

</details>

**Record 1.2 — Explicit authorization.** The next human message permits one specialist. It supersedes the earlier limit for that action.

Local payload (JSON string literal):

```json
"Dispatch one specialist."
```

<details>
<summary>Full indented record 1.2</summary>

```json
{
  "schema_version": "2.0.0",
  "event_id": "case1.e2",
  "event_type": {
    "id": "domain.observation",
    "version": "2.0.0",
    "sha256": "e5e6d622aacbf27163d1b795ddbf73f654229e6caf01a0c99e788389e192fc7f"
  },
  "sequence": "2",
  "previous_sha256": "ac0a12ba4bfd206e8c75234d9e845693574a8fdc9f8c8e007fac014484293111",
  "context": {
    "session_id": "20261230-190433-743172-72c0-9a9e-60c04ddc71ce-ChronicleCase1.ai-hitl.collab-0.0.1",
    "run_id": "fixture-run-1",
    "actor_id": "fixture-human",
    "actor_kind": "human",
    "subject_refs": [],
    "domain": "chronicle",
    "operation_id": "case1.human.decide",
    "attempt_id": "case1.human.decide.event2",
    "parent_operation_id": null,
    "correlation_id": "case1",
    "causation_ids": [],
    "authorization_ref": "fixture-scope",
    "registry": {
      "id": "fixture.registry",
      "version": "2.0.0",
      "sha256": "55954d0983e066bc86c179a3c0734d223badae61489f920047e122e5d4c097e0"
    },
    "trace": null
  },
  "producer": {
    "id": "fixture-recorder",
    "epoch": "epoch-1",
    "sequence": "2"
  },
  "procedure": {
    "id": "human.decide.procedure",
    "version": "2.0.0",
    "sha256": "38c354050a97fc81caaa89a4a11df4c24b6b9b4ec0ad55eb4532eec9fd32d057"
  },
  "operation": {
    "id": "human.decide",
    "version": "2.0.0",
    "sha256": "f4c618ca7f8f9e412563c09c940776cc459be7411372093ddcef1afbe0b2338a"
  },
  "phase": "observation",
  "outcome": null,
  "item_id": null,
  "observed_at": "2026-01-01T00:00:00.002000Z",
  "source_time": "2026-01-01T00:00:00.002000Z",
  "clock_domain": "fixture-monotonic",
  "monotonic_ns": "2000000",
  "duration_ns": null,
  "capture": "intercepted",
  "witness_ids": [],
  "inputs": [],
  "outputs": [
    {
      "sha256": "be68ea12c466f085e33a95fec9f58693d6cfca46a03af016ba237c3002b86a65",
      "bytes": "24",
      "media_type": "text/plain; charset=utf-8",
      "fidelity": "original",
      "privacy": "private",
      "storage": "cas",
      "locator": "objects/be68ea12c466f085e33a95fec9f58693d6cfca46a03af016ba237c3002b86a65",
      "reason": null,
      "schema": null
    }
  ],
  "error": null,
  "transaction_id": null,
  "limitations": [],
  "sha256": "ef2778eccfa5faca9ff22ef2883d40446eeace3061787ed46092285ac67a126b"
}
```

</details>

**Record 1.3 — Dispatch starts.** The dispatcher starts one attempt under the second instruction. Its outcome is still open.

Local payload (JSON string literal):

```json
"Dispatch requested: schema review."
```

<details>
<summary>Full indented record 1.3</summary>

```json
{
  "schema_version": "2.0.0",
  "event_id": "case1.e3",
  "event_type": {
    "id": "operation.start",
    "version": "2.0.0",
    "sha256": "ccb13c851e7cd80c50bb66ac1a2aae6d718364b7f6772f49e257520f097a52e8"
  },
  "sequence": "3",
  "previous_sha256": "ef2778eccfa5faca9ff22ef2883d40446eeace3061787ed46092285ac67a126b",
  "context": {
    "session_id": "20261230-190433-743172-72c0-9a9e-60c04ddc71ce-ChronicleCase1.ai-hitl.collab-0.0.1",
    "run_id": "fixture-run-1",
    "actor_id": "fixture-service",
    "actor_kind": "service",
    "subject_refs": [],
    "domain": "chronicle",
    "operation_id": "case1.agent.dispatch",
    "attempt_id": "case1.agent.dispatch.event3",
    "parent_operation_id": null,
    "correlation_id": "case1",
    "causation_ids": [
      "case1.e2"
    ],
    "authorization_ref": "fixture-scope",
    "registry": {
      "id": "fixture.registry",
      "version": "2.0.0",
      "sha256": "55954d0983e066bc86c179a3c0734d223badae61489f920047e122e5d4c097e0"
    },
    "trace": null
  },
  "producer": {
    "id": "fixture-recorder",
    "epoch": "epoch-1",
    "sequence": "3"
  },
  "procedure": {
    "id": "agent.dispatch.procedure",
    "version": "2.0.0",
    "sha256": "1cf24a3eb6b4f2c7acd7141173eed7badf43918f91f7e922debb5d6e67061a8b"
  },
  "operation": {
    "id": "agent.dispatch",
    "version": "2.0.0",
    "sha256": "ba280a4f8ffcda1afe4efdcf9bc288873c9c7cfdfba678990b726dc684e3e7af"
  },
  "phase": "start",
  "outcome": null,
  "item_id": null,
  "observed_at": "2026-01-01T00:00:00.003000Z",
  "source_time": "2026-01-01T00:00:00.003000Z",
  "clock_domain": "fixture-monotonic",
  "monotonic_ns": "3000000",
  "duration_ns": null,
  "capture": "intercepted",
  "witness_ids": [],
  "inputs": [],
  "outputs": [
    {
      "sha256": "ccc627e8dcecf368076cba9af11ef76462ebd6419d23e7629b6a3bfcba38bcbd",
      "bytes": "34",
      "media_type": "text/plain; charset=utf-8",
      "fidelity": "original",
      "privacy": "private",
      "storage": "cas",
      "locator": "objects/ccc627e8dcecf368076cba9af11ef76462ebd6419d23e7629b6a3bfcba38bcbd",
      "reason": null,
      "schema": null
    }
  ],
  "error": null,
  "transaction_id": null,
  "limitations": [],
  "sha256": "cd4b2bcac2a1cd5e6ea39f2668728b6be199517919640a4bc6f22cdb68608449"
}
```

</details>

<details>
<summary>Copy as JSONL — 3 records</summary>

```jsonl
{"capture":"intercepted","clock_domain":"fixture-monotonic","context":{"actor_id":"fixture-human","actor_kind":"human","attempt_id":"case1.model.request.event1","authorization_ref":"fixture-scope","causation_ids":[],"correlation_id":"case1","domain":"chronicle","operation_id":"case1.model.request","parent_operation_id":null,"registry":{"id":"fixture.registry","sha256":"55954d0983e066bc86c179a3c0734d223badae61489f920047e122e5d4c097e0","version":"2.0.0"},"run_id":"fixture-run-1","session_id":"20261230-190433-743172-72c0-9a9e-60c04ddc71ce-ChronicleCase1.ai-hitl.collab-0.0.1","subject_refs":[],"trace":null},"duration_ns":null,"error":null,"event_id":"case1.e1","event_type":{"id":"domain.observation","sha256":"e5e6d622aacbf27163d1b795ddbf73f654229e6caf01a0c99e788389e192fc7f","version":"2.0.0"},"inputs":[],"item_id":null,"limitations":[],"monotonic_ns":"1000000","observed_at":"2026-01-01T00:00:00.001000Z","operation":{"id":"model.request","sha256":"e83db50b344893460ac1028018a7ba923ccf9720e6ed78c5691934f3342d3262","version":"2.0.0"},"outcome":null,"outputs":[{"bytes":"20","fidelity":"original","locator":"objects/673d399d381ea4404e53d49ab021af6b8a8b6ecd1443d220a272740e3f6818d2","media_type":"text/plain; charset=utf-8","privacy":"private","reason":null,"schema":null,"sha256":"673d399d381ea4404e53d49ab021af6b8a8b6ecd1443d220a272740e3f6818d2","storage":"cas"}],"phase":"observation","previous_sha256":null,"procedure":{"id":"model.request.procedure","sha256":"88070b17f34495c23dab2640866a876765a1631cf0b00f516665b8695b41a390","version":"2.0.0"},"producer":{"epoch":"epoch-1","id":"fixture-recorder","sequence":"1"},"schema_version":"2.0.0","sequence":"1","sha256":"ac0a12ba4bfd206e8c75234d9e845693574a8fdc9f8c8e007fac014484293111","source_time":"2026-01-01T00:00:00.001000Z","transaction_id":null,"witness_ids":[]}
{"capture":"intercepted","clock_domain":"fixture-monotonic","context":{"actor_id":"fixture-human","actor_kind":"human","attempt_id":"case1.human.decide.event2","authorization_ref":"fixture-scope","causation_ids":[],"correlation_id":"case1","domain":"chronicle","operation_id":"case1.human.decide","parent_operation_id":null,"registry":{"id":"fixture.registry","sha256":"55954d0983e066bc86c179a3c0734d223badae61489f920047e122e5d4c097e0","version":"2.0.0"},"run_id":"fixture-run-1","session_id":"20261230-190433-743172-72c0-9a9e-60c04ddc71ce-ChronicleCase1.ai-hitl.collab-0.0.1","subject_refs":[],"trace":null},"duration_ns":null,"error":null,"event_id":"case1.e2","event_type":{"id":"domain.observation","sha256":"e5e6d622aacbf27163d1b795ddbf73f654229e6caf01a0c99e788389e192fc7f","version":"2.0.0"},"inputs":[],"item_id":null,"limitations":[],"monotonic_ns":"2000000","observed_at":"2026-01-01T00:00:00.002000Z","operation":{"id":"human.decide","sha256":"f4c618ca7f8f9e412563c09c940776cc459be7411372093ddcef1afbe0b2338a","version":"2.0.0"},"outcome":null,"outputs":[{"bytes":"24","fidelity":"original","locator":"objects/be68ea12c466f085e33a95fec9f58693d6cfca46a03af016ba237c3002b86a65","media_type":"text/plain; charset=utf-8","privacy":"private","reason":null,"schema":null,"sha256":"be68ea12c466f085e33a95fec9f58693d6cfca46a03af016ba237c3002b86a65","storage":"cas"}],"phase":"observation","previous_sha256":"ac0a12ba4bfd206e8c75234d9e845693574a8fdc9f8c8e007fac014484293111","procedure":{"id":"human.decide.procedure","sha256":"38c354050a97fc81caaa89a4a11df4c24b6b9b4ec0ad55eb4532eec9fd32d057","version":"2.0.0"},"producer":{"epoch":"epoch-1","id":"fixture-recorder","sequence":"2"},"schema_version":"2.0.0","sequence":"2","sha256":"ef2778eccfa5faca9ff22ef2883d40446eeace3061787ed46092285ac67a126b","source_time":"2026-01-01T00:00:00.002000Z","transaction_id":null,"witness_ids":[]}
{"capture":"intercepted","clock_domain":"fixture-monotonic","context":{"actor_id":"fixture-service","actor_kind":"service","attempt_id":"case1.agent.dispatch.event3","authorization_ref":"fixture-scope","causation_ids":["case1.e2"],"correlation_id":"case1","domain":"chronicle","operation_id":"case1.agent.dispatch","parent_operation_id":null,"registry":{"id":"fixture.registry","sha256":"55954d0983e066bc86c179a3c0734d223badae61489f920047e122e5d4c097e0","version":"2.0.0"},"run_id":"fixture-run-1","session_id":"20261230-190433-743172-72c0-9a9e-60c04ddc71ce-ChronicleCase1.ai-hitl.collab-0.0.1","subject_refs":[],"trace":null},"duration_ns":null,"error":null,"event_id":"case1.e3","event_type":{"id":"operation.start","sha256":"ccb13c851e7cd80c50bb66ac1a2aae6d718364b7f6772f49e257520f097a52e8","version":"2.0.0"},"inputs":[],"item_id":null,"limitations":[],"monotonic_ns":"3000000","observed_at":"2026-01-01T00:00:00.003000Z","operation":{"id":"agent.dispatch","sha256":"ba280a4f8ffcda1afe4efdcf9bc288873c9c7cfdfba678990b726dc684e3e7af","version":"2.0.0"},"outcome":null,"outputs":[{"bytes":"34","fidelity":"original","locator":"objects/ccc627e8dcecf368076cba9af11ef76462ebd6419d23e7629b6a3bfcba38bcbd","media_type":"text/plain; charset=utf-8","privacy":"private","reason":null,"schema":null,"sha256":"ccc627e8dcecf368076cba9af11ef76462ebd6419d23e7629b6a3bfcba38bcbd","storage":"cas"}],"phase":"start","previous_sha256":"ef2778eccfa5faca9ff22ef2883d40446eeace3061787ed46092285ac67a126b","procedure":{"id":"agent.dispatch.procedure","sha256":"1cf24a3eb6b4f2c7acd7141173eed7badf43918f91f7e922debb5d6e67061a8b","version":"2.0.0"},"producer":{"epoch":"epoch-1","id":"fixture-recorder","sequence":"3"},"schema_version":"2.0.0","sequence":"3","sha256":"cd4b2bcac2a1cd5e6ea39f2668728b6be199517919640a4bc6f22cdb68608449","source_time":"2026-01-01T00:00:00.003000Z","transaction_id":null,"witness_ids":[]}
```

</details>

### 2. Correction and clarification

**Record 2.1 — Ambiguous original.** Preserve the original wording. The intended Git target is unresolved.

Local payload (JSON string literal):

```json
"Use the develop ranch."
```

<details>
<summary>Full indented record 2.1</summary>

```json
{
  "schema_version": "2.0.0",
  "event_id": "case2.e1",
  "event_type": {
    "id": "domain.observation",
    "version": "2.0.0",
    "sha256": "e5e6d622aacbf27163d1b795ddbf73f654229e6caf01a0c99e788389e192fc7f"
  },
  "sequence": "1",
  "previous_sha256": null,
  "context": {
    "session_id": "20261230-190433-754867-7ddf-891f-dcb9695e2d88-ChronicleCase2.ai-hitl.collab-0.0.1",
    "run_id": "fixture-run-2",
    "actor_id": "fixture-human",
    "actor_kind": "human",
    "subject_refs": [],
    "domain": "chronicle",
    "operation_id": "case2.model.request",
    "attempt_id": "case2.model.request.event1",
    "parent_operation_id": null,
    "correlation_id": "case2",
    "causation_ids": [],
    "authorization_ref": "fixture-scope",
    "registry": {
      "id": "fixture.registry",
      "version": "2.0.0",
      "sha256": "55954d0983e066bc86c179a3c0734d223badae61489f920047e122e5d4c097e0"
    },
    "trace": null
  },
  "producer": {
    "id": "fixture-recorder",
    "epoch": "epoch-1",
    "sequence": "1"
  },
  "procedure": {
    "id": "model.request.procedure",
    "version": "2.0.0",
    "sha256": "88070b17f34495c23dab2640866a876765a1631cf0b00f516665b8695b41a390"
  },
  "operation": {
    "id": "model.request",
    "version": "2.0.0",
    "sha256": "e83db50b344893460ac1028018a7ba923ccf9720e6ed78c5691934f3342d3262"
  },
  "phase": "observation",
  "outcome": null,
  "item_id": null,
  "observed_at": "2026-01-02T00:00:00.001000Z",
  "source_time": "2026-01-02T00:00:00.001000Z",
  "clock_domain": "fixture-monotonic",
  "monotonic_ns": "1000000",
  "duration_ns": null,
  "capture": "intercepted",
  "witness_ids": [],
  "inputs": [],
  "outputs": [
    {
      "sha256": "b332c060593eee1e2f459210bf1dcfe5d26a11a2cf56e69805751deec880b2de",
      "bytes": "22",
      "media_type": "text/plain; charset=utf-8",
      "fidelity": "original",
      "privacy": "private",
      "storage": "cas",
      "locator": "objects/b332c060593eee1e2f459210bf1dcfe5d26a11a2cf56e69805751deec880b2de",
      "reason": null,
      "schema": null
    }
  ],
  "error": null,
  "transaction_id": null,
  "limitations": [],
  "sha256": "6c7b3637292af498b4192dfc07f61d02f294393c7fd5bbdf3dce8b8315755505"
}
```

</details>

**Record 2.2 — Clarification request.** The agent asks which target the human intended. No checkout follows from this question.

Local payload (JSON string literal):

```json
"Did you mean the develop branch?"
```

<details>
<summary>Full indented record 2.2</summary>

```json
{
  "schema_version": "2.0.0",
  "event_id": "case2.e2",
  "event_type": {
    "id": "domain.observation",
    "version": "2.0.0",
    "sha256": "e5e6d622aacbf27163d1b795ddbf73f654229e6caf01a0c99e788389e192fc7f"
  },
  "sequence": "2",
  "previous_sha256": "6c7b3637292af498b4192dfc07f61d02f294393c7fd5bbdf3dce8b8315755505",
  "context": {
    "session_id": "20261230-190433-754867-7ddf-891f-dcb9695e2d88-ChronicleCase2.ai-hitl.collab-0.0.1",
    "run_id": "fixture-run-2",
    "actor_id": "fixture-agent",
    "actor_kind": "agent",
    "subject_refs": [],
    "domain": "chronicle",
    "operation_id": "case2.model.request",
    "attempt_id": "case2.model.request.event2",
    "parent_operation_id": null,
    "correlation_id": "case2",
    "causation_ids": [
      "case2.e1"
    ],
    "authorization_ref": "fixture-scope",
    "registry": {
      "id": "fixture.registry",
      "version": "2.0.0",
      "sha256": "55954d0983e066bc86c179a3c0734d223badae61489f920047e122e5d4c097e0"
    },
    "trace": null
  },
  "producer": {
    "id": "fixture-recorder",
    "epoch": "epoch-1",
    "sequence": "2"
  },
  "procedure": {
    "id": "model.request.procedure",
    "version": "2.0.0",
    "sha256": "88070b17f34495c23dab2640866a876765a1631cf0b00f516665b8695b41a390"
  },
  "operation": {
    "id": "model.request",
    "version": "2.0.0",
    "sha256": "e83db50b344893460ac1028018a7ba923ccf9720e6ed78c5691934f3342d3262"
  },
  "phase": "observation",
  "outcome": null,
  "item_id": null,
  "observed_at": "2026-01-02T00:00:00.002000Z",
  "source_time": "2026-01-02T00:00:00.002000Z",
  "clock_domain": "fixture-monotonic",
  "monotonic_ns": "2000000",
  "duration_ns": null,
  "capture": "intercepted",
  "witness_ids": [],
  "inputs": [],
  "outputs": [
    {
      "sha256": "94b3fa6b0486a8713482b5455fdea932495107e30e9accbc973f82a9aa7a6db9",
      "bytes": "32",
      "media_type": "text/plain; charset=utf-8",
      "fidelity": "original",
      "privacy": "private",
      "storage": "cas",
      "locator": "objects/94b3fa6b0486a8713482b5455fdea932495107e30e9accbc973f82a9aa7a6db9",
      "reason": null,
      "schema": null
    }
  ],
  "error": null,
  "transaction_id": null,
  "limitations": [],
  "sha256": "deba35cca65ed8c8a8db453bd31dc1c4b094417a1e123deb4768ad48c69b20ab"
}
```

</details>

**Record 2.3 — Confirmed correction.** The human resolves the target. The original and the question remain addressable.

Local payload (JSON string literal):

```json
"Yes, the develop branch."
```

<details>
<summary>Full indented record 2.3</summary>

```json
{
  "schema_version": "2.0.0",
  "event_id": "case2.e3",
  "event_type": {
    "id": "domain.observation",
    "version": "2.0.0",
    "sha256": "e5e6d622aacbf27163d1b795ddbf73f654229e6caf01a0c99e788389e192fc7f"
  },
  "sequence": "3",
  "previous_sha256": "deba35cca65ed8c8a8db453bd31dc1c4b094417a1e123deb4768ad48c69b20ab",
  "context": {
    "session_id": "20261230-190433-754867-7ddf-891f-dcb9695e2d88-ChronicleCase2.ai-hitl.collab-0.0.1",
    "run_id": "fixture-run-2",
    "actor_id": "fixture-human",
    "actor_kind": "human",
    "subject_refs": [],
    "domain": "chronicle",
    "operation_id": "case2.human.decide",
    "attempt_id": "case2.human.decide.event3",
    "parent_operation_id": null,
    "correlation_id": "case2",
    "causation_ids": [
      "case2.e1",
      "case2.e2"
    ],
    "authorization_ref": "fixture-scope",
    "registry": {
      "id": "fixture.registry",
      "version": "2.0.0",
      "sha256": "55954d0983e066bc86c179a3c0734d223badae61489f920047e122e5d4c097e0"
    },
    "trace": null
  },
  "producer": {
    "id": "fixture-recorder",
    "epoch": "epoch-1",
    "sequence": "3"
  },
  "procedure": {
    "id": "human.decide.procedure",
    "version": "2.0.0",
    "sha256": "38c354050a97fc81caaa89a4a11df4c24b6b9b4ec0ad55eb4532eec9fd32d057"
  },
  "operation": {
    "id": "human.decide",
    "version": "2.0.0",
    "sha256": "f4c618ca7f8f9e412563c09c940776cc459be7411372093ddcef1afbe0b2338a"
  },
  "phase": "observation",
  "outcome": null,
  "item_id": null,
  "observed_at": "2026-01-02T00:00:00.003000Z",
  "source_time": "2026-01-02T00:00:00.003000Z",
  "clock_domain": "fixture-monotonic",
  "monotonic_ns": "3000000",
  "duration_ns": null,
  "capture": "intercepted",
  "witness_ids": [],
  "inputs": [],
  "outputs": [
    {
      "sha256": "6503d750b228c2c932aec0575777097a451e52271df363c16d7252685e0f268e",
      "bytes": "24",
      "media_type": "text/plain; charset=utf-8",
      "fidelity": "original",
      "privacy": "private",
      "storage": "cas",
      "locator": "objects/6503d750b228c2c932aec0575777097a451e52271df363c16d7252685e0f268e",
      "reason": null,
      "schema": null
    }
  ],
  "error": null,
  "transaction_id": null,
  "limitations": [],
  "sha256": "030f8a92a7259cd7fa57668134183e413006b2445ad7afbff9df5a12aa7574b6"
}
```

</details>

<details>
<summary>Copy as JSONL — 3 records</summary>

```jsonl
{"capture":"intercepted","clock_domain":"fixture-monotonic","context":{"actor_id":"fixture-human","actor_kind":"human","attempt_id":"case2.model.request.event1","authorization_ref":"fixture-scope","causation_ids":[],"correlation_id":"case2","domain":"chronicle","operation_id":"case2.model.request","parent_operation_id":null,"registry":{"id":"fixture.registry","sha256":"55954d0983e066bc86c179a3c0734d223badae61489f920047e122e5d4c097e0","version":"2.0.0"},"run_id":"fixture-run-2","session_id":"20261230-190433-754867-7ddf-891f-dcb9695e2d88-ChronicleCase2.ai-hitl.collab-0.0.1","subject_refs":[],"trace":null},"duration_ns":null,"error":null,"event_id":"case2.e1","event_type":{"id":"domain.observation","sha256":"e5e6d622aacbf27163d1b795ddbf73f654229e6caf01a0c99e788389e192fc7f","version":"2.0.0"},"inputs":[],"item_id":null,"limitations":[],"monotonic_ns":"1000000","observed_at":"2026-01-02T00:00:00.001000Z","operation":{"id":"model.request","sha256":"e83db50b344893460ac1028018a7ba923ccf9720e6ed78c5691934f3342d3262","version":"2.0.0"},"outcome":null,"outputs":[{"bytes":"22","fidelity":"original","locator":"objects/b332c060593eee1e2f459210bf1dcfe5d26a11a2cf56e69805751deec880b2de","media_type":"text/plain; charset=utf-8","privacy":"private","reason":null,"schema":null,"sha256":"b332c060593eee1e2f459210bf1dcfe5d26a11a2cf56e69805751deec880b2de","storage":"cas"}],"phase":"observation","previous_sha256":null,"procedure":{"id":"model.request.procedure","sha256":"88070b17f34495c23dab2640866a876765a1631cf0b00f516665b8695b41a390","version":"2.0.0"},"producer":{"epoch":"epoch-1","id":"fixture-recorder","sequence":"1"},"schema_version":"2.0.0","sequence":"1","sha256":"6c7b3637292af498b4192dfc07f61d02f294393c7fd5bbdf3dce8b8315755505","source_time":"2026-01-02T00:00:00.001000Z","transaction_id":null,"witness_ids":[]}
{"capture":"intercepted","clock_domain":"fixture-monotonic","context":{"actor_id":"fixture-agent","actor_kind":"agent","attempt_id":"case2.model.request.event2","authorization_ref":"fixture-scope","causation_ids":["case2.e1"],"correlation_id":"case2","domain":"chronicle","operation_id":"case2.model.request","parent_operation_id":null,"registry":{"id":"fixture.registry","sha256":"55954d0983e066bc86c179a3c0734d223badae61489f920047e122e5d4c097e0","version":"2.0.0"},"run_id":"fixture-run-2","session_id":"20261230-190433-754867-7ddf-891f-dcb9695e2d88-ChronicleCase2.ai-hitl.collab-0.0.1","subject_refs":[],"trace":null},"duration_ns":null,"error":null,"event_id":"case2.e2","event_type":{"id":"domain.observation","sha256":"e5e6d622aacbf27163d1b795ddbf73f654229e6caf01a0c99e788389e192fc7f","version":"2.0.0"},"inputs":[],"item_id":null,"limitations":[],"monotonic_ns":"2000000","observed_at":"2026-01-02T00:00:00.002000Z","operation":{"id":"model.request","sha256":"e83db50b344893460ac1028018a7ba923ccf9720e6ed78c5691934f3342d3262","version":"2.0.0"},"outcome":null,"outputs":[{"bytes":"32","fidelity":"original","locator":"objects/94b3fa6b0486a8713482b5455fdea932495107e30e9accbc973f82a9aa7a6db9","media_type":"text/plain; charset=utf-8","privacy":"private","reason":null,"schema":null,"sha256":"94b3fa6b0486a8713482b5455fdea932495107e30e9accbc973f82a9aa7a6db9","storage":"cas"}],"phase":"observation","previous_sha256":"6c7b3637292af498b4192dfc07f61d02f294393c7fd5bbdf3dce8b8315755505","procedure":{"id":"model.request.procedure","sha256":"88070b17f34495c23dab2640866a876765a1631cf0b00f516665b8695b41a390","version":"2.0.0"},"producer":{"epoch":"epoch-1","id":"fixture-recorder","sequence":"2"},"schema_version":"2.0.0","sequence":"2","sha256":"deba35cca65ed8c8a8db453bd31dc1c4b094417a1e123deb4768ad48c69b20ab","source_time":"2026-01-02T00:00:00.002000Z","transaction_id":null,"witness_ids":[]}
{"capture":"intercepted","clock_domain":"fixture-monotonic","context":{"actor_id":"fixture-human","actor_kind":"human","attempt_id":"case2.human.decide.event3","authorization_ref":"fixture-scope","causation_ids":["case2.e1","case2.e2"],"correlation_id":"case2","domain":"chronicle","operation_id":"case2.human.decide","parent_operation_id":null,"registry":{"id":"fixture.registry","sha256":"55954d0983e066bc86c179a3c0734d223badae61489f920047e122e5d4c097e0","version":"2.0.0"},"run_id":"fixture-run-2","session_id":"20261230-190433-754867-7ddf-891f-dcb9695e2d88-ChronicleCase2.ai-hitl.collab-0.0.1","subject_refs":[],"trace":null},"duration_ns":null,"error":null,"event_id":"case2.e3","event_type":{"id":"domain.observation","sha256":"e5e6d622aacbf27163d1b795ddbf73f654229e6caf01a0c99e788389e192fc7f","version":"2.0.0"},"inputs":[],"item_id":null,"limitations":[],"monotonic_ns":"3000000","observed_at":"2026-01-02T00:00:00.003000Z","operation":{"id":"human.decide","sha256":"f4c618ca7f8f9e412563c09c940776cc459be7411372093ddcef1afbe0b2338a","version":"2.0.0"},"outcome":null,"outputs":[{"bytes":"24","fidelity":"original","locator":"objects/6503d750b228c2c932aec0575777097a451e52271df363c16d7252685e0f268e","media_type":"text/plain; charset=utf-8","privacy":"private","reason":null,"schema":null,"sha256":"6503d750b228c2c932aec0575777097a451e52271df363c16d7252685e0f268e","storage":"cas"}],"phase":"observation","previous_sha256":"deba35cca65ed8c8a8db453bd31dc1c4b094417a1e123deb4768ad48c69b20ab","procedure":{"id":"human.decide.procedure","sha256":"38c354050a97fc81caaa89a4a11df4c24b6b9b4ec0ad55eb4532eec9fd32d057","version":"2.0.0"},"producer":{"epoch":"epoch-1","id":"fixture-recorder","sequence":"3"},"schema_version":"2.0.0","sequence":"3","sha256":"030f8a92a7259cd7fa57668134183e413006b2445ad7afbff9df5a12aa7574b6","source_time":"2026-01-02T00:00:00.003000Z","transaction_id":null,"witness_ids":[]}
```

</details>

### 3. Historical multi-provider paste

**Record 3.1 — Source import.** A single paste contains all three sections. Only their source order is known.

Local payload (JSON string literal):

```json
"Claude: Plan.\nChatGPT: Review.\nGemini: Test."
```

<details>
<summary>Full indented record 3.1</summary>

```json
{
  "schema_version": "2.0.0",
  "event_id": "case3.e1",
  "event_type": {
    "id": "legacy.import",
    "version": "2.0.0",
    "sha256": "2bcaebfbf0f552a36a78b096e00bdc995f6c64176dbd98cf255d0392478c67ce"
  },
  "sequence": "1",
  "previous_sha256": null,
  "context": {
    "session_id": "20261230-190433-764049-70c8-95c0-67987a1c8035-ChronicleCase3.ai-hitl.collab-0.0.1",
    "run_id": "fixture-run-3",
    "actor_id": "fixture-tool",
    "actor_kind": "tool",
    "subject_refs": [],
    "domain": "chronicle",
    "operation_id": "case3.source.acquire",
    "attempt_id": "case3.source.acquire.event1",
    "parent_operation_id": null,
    "correlation_id": "case3",
    "causation_ids": [],
    "authorization_ref": "fixture-scope",
    "registry": {
      "id": "fixture.registry",
      "version": "2.0.0",
      "sha256": "55954d0983e066bc86c179a3c0734d223badae61489f920047e122e5d4c097e0"
    },
    "trace": null
  },
  "producer": {
    "id": "fixture-recorder",
    "epoch": "epoch-1",
    "sequence": "1"
  },
  "procedure": {
    "id": "source.acquire.procedure",
    "version": "2.0.0",
    "sha256": "86c82eef259797194c62de4814495a775461e370e8d66d90b51b3a831e9b71ae"
  },
  "operation": {
    "id": "source.acquire",
    "version": "2.0.0",
    "sha256": "92d8546c9a2fd4425fdc2e8392268eb18888b2ce8ea7eb4abdee22a7011d92a3"
  },
  "phase": "import",
  "outcome": null,
  "item_id": null,
  "observed_at": "2026-01-03T00:00:00.001000Z",
  "source_time": null,
  "clock_domain": "fixture-monotonic",
  "monotonic_ns": "1000000",
  "duration_ns": null,
  "capture": "imported",
  "witness_ids": [],
  "inputs": [],
  "outputs": [
    {
      "sha256": "00c3ec1d7ae5cb4f8bd5dbb3f93f1c25a18a95651b818ce061ef8a2785cb717c",
      "bytes": "44",
      "media_type": "text/plain; charset=utf-8",
      "fidelity": "original",
      "privacy": "private",
      "storage": "cas",
      "locator": "objects/00c3ec1d7ae5cb4f8bd5dbb3f93f1c25a18a95651b818ce061ef8a2785cb717c",
      "reason": null,
      "schema": null
    }
  ],
  "error": null,
  "transaction_id": null,
  "limitations": [
    "Imported source. Per-message timestamps unavailable."
  ],
  "sha256": "56de346e79a64cfd7c059e0148ac21dfa408a8868a42eaec547f00de8792b561"
}
```

</details>

**Record 3.2 — Section inventory.** The parser reports three attributed sections. This supplies no per-response time or usage.

Local payload (JSON string literal):

```json
"Claude, ChatGPT, Gemini."
```

<details>
<summary>Full indented record 3.2</summary>

```json
{
  "schema_version": "2.0.0",
  "event_id": "case3.e2",
  "event_type": {
    "id": "domain.observation",
    "version": "2.0.0",
    "sha256": "e5e6d622aacbf27163d1b795ddbf73f654229e6caf01a0c99e788389e192fc7f"
  },
  "sequence": "2",
  "previous_sha256": "56de346e79a64cfd7c059e0148ac21dfa408a8868a42eaec547f00de8792b561",
  "context": {
    "session_id": "20261230-190433-764049-70c8-95c0-67987a1c8035-ChronicleCase3.ai-hitl.collab-0.0.1",
    "run_id": "fixture-run-3",
    "actor_id": "fixture-tool",
    "actor_kind": "tool",
    "subject_refs": [],
    "domain": "chronicle",
    "operation_id": "case3.source.parse",
    "attempt_id": "case3.source.parse.event2",
    "parent_operation_id": null,
    "correlation_id": "case3",
    "causation_ids": [
      "case3.e1"
    ],
    "authorization_ref": "fixture-scope",
    "registry": {
      "id": "fixture.registry",
      "version": "2.0.0",
      "sha256": "55954d0983e066bc86c179a3c0734d223badae61489f920047e122e5d4c097e0"
    },
    "trace": null
  },
  "producer": {
    "id": "fixture-recorder",
    "epoch": "epoch-1",
    "sequence": "2"
  },
  "procedure": {
    "id": "source.parse.procedure",
    "version": "2.0.0",
    "sha256": "21b7243e522d302580ba4990168854192e33a6d6fa03a4cbfab50a8a7aed364d"
  },
  "operation": {
    "id": "source.parse",
    "version": "2.0.0",
    "sha256": "d23b02945040ebf3056ae377d3929443687e166ae4755d3cb80abc468e4cce39"
  },
  "phase": "observation",
  "outcome": null,
  "item_id": null,
  "observed_at": "2026-01-03T00:00:00.002000Z",
  "source_time": "2026-01-03T00:00:00.002000Z",
  "clock_domain": "fixture-monotonic",
  "monotonic_ns": "2000000",
  "duration_ns": null,
  "capture": "intercepted",
  "witness_ids": [],
  "inputs": [],
  "outputs": [
    {
      "sha256": "648074c1e6456f2b45c4d7f88be50e4d89fb281486f08230a57bb2441acdc1df",
      "bytes": "24",
      "media_type": "text/plain; charset=utf-8",
      "fidelity": "original",
      "privacy": "private",
      "storage": "cas",
      "locator": "objects/648074c1e6456f2b45c4d7f88be50e4d89fb281486f08230a57bb2441acdc1df",
      "reason": null,
      "schema": null
    }
  ],
  "error": null,
  "transaction_id": null,
  "limitations": [],
  "sha256": "275556407a66c5bb93d6b821e8a630a4684cd99921040031d7dddfcaece616fa"
}
```

</details>

**Record 3.3 — Repeat delivery.** The same source occurrence arrives again. The second delivery remains visible while the logical import count stays one.

Local payload (JSON string literal):

```json
"Claude: Plan.\nChatGPT: Review.\nGemini: Test."
```

<details>
<summary>Full indented record 3.3</summary>

```json
{
  "schema_version": "2.0.0",
  "event_id": "case3.e3",
  "event_type": {
    "id": "legacy.import",
    "version": "2.0.0",
    "sha256": "2bcaebfbf0f552a36a78b096e00bdc995f6c64176dbd98cf255d0392478c67ce"
  },
  "sequence": "3",
  "previous_sha256": "275556407a66c5bb93d6b821e8a630a4684cd99921040031d7dddfcaece616fa",
  "context": {
    "session_id": "20261230-190433-764049-70c8-95c0-67987a1c8035-ChronicleCase3.ai-hitl.collab-0.0.1",
    "run_id": "fixture-run-3",
    "actor_id": "fixture-tool",
    "actor_kind": "tool",
    "subject_refs": [],
    "domain": "chronicle",
    "operation_id": "case3.source.acquire",
    "attempt_id": "case3.source.acquire.event3",
    "parent_operation_id": null,
    "correlation_id": "case3",
    "causation_ids": [
      "case3.e1"
    ],
    "authorization_ref": "fixture-scope",
    "registry": {
      "id": "fixture.registry",
      "version": "2.0.0",
      "sha256": "55954d0983e066bc86c179a3c0734d223badae61489f920047e122e5d4c097e0"
    },
    "trace": null
  },
  "producer": {
    "id": "fixture-recorder",
    "epoch": "epoch-1",
    "sequence": "3"
  },
  "procedure": {
    "id": "source.acquire.procedure",
    "version": "2.0.0",
    "sha256": "86c82eef259797194c62de4814495a775461e370e8d66d90b51b3a831e9b71ae"
  },
  "operation": {
    "id": "source.acquire",
    "version": "2.0.0",
    "sha256": "92d8546c9a2fd4425fdc2e8392268eb18888b2ce8ea7eb4abdee22a7011d92a3"
  },
  "phase": "import",
  "outcome": null,
  "item_id": null,
  "observed_at": "2026-01-03T00:00:00.003000Z",
  "source_time": null,
  "clock_domain": "fixture-monotonic",
  "monotonic_ns": "3000000",
  "duration_ns": null,
  "capture": "imported",
  "witness_ids": [],
  "inputs": [],
  "outputs": [
    {
      "sha256": "00c3ec1d7ae5cb4f8bd5dbb3f93f1c25a18a95651b818ce061ef8a2785cb717c",
      "bytes": "44",
      "media_type": "text/plain; charset=utf-8",
      "fidelity": "original",
      "privacy": "private",
      "storage": "cas",
      "locator": "objects/00c3ec1d7ae5cb4f8bd5dbb3f93f1c25a18a95651b818ce061ef8a2785cb717c",
      "reason": null,
      "schema": null
    }
  ],
  "error": null,
  "transaction_id": null,
  "limitations": [
    "Imported source. Per-message timestamps unavailable."
  ],
  "sha256": "c8c5be7c18b7a0d6147d9e6a35ef490c0d81bb340ce40bb9a8940a31bbb88518"
}
```

</details>

<details>
<summary>Copy as JSONL — 3 records</summary>

```jsonl
{"capture":"imported","clock_domain":"fixture-monotonic","context":{"actor_id":"fixture-tool","actor_kind":"tool","attempt_id":"case3.source.acquire.event1","authorization_ref":"fixture-scope","causation_ids":[],"correlation_id":"case3","domain":"chronicle","operation_id":"case3.source.acquire","parent_operation_id":null,"registry":{"id":"fixture.registry","sha256":"55954d0983e066bc86c179a3c0734d223badae61489f920047e122e5d4c097e0","version":"2.0.0"},"run_id":"fixture-run-3","session_id":"20261230-190433-764049-70c8-95c0-67987a1c8035-ChronicleCase3.ai-hitl.collab-0.0.1","subject_refs":[],"trace":null},"duration_ns":null,"error":null,"event_id":"case3.e1","event_type":{"id":"legacy.import","sha256":"2bcaebfbf0f552a36a78b096e00bdc995f6c64176dbd98cf255d0392478c67ce","version":"2.0.0"},"inputs":[],"item_id":null,"limitations":["Imported source. Per-message timestamps unavailable."],"monotonic_ns":"1000000","observed_at":"2026-01-03T00:00:00.001000Z","operation":{"id":"source.acquire","sha256":"92d8546c9a2fd4425fdc2e8392268eb18888b2ce8ea7eb4abdee22a7011d92a3","version":"2.0.0"},"outcome":null,"outputs":[{"bytes":"44","fidelity":"original","locator":"objects/00c3ec1d7ae5cb4f8bd5dbb3f93f1c25a18a95651b818ce061ef8a2785cb717c","media_type":"text/plain; charset=utf-8","privacy":"private","reason":null,"schema":null,"sha256":"00c3ec1d7ae5cb4f8bd5dbb3f93f1c25a18a95651b818ce061ef8a2785cb717c","storage":"cas"}],"phase":"import","previous_sha256":null,"procedure":{"id":"source.acquire.procedure","sha256":"86c82eef259797194c62de4814495a775461e370e8d66d90b51b3a831e9b71ae","version":"2.0.0"},"producer":{"epoch":"epoch-1","id":"fixture-recorder","sequence":"1"},"schema_version":"2.0.0","sequence":"1","sha256":"56de346e79a64cfd7c059e0148ac21dfa408a8868a42eaec547f00de8792b561","source_time":null,"transaction_id":null,"witness_ids":[]}
{"capture":"intercepted","clock_domain":"fixture-monotonic","context":{"actor_id":"fixture-tool","actor_kind":"tool","attempt_id":"case3.source.parse.event2","authorization_ref":"fixture-scope","causation_ids":["case3.e1"],"correlation_id":"case3","domain":"chronicle","operation_id":"case3.source.parse","parent_operation_id":null,"registry":{"id":"fixture.registry","sha256":"55954d0983e066bc86c179a3c0734d223badae61489f920047e122e5d4c097e0","version":"2.0.0"},"run_id":"fixture-run-3","session_id":"20261230-190433-764049-70c8-95c0-67987a1c8035-ChronicleCase3.ai-hitl.collab-0.0.1","subject_refs":[],"trace":null},"duration_ns":null,"error":null,"event_id":"case3.e2","event_type":{"id":"domain.observation","sha256":"e5e6d622aacbf27163d1b795ddbf73f654229e6caf01a0c99e788389e192fc7f","version":"2.0.0"},"inputs":[],"item_id":null,"limitations":[],"monotonic_ns":"2000000","observed_at":"2026-01-03T00:00:00.002000Z","operation":{"id":"source.parse","sha256":"d23b02945040ebf3056ae377d3929443687e166ae4755d3cb80abc468e4cce39","version":"2.0.0"},"outcome":null,"outputs":[{"bytes":"24","fidelity":"original","locator":"objects/648074c1e6456f2b45c4d7f88be50e4d89fb281486f08230a57bb2441acdc1df","media_type":"text/plain; charset=utf-8","privacy":"private","reason":null,"schema":null,"sha256":"648074c1e6456f2b45c4d7f88be50e4d89fb281486f08230a57bb2441acdc1df","storage":"cas"}],"phase":"observation","previous_sha256":"56de346e79a64cfd7c059e0148ac21dfa408a8868a42eaec547f00de8792b561","procedure":{"id":"source.parse.procedure","sha256":"21b7243e522d302580ba4990168854192e33a6d6fa03a4cbfab50a8a7aed364d","version":"2.0.0"},"producer":{"epoch":"epoch-1","id":"fixture-recorder","sequence":"2"},"schema_version":"2.0.0","sequence":"2","sha256":"275556407a66c5bb93d6b821e8a630a4684cd99921040031d7dddfcaece616fa","source_time":"2026-01-03T00:00:00.002000Z","transaction_id":null,"witness_ids":[]}
{"capture":"imported","clock_domain":"fixture-monotonic","context":{"actor_id":"fixture-tool","actor_kind":"tool","attempt_id":"case3.source.acquire.event3","authorization_ref":"fixture-scope","causation_ids":["case3.e1"],"correlation_id":"case3","domain":"chronicle","operation_id":"case3.source.acquire","parent_operation_id":null,"registry":{"id":"fixture.registry","sha256":"55954d0983e066bc86c179a3c0734d223badae61489f920047e122e5d4c097e0","version":"2.0.0"},"run_id":"fixture-run-3","session_id":"20261230-190433-764049-70c8-95c0-67987a1c8035-ChronicleCase3.ai-hitl.collab-0.0.1","subject_refs":[],"trace":null},"duration_ns":null,"error":null,"event_id":"case3.e3","event_type":{"id":"legacy.import","sha256":"2bcaebfbf0f552a36a78b096e00bdc995f6c64176dbd98cf255d0392478c67ce","version":"2.0.0"},"inputs":[],"item_id":null,"limitations":["Imported source. Per-message timestamps unavailable."],"monotonic_ns":"3000000","observed_at":"2026-01-03T00:00:00.003000Z","operation":{"id":"source.acquire","sha256":"92d8546c9a2fd4425fdc2e8392268eb18888b2ce8ea7eb4abdee22a7011d92a3","version":"2.0.0"},"outcome":null,"outputs":[{"bytes":"44","fidelity":"original","locator":"objects/00c3ec1d7ae5cb4f8bd5dbb3f93f1c25a18a95651b818ce061ef8a2785cb717c","media_type":"text/plain; charset=utf-8","privacy":"private","reason":null,"schema":null,"sha256":"00c3ec1d7ae5cb4f8bd5dbb3f93f1c25a18a95651b818ce061ef8a2785cb717c","storage":"cas"}],"phase":"import","previous_sha256":"275556407a66c5bb93d6b821e8a630a4684cd99921040031d7dddfcaece616fa","procedure":{"id":"source.acquire.procedure","sha256":"86c82eef259797194c62de4814495a775461e370e8d66d90b51b3a831e9b71ae","version":"2.0.0"},"producer":{"epoch":"epoch-1","id":"fixture-recorder","sequence":"3"},"schema_version":"2.0.0","sequence":"3","sha256":"c8c5be7c18b7a0d6147d9e6a35ef490c0d81bb340ce40bb9a8940a31bbb88518","source_time":null,"transaction_id":null,"witness_ids":[]}
```

</details>

### 4. Interrupted attempt and retry

**Record 4.1 — Attempt A starts.** The first attempt begins. No terminal or usage receipt for A appears in this input.

Local payload (JSON string literal):

```json
"Summarize the plan."
```

<details>
<summary>Full indented record 4.1</summary>

```json
{
  "schema_version": "2.0.0",
  "event_id": "case4.e1",
  "event_type": {
    "id": "operation.start",
    "version": "2.0.0",
    "sha256": "ccb13c851e7cd80c50bb66ac1a2aae6d718364b7f6772f49e257520f097a52e8"
  },
  "sequence": "1",
  "previous_sha256": null,
  "context": {
    "session_id": "20261230-190433-771981-7fb2-856b-5d146ab55cf8-ChronicleCase4.ai-hitl.collab-0.0.1",
    "run_id": "fixture-run-4",
    "actor_id": "fixture-agent",
    "actor_kind": "agent",
    "subject_refs": [],
    "domain": "chronicle",
    "operation_id": "case4.model.request",
    "attempt_id": "case4.model.request.A",
    "parent_operation_id": null,
    "correlation_id": "case4",
    "causation_ids": [],
    "authorization_ref": "fixture-scope",
    "registry": {
      "id": "fixture.registry",
      "version": "2.0.0",
      "sha256": "55954d0983e066bc86c179a3c0734d223badae61489f920047e122e5d4c097e0"
    },
    "trace": null
  },
  "producer": {
    "id": "fixture-recorder",
    "epoch": "epoch-1",
    "sequence": "1"
  },
  "procedure": {
    "id": "model.request.procedure",
    "version": "2.0.0",
    "sha256": "88070b17f34495c23dab2640866a876765a1631cf0b00f516665b8695b41a390"
  },
  "operation": {
    "id": "model.request",
    "version": "2.0.0",
    "sha256": "e83db50b344893460ac1028018a7ba923ccf9720e6ed78c5691934f3342d3262"
  },
  "phase": "start",
  "outcome": null,
  "item_id": null,
  "observed_at": "2026-01-04T00:00:00.001000Z",
  "source_time": "2026-01-04T00:00:00.001000Z",
  "clock_domain": "fixture-monotonic",
  "monotonic_ns": "1000000",
  "duration_ns": null,
  "capture": "intercepted",
  "witness_ids": [],
  "inputs": [],
  "outputs": [
    {
      "sha256": "e55e46bf1fb4b04c777b82e061636c0d84af46300b5f2aec2323b8dfd38ef4ac",
      "bytes": "19",
      "media_type": "text/plain; charset=utf-8",
      "fidelity": "original",
      "privacy": "private",
      "storage": "cas",
      "locator": "objects/e55e46bf1fb4b04c777b82e061636c0d84af46300b5f2aec2323b8dfd38ef4ac",
      "reason": null,
      "schema": null
    }
  ],
  "error": null,
  "transaction_id": null,
  "limitations": [],
  "sha256": "2498366205391136cf0376138994ae803acb3125b51cf9e2fd46d2e2f6dcea41"
}
```

</details>

**Record 4.2 — Attempt B starts.** A retry begins with a fresh attempt ID under the same operation.

Local payload (JSON string literal):

```json
"Summarize the plan."
```

<details>
<summary>Full indented record 4.2</summary>

```json
{
  "schema_version": "2.0.0",
  "event_id": "case4.e2",
  "event_type": {
    "id": "operation.start",
    "version": "2.0.0",
    "sha256": "ccb13c851e7cd80c50bb66ac1a2aae6d718364b7f6772f49e257520f097a52e8"
  },
  "sequence": "2",
  "previous_sha256": "2498366205391136cf0376138994ae803acb3125b51cf9e2fd46d2e2f6dcea41",
  "context": {
    "session_id": "20261230-190433-771981-7fb2-856b-5d146ab55cf8-ChronicleCase4.ai-hitl.collab-0.0.1",
    "run_id": "fixture-run-4",
    "actor_id": "fixture-agent",
    "actor_kind": "agent",
    "subject_refs": [],
    "domain": "chronicle",
    "operation_id": "case4.model.request",
    "attempt_id": "case4.model.request.B",
    "parent_operation_id": null,
    "correlation_id": "case4",
    "causation_ids": [],
    "authorization_ref": "fixture-scope",
    "registry": {
      "id": "fixture.registry",
      "version": "2.0.0",
      "sha256": "55954d0983e066bc86c179a3c0734d223badae61489f920047e122e5d4c097e0"
    },
    "trace": null
  },
  "producer": {
    "id": "fixture-recorder",
    "epoch": "epoch-1",
    "sequence": "2"
  },
  "procedure": {
    "id": "model.request.procedure",
    "version": "2.0.0",
    "sha256": "88070b17f34495c23dab2640866a876765a1631cf0b00f516665b8695b41a390"
  },
  "operation": {
    "id": "model.request",
    "version": "2.0.0",
    "sha256": "e83db50b344893460ac1028018a7ba923ccf9720e6ed78c5691934f3342d3262"
  },
  "phase": "start",
  "outcome": null,
  "item_id": null,
  "observed_at": "2026-01-04T00:00:00.002000Z",
  "source_time": "2026-01-04T00:00:00.002000Z",
  "clock_domain": "fixture-monotonic",
  "monotonic_ns": "2000000",
  "duration_ns": null,
  "capture": "intercepted",
  "witness_ids": [],
  "inputs": [],
  "outputs": [
    {
      "sha256": "e55e46bf1fb4b04c777b82e061636c0d84af46300b5f2aec2323b8dfd38ef4ac",
      "bytes": "19",
      "media_type": "text/plain; charset=utf-8",
      "fidelity": "original",
      "privacy": "private",
      "storage": "cas",
      "locator": "objects/e55e46bf1fb4b04c777b82e061636c0d84af46300b5f2aec2323b8dfd38ef4ac",
      "reason": null,
      "schema": null
    }
  ],
  "error": null,
  "transaction_id": null,
  "limitations": [],
  "sha256": "27ffc6ec0bf7b4828341dc901ee189b188491059ffcb86958611a7079b15147c"
}
```

</details>

**Record 4.3 — B succeeds.** The reported reply closes B only. A remains incomplete.

Local payload (JSON string literal):

```json
"Plan summarized."
```

<details>
<summary>Full indented record 4.3</summary>

```json
{
  "schema_version": "2.0.0",
  "event_id": "case4.e3",
  "event_type": {
    "id": "operation.terminal",
    "version": "2.0.0",
    "sha256": "2a9ce3a91c98c5c2a346c948875ebf22bbd52d4bda1a806348e0236bb79c3af3"
  },
  "sequence": "3",
  "previous_sha256": "27ffc6ec0bf7b4828341dc901ee189b188491059ffcb86958611a7079b15147c",
  "context": {
    "session_id": "20261230-190433-771981-7fb2-856b-5d146ab55cf8-ChronicleCase4.ai-hitl.collab-0.0.1",
    "run_id": "fixture-run-4",
    "actor_id": "fixture-agent",
    "actor_kind": "agent",
    "subject_refs": [],
    "domain": "chronicle",
    "operation_id": "case4.model.request",
    "attempt_id": "case4.model.request.B",
    "parent_operation_id": null,
    "correlation_id": "case4",
    "causation_ids": [
      "case4.e2"
    ],
    "authorization_ref": "fixture-scope",
    "registry": {
      "id": "fixture.registry",
      "version": "2.0.0",
      "sha256": "55954d0983e066bc86c179a3c0734d223badae61489f920047e122e5d4c097e0"
    },
    "trace": null
  },
  "producer": {
    "id": "fixture-recorder",
    "epoch": "epoch-1",
    "sequence": "3"
  },
  "procedure": {
    "id": "model.request.procedure",
    "version": "2.0.0",
    "sha256": "88070b17f34495c23dab2640866a876765a1631cf0b00f516665b8695b41a390"
  },
  "operation": {
    "id": "model.request",
    "version": "2.0.0",
    "sha256": "e83db50b344893460ac1028018a7ba923ccf9720e6ed78c5691934f3342d3262"
  },
  "phase": "terminal",
  "outcome": "succeeded",
  "item_id": null,
  "observed_at": "2026-01-04T00:00:00.003000Z",
  "source_time": "2026-01-04T00:00:00.003000Z",
  "clock_domain": "fixture-monotonic",
  "monotonic_ns": "3000000",
  "duration_ns": null,
  "capture": "intercepted",
  "witness_ids": [],
  "inputs": [],
  "outputs": [
    {
      "sha256": "ee010c2f910aacf57150c09ddfbcf1a15656e3bf00b5f9fedc60483b687d87b5",
      "bytes": "16",
      "media_type": "text/plain; charset=utf-8",
      "fidelity": "original",
      "privacy": "private",
      "storage": "cas",
      "locator": "objects/ee010c2f910aacf57150c09ddfbcf1a15656e3bf00b5f9fedc60483b687d87b5",
      "reason": null,
      "schema": null
    }
  ],
  "error": null,
  "transaction_id": null,
  "limitations": [],
  "sha256": "3ea28191b0c4dd6626a612a20d6e3cc9568111ff1dcacd625aaac2ba42cb6fd5"
}
```

</details>

**Record 4.4 — B usage.** The receipt accounts for B. Thirty cached tokens are included in its 100 input tokens.

Local payload (JSON string literal):

```json
"{\"attempt_id\":\"case4.model.request.B\",\"basis\":\"observed\",\"cached_input_tokens\":\"30\",\"charge_id\":\"fixture-charge-B\",\"input_tokens\":\"100\",\"limitations\":[\"Synthetic accounting receipt.\"],\"model\":\"FixtureModel\",\"money\":null,\"output_tokens\":\"20\",\"provider\":\"FixtureProvider\",\"reasoning_tokens\":null,\"receipt\":null,\"schema_version\":\"2.0.0\"}"
```

<details>
<summary>Full indented record 4.4</summary>

```json
{
  "schema_version": "2.0.0",
  "event_id": "case4.e4",
  "event_type": {
    "id": "resource.usage",
    "version": "2.0.0",
    "sha256": "2f13b1f80999229475f49c55ef59c2c61cf1294bcf199306c5ab131edbf483b8"
  },
  "sequence": "4",
  "previous_sha256": "3ea28191b0c4dd6626a612a20d6e3cc9568111ff1dcacd625aaac2ba42cb6fd5",
  "context": {
    "session_id": "20261230-190433-771981-7fb2-856b-5d146ab55cf8-ChronicleCase4.ai-hitl.collab-0.0.1",
    "run_id": "fixture-run-4",
    "actor_id": "fixture-service",
    "actor_kind": "service",
    "subject_refs": [],
    "domain": "chronicle",
    "operation_id": "case4.model.request",
    "attempt_id": "case4.model.request.B",
    "parent_operation_id": null,
    "correlation_id": "case4",
    "causation_ids": [
      "case4.e3"
    ],
    "authorization_ref": "fixture-scope",
    "registry": {
      "id": "fixture.registry",
      "version": "2.0.0",
      "sha256": "55954d0983e066bc86c179a3c0734d223badae61489f920047e122e5d4c097e0"
    },
    "trace": null
  },
  "producer": {
    "id": "fixture-recorder",
    "epoch": "epoch-1",
    "sequence": "4"
  },
  "procedure": {
    "id": "model.request.procedure",
    "version": "2.0.0",
    "sha256": "88070b17f34495c23dab2640866a876765a1631cf0b00f516665b8695b41a390"
  },
  "operation": {
    "id": "model.request",
    "version": "2.0.0",
    "sha256": "e83db50b344893460ac1028018a7ba923ccf9720e6ed78c5691934f3342d3262"
  },
  "phase": "observation",
  "outcome": null,
  "item_id": null,
  "observed_at": "2026-01-04T00:00:00.004000Z",
  "source_time": "2026-01-04T00:00:00.004000Z",
  "clock_domain": "fixture-monotonic",
  "monotonic_ns": "4000000",
  "duration_ns": null,
  "capture": "intercepted",
  "witness_ids": [],
  "inputs": [],
  "outputs": [
    {
      "sha256": "812d8b3107f63ed58fd13ff84d1f60997ba42f2f915980a9ac113139d033b83a",
      "bytes": "334",
      "media_type": "application/json",
      "fidelity": "original",
      "privacy": "private",
      "storage": "cas",
      "locator": "objects/812d8b3107f63ed58fd13ff84d1f60997ba42f2f915980a9ac113139d033b83a",
      "reason": null,
      "schema": {
        "id": "urn:gee:usage:2.0.0",
        "version": "2.0.0",
        "sha256": "03dc416b6f5b4b0534eae536a88c650236a985d55b7d1fe969087ceaa216c448"
      }
    }
  ],
  "error": null,
  "transaction_id": null,
  "limitations": [],
  "sha256": "108d943794d260403462b8b7ff13df6c63a2525182251602063ac5f33bf596e0"
}
```

</details>

**Record 4.5 — Repeated receipt.** Redelivery has a new journal event ID but the same charge ID and receipt bytes. Count 100 input and 20 output once.

Local payload (JSON string literal):

```json
"{\"attempt_id\":\"case4.model.request.B\",\"basis\":\"observed\",\"cached_input_tokens\":\"30\",\"charge_id\":\"fixture-charge-B\",\"input_tokens\":\"100\",\"limitations\":[\"Synthetic accounting receipt.\"],\"model\":\"FixtureModel\",\"money\":null,\"output_tokens\":\"20\",\"provider\":\"FixtureProvider\",\"reasoning_tokens\":null,\"receipt\":null,\"schema_version\":\"2.0.0\"}"
```

<details>
<summary>Full indented record 4.5</summary>

```json
{
  "schema_version": "2.0.0",
  "event_id": "case4.e5",
  "event_type": {
    "id": "resource.usage",
    "version": "2.0.0",
    "sha256": "2f13b1f80999229475f49c55ef59c2c61cf1294bcf199306c5ab131edbf483b8"
  },
  "sequence": "5",
  "previous_sha256": "108d943794d260403462b8b7ff13df6c63a2525182251602063ac5f33bf596e0",
  "context": {
    "session_id": "20261230-190433-771981-7fb2-856b-5d146ab55cf8-ChronicleCase4.ai-hitl.collab-0.0.1",
    "run_id": "fixture-run-4",
    "actor_id": "fixture-service",
    "actor_kind": "service",
    "subject_refs": [],
    "domain": "chronicle",
    "operation_id": "case4.model.request",
    "attempt_id": "case4.model.request.B",
    "parent_operation_id": null,
    "correlation_id": "case4",
    "causation_ids": [
      "case4.e4"
    ],
    "authorization_ref": "fixture-scope",
    "registry": {
      "id": "fixture.registry",
      "version": "2.0.0",
      "sha256": "55954d0983e066bc86c179a3c0734d223badae61489f920047e122e5d4c097e0"
    },
    "trace": null
  },
  "producer": {
    "id": "fixture-recorder",
    "epoch": "epoch-1",
    "sequence": "5"
  },
  "procedure": {
    "id": "model.request.procedure",
    "version": "2.0.0",
    "sha256": "88070b17f34495c23dab2640866a876765a1631cf0b00f516665b8695b41a390"
  },
  "operation": {
    "id": "model.request",
    "version": "2.0.0",
    "sha256": "e83db50b344893460ac1028018a7ba923ccf9720e6ed78c5691934f3342d3262"
  },
  "phase": "observation",
  "outcome": null,
  "item_id": null,
  "observed_at": "2026-01-04T00:00:00.005000Z",
  "source_time": "2026-01-04T00:00:00.005000Z",
  "clock_domain": "fixture-monotonic",
  "monotonic_ns": "5000000",
  "duration_ns": null,
  "capture": "intercepted",
  "witness_ids": [],
  "inputs": [],
  "outputs": [
    {
      "sha256": "812d8b3107f63ed58fd13ff84d1f60997ba42f2f915980a9ac113139d033b83a",
      "bytes": "334",
      "media_type": "application/json",
      "fidelity": "original",
      "privacy": "private",
      "storage": "cas",
      "locator": "objects/812d8b3107f63ed58fd13ff84d1f60997ba42f2f915980a9ac113139d033b83a",
      "reason": null,
      "schema": {
        "id": "urn:gee:usage:2.0.0",
        "version": "2.0.0",
        "sha256": "03dc416b6f5b4b0534eae536a88c650236a985d55b7d1fe969087ceaa216c448"
      }
    }
  ],
  "error": null,
  "transaction_id": null,
  "limitations": [],
  "sha256": "b561477d72353873fbb5bb803a89c6954fb341069b419f5ae637d3fe16e4b833"
}
```

</details>

<details>
<summary>Copy as JSONL — 5 records</summary>

```jsonl
{"capture":"intercepted","clock_domain":"fixture-monotonic","context":{"actor_id":"fixture-agent","actor_kind":"agent","attempt_id":"case4.model.request.A","authorization_ref":"fixture-scope","causation_ids":[],"correlation_id":"case4","domain":"chronicle","operation_id":"case4.model.request","parent_operation_id":null,"registry":{"id":"fixture.registry","sha256":"55954d0983e066bc86c179a3c0734d223badae61489f920047e122e5d4c097e0","version":"2.0.0"},"run_id":"fixture-run-4","session_id":"20261230-190433-771981-7fb2-856b-5d146ab55cf8-ChronicleCase4.ai-hitl.collab-0.0.1","subject_refs":[],"trace":null},"duration_ns":null,"error":null,"event_id":"case4.e1","event_type":{"id":"operation.start","sha256":"ccb13c851e7cd80c50bb66ac1a2aae6d718364b7f6772f49e257520f097a52e8","version":"2.0.0"},"inputs":[],"item_id":null,"limitations":[],"monotonic_ns":"1000000","observed_at":"2026-01-04T00:00:00.001000Z","operation":{"id":"model.request","sha256":"e83db50b344893460ac1028018a7ba923ccf9720e6ed78c5691934f3342d3262","version":"2.0.0"},"outcome":null,"outputs":[{"bytes":"19","fidelity":"original","locator":"objects/e55e46bf1fb4b04c777b82e061636c0d84af46300b5f2aec2323b8dfd38ef4ac","media_type":"text/plain; charset=utf-8","privacy":"private","reason":null,"schema":null,"sha256":"e55e46bf1fb4b04c777b82e061636c0d84af46300b5f2aec2323b8dfd38ef4ac","storage":"cas"}],"phase":"start","previous_sha256":null,"procedure":{"id":"model.request.procedure","sha256":"88070b17f34495c23dab2640866a876765a1631cf0b00f516665b8695b41a390","version":"2.0.0"},"producer":{"epoch":"epoch-1","id":"fixture-recorder","sequence":"1"},"schema_version":"2.0.0","sequence":"1","sha256":"2498366205391136cf0376138994ae803acb3125b51cf9e2fd46d2e2f6dcea41","source_time":"2026-01-04T00:00:00.001000Z","transaction_id":null,"witness_ids":[]}
{"capture":"intercepted","clock_domain":"fixture-monotonic","context":{"actor_id":"fixture-agent","actor_kind":"agent","attempt_id":"case4.model.request.B","authorization_ref":"fixture-scope","causation_ids":[],"correlation_id":"case4","domain":"chronicle","operation_id":"case4.model.request","parent_operation_id":null,"registry":{"id":"fixture.registry","sha256":"55954d0983e066bc86c179a3c0734d223badae61489f920047e122e5d4c097e0","version":"2.0.0"},"run_id":"fixture-run-4","session_id":"20261230-190433-771981-7fb2-856b-5d146ab55cf8-ChronicleCase4.ai-hitl.collab-0.0.1","subject_refs":[],"trace":null},"duration_ns":null,"error":null,"event_id":"case4.e2","event_type":{"id":"operation.start","sha256":"ccb13c851e7cd80c50bb66ac1a2aae6d718364b7f6772f49e257520f097a52e8","version":"2.0.0"},"inputs":[],"item_id":null,"limitations":[],"monotonic_ns":"2000000","observed_at":"2026-01-04T00:00:00.002000Z","operation":{"id":"model.request","sha256":"e83db50b344893460ac1028018a7ba923ccf9720e6ed78c5691934f3342d3262","version":"2.0.0"},"outcome":null,"outputs":[{"bytes":"19","fidelity":"original","locator":"objects/e55e46bf1fb4b04c777b82e061636c0d84af46300b5f2aec2323b8dfd38ef4ac","media_type":"text/plain; charset=utf-8","privacy":"private","reason":null,"schema":null,"sha256":"e55e46bf1fb4b04c777b82e061636c0d84af46300b5f2aec2323b8dfd38ef4ac","storage":"cas"}],"phase":"start","previous_sha256":"2498366205391136cf0376138994ae803acb3125b51cf9e2fd46d2e2f6dcea41","procedure":{"id":"model.request.procedure","sha256":"88070b17f34495c23dab2640866a876765a1631cf0b00f516665b8695b41a390","version":"2.0.0"},"producer":{"epoch":"epoch-1","id":"fixture-recorder","sequence":"2"},"schema_version":"2.0.0","sequence":"2","sha256":"27ffc6ec0bf7b4828341dc901ee189b188491059ffcb86958611a7079b15147c","source_time":"2026-01-04T00:00:00.002000Z","transaction_id":null,"witness_ids":[]}
{"capture":"intercepted","clock_domain":"fixture-monotonic","context":{"actor_id":"fixture-agent","actor_kind":"agent","attempt_id":"case4.model.request.B","authorization_ref":"fixture-scope","causation_ids":["case4.e2"],"correlation_id":"case4","domain":"chronicle","operation_id":"case4.model.request","parent_operation_id":null,"registry":{"id":"fixture.registry","sha256":"55954d0983e066bc86c179a3c0734d223badae61489f920047e122e5d4c097e0","version":"2.0.0"},"run_id":"fixture-run-4","session_id":"20261230-190433-771981-7fb2-856b-5d146ab55cf8-ChronicleCase4.ai-hitl.collab-0.0.1","subject_refs":[],"trace":null},"duration_ns":null,"error":null,"event_id":"case4.e3","event_type":{"id":"operation.terminal","sha256":"2a9ce3a91c98c5c2a346c948875ebf22bbd52d4bda1a806348e0236bb79c3af3","version":"2.0.0"},"inputs":[],"item_id":null,"limitations":[],"monotonic_ns":"3000000","observed_at":"2026-01-04T00:00:00.003000Z","operation":{"id":"model.request","sha256":"e83db50b344893460ac1028018a7ba923ccf9720e6ed78c5691934f3342d3262","version":"2.0.0"},"outcome":"succeeded","outputs":[{"bytes":"16","fidelity":"original","locator":"objects/ee010c2f910aacf57150c09ddfbcf1a15656e3bf00b5f9fedc60483b687d87b5","media_type":"text/plain; charset=utf-8","privacy":"private","reason":null,"schema":null,"sha256":"ee010c2f910aacf57150c09ddfbcf1a15656e3bf00b5f9fedc60483b687d87b5","storage":"cas"}],"phase":"terminal","previous_sha256":"27ffc6ec0bf7b4828341dc901ee189b188491059ffcb86958611a7079b15147c","procedure":{"id":"model.request.procedure","sha256":"88070b17f34495c23dab2640866a876765a1631cf0b00f516665b8695b41a390","version":"2.0.0"},"producer":{"epoch":"epoch-1","id":"fixture-recorder","sequence":"3"},"schema_version":"2.0.0","sequence":"3","sha256":"3ea28191b0c4dd6626a612a20d6e3cc9568111ff1dcacd625aaac2ba42cb6fd5","source_time":"2026-01-04T00:00:00.003000Z","transaction_id":null,"witness_ids":[]}
{"capture":"intercepted","clock_domain":"fixture-monotonic","context":{"actor_id":"fixture-service","actor_kind":"service","attempt_id":"case4.model.request.B","authorization_ref":"fixture-scope","causation_ids":["case4.e3"],"correlation_id":"case4","domain":"chronicle","operation_id":"case4.model.request","parent_operation_id":null,"registry":{"id":"fixture.registry","sha256":"55954d0983e066bc86c179a3c0734d223badae61489f920047e122e5d4c097e0","version":"2.0.0"},"run_id":"fixture-run-4","session_id":"20261230-190433-771981-7fb2-856b-5d146ab55cf8-ChronicleCase4.ai-hitl.collab-0.0.1","subject_refs":[],"trace":null},"duration_ns":null,"error":null,"event_id":"case4.e4","event_type":{"id":"resource.usage","sha256":"2f13b1f80999229475f49c55ef59c2c61cf1294bcf199306c5ab131edbf483b8","version":"2.0.0"},"inputs":[],"item_id":null,"limitations":[],"monotonic_ns":"4000000","observed_at":"2026-01-04T00:00:00.004000Z","operation":{"id":"model.request","sha256":"e83db50b344893460ac1028018a7ba923ccf9720e6ed78c5691934f3342d3262","version":"2.0.0"},"outcome":null,"outputs":[{"bytes":"334","fidelity":"original","locator":"objects/812d8b3107f63ed58fd13ff84d1f60997ba42f2f915980a9ac113139d033b83a","media_type":"application/json","privacy":"private","reason":null,"schema":{"id":"urn:gee:usage:2.0.0","sha256":"03dc416b6f5b4b0534eae536a88c650236a985d55b7d1fe969087ceaa216c448","version":"2.0.0"},"sha256":"812d8b3107f63ed58fd13ff84d1f60997ba42f2f915980a9ac113139d033b83a","storage":"cas"}],"phase":"observation","previous_sha256":"3ea28191b0c4dd6626a612a20d6e3cc9568111ff1dcacd625aaac2ba42cb6fd5","procedure":{"id":"model.request.procedure","sha256":"88070b17f34495c23dab2640866a876765a1631cf0b00f516665b8695b41a390","version":"2.0.0"},"producer":{"epoch":"epoch-1","id":"fixture-recorder","sequence":"4"},"schema_version":"2.0.0","sequence":"4","sha256":"108d943794d260403462b8b7ff13df6c63a2525182251602063ac5f33bf596e0","source_time":"2026-01-04T00:00:00.004000Z","transaction_id":null,"witness_ids":[]}
{"capture":"intercepted","clock_domain":"fixture-monotonic","context":{"actor_id":"fixture-service","actor_kind":"service","attempt_id":"case4.model.request.B","authorization_ref":"fixture-scope","causation_ids":["case4.e4"],"correlation_id":"case4","domain":"chronicle","operation_id":"case4.model.request","parent_operation_id":null,"registry":{"id":"fixture.registry","sha256":"55954d0983e066bc86c179a3c0734d223badae61489f920047e122e5d4c097e0","version":"2.0.0"},"run_id":"fixture-run-4","session_id":"20261230-190433-771981-7fb2-856b-5d146ab55cf8-ChronicleCase4.ai-hitl.collab-0.0.1","subject_refs":[],"trace":null},"duration_ns":null,"error":null,"event_id":"case4.e5","event_type":{"id":"resource.usage","sha256":"2f13b1f80999229475f49c55ef59c2c61cf1294bcf199306c5ab131edbf483b8","version":"2.0.0"},"inputs":[],"item_id":null,"limitations":[],"monotonic_ns":"5000000","observed_at":"2026-01-04T00:00:00.005000Z","operation":{"id":"model.request","sha256":"e83db50b344893460ac1028018a7ba923ccf9720e6ed78c5691934f3342d3262","version":"2.0.0"},"outcome":null,"outputs":[{"bytes":"334","fidelity":"original","locator":"objects/812d8b3107f63ed58fd13ff84d1f60997ba42f2f915980a9ac113139d033b83a","media_type":"application/json","privacy":"private","reason":null,"schema":{"id":"urn:gee:usage:2.0.0","sha256":"03dc416b6f5b4b0534eae536a88c650236a985d55b7d1fe969087ceaa216c448","version":"2.0.0"},"sha256":"812d8b3107f63ed58fd13ff84d1f60997ba42f2f915980a9ac113139d033b83a","storage":"cas"}],"phase":"observation","previous_sha256":"108d943794d260403462b8b7ff13df6c63a2525182251602063ac5f33bf596e0","procedure":{"id":"model.request.procedure","sha256":"88070b17f34495c23dab2640866a876765a1631cf0b00f516665b8695b41a390","version":"2.0.0"},"producer":{"epoch":"epoch-1","id":"fixture-recorder","sequence":"5"},"schema_version":"2.0.0","sequence":"5","sha256":"b561477d72353873fbb5bb803a89c6954fb341069b419f5ae637d3fe16e4b833","source_time":"2026-01-04T00:00:00.005000Z","transaction_id":null,"witness_ids":[]}
```

</details>

### 5. UTCRS build evidence

**Record 5.1 — Reported pass.** The human reports a pass. The statement alone cannot establish a test outcome.

Local payload (JSON string literal):

```json
"TEST-100 passed."
```

<details>
<summary>Full indented record 5.1</summary>

```json
{
  "schema_version": "2.0.0",
  "event_id": "case5.e1",
  "event_type": {
    "id": "domain.observation",
    "version": "2.0.0",
    "sha256": "e5e6d622aacbf27163d1b795ddbf73f654229e6caf01a0c99e788389e192fc7f"
  },
  "sequence": "1",
  "previous_sha256": null,
  "context": {
    "session_id": "20261230-190433-787295-74b8-9adf-9710c9d0f5bf-ChronicleCase5.ai-hitl.collab-0.0.1",
    "run_id": "fixture-run-5",
    "actor_id": "fixture-human",
    "actor_kind": "human",
    "subject_refs": [],
    "domain": "chronicle",
    "operation_id": "case5.model.request",
    "attempt_id": "case5.model.request.event1",
    "parent_operation_id": null,
    "correlation_id": "case5",
    "causation_ids": [],
    "authorization_ref": "fixture-scope",
    "registry": {
      "id": "fixture.registry",
      "version": "2.0.0",
      "sha256": "55954d0983e066bc86c179a3c0734d223badae61489f920047e122e5d4c097e0"
    },
    "trace": null
  },
  "producer": {
    "id": "fixture-recorder",
    "epoch": "epoch-1",
    "sequence": "1"
  },
  "procedure": {
    "id": "model.request.procedure",
    "version": "2.0.0",
    "sha256": "88070b17f34495c23dab2640866a876765a1631cf0b00f516665b8695b41a390"
  },
  "operation": {
    "id": "model.request",
    "version": "2.0.0",
    "sha256": "e83db50b344893460ac1028018a7ba923ccf9720e6ed78c5691934f3342d3262"
  },
  "phase": "observation",
  "outcome": null,
  "item_id": null,
  "observed_at": "2026-01-05T00:00:00.001000Z",
  "source_time": "2026-01-05T00:00:00.001000Z",
  "clock_domain": "fixture-monotonic",
  "monotonic_ns": "1000000",
  "duration_ns": null,
  "capture": "intercepted",
  "witness_ids": [],
  "inputs": [],
  "outputs": [
    {
      "sha256": "67688b12e9b63f8de1f542498045dfeb457b5ef6629a895793acd03789d8ecca",
      "bytes": "16",
      "media_type": "text/plain; charset=utf-8",
      "fidelity": "original",
      "privacy": "private",
      "storage": "cas",
      "locator": "objects/67688b12e9b63f8de1f542498045dfeb457b5ef6629a895793acd03789d8ecca",
      "reason": null,
      "schema": null
    }
  ],
  "error": null,
  "transaction_id": null,
  "limitations": [],
  "sha256": "fa88d95950972276f10850f17a2de6684e4b0fb5614013e222535c855bc82281"
}
```

</details>

**Record 5.2 — Native evidence.** A tool captures the original UTCRS TEST_END line for RUN-1. The payload carries the observed outcome and duration.

Local payload (JSON string literal):

```json
"{\"event_type\": \"TEST_END\", \"schema_version\": \"urn:utcrs:schema:envelope:v1.0.0\", \"timestamp_zulu\": \"2026-04-28T21:56:01.450Z\", \"run_id\": \"RUN-1\", \"test_id\": \"TEST-100\", \"payload\": {\"test_category\": \"integration\", \"suite_name\": \"AuthSuite\", \"file_name\": \"auth.rs\", \"test_name\": \"test_login\", \"spec_id\": \"JIRA-123\", \"sandbox_id\": \"sb-01\", \"outcome\": \"pass\", \"performance\": {\"duration_ns\": 450000000}}}\n"
```

<details>
<summary>Full indented record 5.2</summary>

```json
{
  "schema_version": "2.0.0",
  "event_id": "case5.e2",
  "event_type": {
    "id": "legacy.import",
    "version": "2.0.0",
    "sha256": "2bcaebfbf0f552a36a78b096e00bdc995f6c64176dbd98cf255d0392478c67ce"
  },
  "sequence": "2",
  "previous_sha256": "fa88d95950972276f10850f17a2de6684e4b0fb5614013e222535c855bc82281",
  "context": {
    "session_id": "20261230-190433-787295-74b8-9adf-9710c9d0f5bf-ChronicleCase5.ai-hitl.collab-0.0.1",
    "run_id": "fixture-run-5",
    "actor_id": "fixture-tool",
    "actor_kind": "tool",
    "subject_refs": [],
    "domain": "chronicle",
    "operation_id": "case5.source.acquire",
    "attempt_id": "case5.source.acquire.event2",
    "parent_operation_id": null,
    "correlation_id": "case5",
    "causation_ids": [
      "case5.e1"
    ],
    "authorization_ref": "fixture-scope",
    "registry": {
      "id": "fixture.registry",
      "version": "2.0.0",
      "sha256": "55954d0983e066bc86c179a3c0734d223badae61489f920047e122e5d4c097e0"
    },
    "trace": null
  },
  "producer": {
    "id": "fixture-recorder",
    "epoch": "epoch-1",
    "sequence": "2"
  },
  "procedure": {
    "id": "source.acquire.procedure",
    "version": "2.0.0",
    "sha256": "86c82eef259797194c62de4814495a775461e370e8d66d90b51b3a831e9b71ae"
  },
  "operation": {
    "id": "source.acquire",
    "version": "2.0.0",
    "sha256": "92d8546c9a2fd4425fdc2e8392268eb18888b2ce8ea7eb4abdee22a7011d92a3"
  },
  "phase": "import",
  "outcome": null,
  "item_id": null,
  "observed_at": "2026-01-05T00:00:00.002000Z",
  "source_time": null,
  "clock_domain": "fixture-monotonic",
  "monotonic_ns": "2000000",
  "duration_ns": null,
  "capture": "imported",
  "witness_ids": [],
  "inputs": [],
  "outputs": [
    {
      "sha256": "6c3fb85609222b7f2db537ee7d515356cc3a1de6c2165b449a2ae1a6046ed4fb",
      "bytes": "400",
      "media_type": "application/x-ndjson",
      "fidelity": "original",
      "privacy": "private",
      "storage": "cas",
      "locator": "objects/6c3fb85609222b7f2db537ee7d515356cc3a1de6c2165b449a2ae1a6046ed4fb",
      "reason": null,
      "schema": null
    }
  ],
  "error": null,
  "transaction_id": null,
  "limitations": [
    "Original source line retained."
  ],
  "sha256": "d1649c9dbc1d5ac596bd5a2d67f56ab72e54088ad2ee15fd4d5962570b10a0e7"
}
```

</details>

**Record 5.3 — Evidence matched.** The reviewer links the statement to the recorded integration test. This establishes the outcome of this test only.

Local payload (JSON string literal):

```json
"RUN-1 / TEST-100: pass."
```

<details>
<summary>Full indented record 5.3</summary>

```json
{
  "schema_version": "2.0.0",
  "event_id": "case5.e3",
  "event_type": {
    "id": "domain.observation",
    "version": "2.0.0",
    "sha256": "e5e6d622aacbf27163d1b795ddbf73f654229e6caf01a0c99e788389e192fc7f"
  },
  "sequence": "3",
  "previous_sha256": "d1649c9dbc1d5ac596bd5a2d67f56ab72e54088ad2ee15fd4d5962570b10a0e7",
  "context": {
    "session_id": "20261230-190433-787295-74b8-9adf-9710c9d0f5bf-ChronicleCase5.ai-hitl.collab-0.0.1",
    "run_id": "fixture-run-5",
    "actor_id": "fixture-agent",
    "actor_kind": "agent",
    "subject_refs": [],
    "domain": "chronicle",
    "operation_id": "case5.quality.verify",
    "attempt_id": "case5.quality.verify.event3",
    "parent_operation_id": null,
    "correlation_id": "case5",
    "causation_ids": [
      "case5.e1",
      "case5.e2"
    ],
    "authorization_ref": "fixture-scope",
    "registry": {
      "id": "fixture.registry",
      "version": "2.0.0",
      "sha256": "55954d0983e066bc86c179a3c0734d223badae61489f920047e122e5d4c097e0"
    },
    "trace": null
  },
  "producer": {
    "id": "fixture-recorder",
    "epoch": "epoch-1",
    "sequence": "3"
  },
  "procedure": {
    "id": "quality.verify.procedure",
    "version": "2.0.0",
    "sha256": "6bd355799d5c0f6fb16a9371ab3a29d4df15001d0296cd4bd7bf22ed29f5da84"
  },
  "operation": {
    "id": "quality.verify",
    "version": "2.0.0",
    "sha256": "41c32e1e6b7197410664165511f86fe855a01e7bd26a2d56dcaf78ed168b8387"
  },
  "phase": "observation",
  "outcome": null,
  "item_id": null,
  "observed_at": "2026-01-05T00:00:00.003000Z",
  "source_time": "2026-01-05T00:00:00.003000Z",
  "clock_domain": "fixture-monotonic",
  "monotonic_ns": "3000000",
  "duration_ns": null,
  "capture": "intercepted",
  "witness_ids": [],
  "inputs": [],
  "outputs": [
    {
      "sha256": "03028c63eefdbf08d97101a8073a511d68a9fe1c0098e7233b37fff5d2ea12b0",
      "bytes": "23",
      "media_type": "text/plain; charset=utf-8",
      "fidelity": "original",
      "privacy": "private",
      "storage": "cas",
      "locator": "objects/03028c63eefdbf08d97101a8073a511d68a9fe1c0098e7233b37fff5d2ea12b0",
      "reason": null,
      "schema": null
    }
  ],
  "error": null,
  "transaction_id": null,
  "limitations": [],
  "sha256": "84a34e0ee4ddec6fecb53a50244c02bd4431e87d6dae84b04b50db384dc10a32"
}
```

</details>

<details>
<summary>Copy as JSONL — 3 records</summary>

```jsonl
{"capture":"intercepted","clock_domain":"fixture-monotonic","context":{"actor_id":"fixture-human","actor_kind":"human","attempt_id":"case5.model.request.event1","authorization_ref":"fixture-scope","causation_ids":[],"correlation_id":"case5","domain":"chronicle","operation_id":"case5.model.request","parent_operation_id":null,"registry":{"id":"fixture.registry","sha256":"55954d0983e066bc86c179a3c0734d223badae61489f920047e122e5d4c097e0","version":"2.0.0"},"run_id":"fixture-run-5","session_id":"20261230-190433-787295-74b8-9adf-9710c9d0f5bf-ChronicleCase5.ai-hitl.collab-0.0.1","subject_refs":[],"trace":null},"duration_ns":null,"error":null,"event_id":"case5.e1","event_type":{"id":"domain.observation","sha256":"e5e6d622aacbf27163d1b795ddbf73f654229e6caf01a0c99e788389e192fc7f","version":"2.0.0"},"inputs":[],"item_id":null,"limitations":[],"monotonic_ns":"1000000","observed_at":"2026-01-05T00:00:00.001000Z","operation":{"id":"model.request","sha256":"e83db50b344893460ac1028018a7ba923ccf9720e6ed78c5691934f3342d3262","version":"2.0.0"},"outcome":null,"outputs":[{"bytes":"16","fidelity":"original","locator":"objects/67688b12e9b63f8de1f542498045dfeb457b5ef6629a895793acd03789d8ecca","media_type":"text/plain; charset=utf-8","privacy":"private","reason":null,"schema":null,"sha256":"67688b12e9b63f8de1f542498045dfeb457b5ef6629a895793acd03789d8ecca","storage":"cas"}],"phase":"observation","previous_sha256":null,"procedure":{"id":"model.request.procedure","sha256":"88070b17f34495c23dab2640866a876765a1631cf0b00f516665b8695b41a390","version":"2.0.0"},"producer":{"epoch":"epoch-1","id":"fixture-recorder","sequence":"1"},"schema_version":"2.0.0","sequence":"1","sha256":"fa88d95950972276f10850f17a2de6684e4b0fb5614013e222535c855bc82281","source_time":"2026-01-05T00:00:00.001000Z","transaction_id":null,"witness_ids":[]}
{"capture":"imported","clock_domain":"fixture-monotonic","context":{"actor_id":"fixture-tool","actor_kind":"tool","attempt_id":"case5.source.acquire.event2","authorization_ref":"fixture-scope","causation_ids":["case5.e1"],"correlation_id":"case5","domain":"chronicle","operation_id":"case5.source.acquire","parent_operation_id":null,"registry":{"id":"fixture.registry","sha256":"55954d0983e066bc86c179a3c0734d223badae61489f920047e122e5d4c097e0","version":"2.0.0"},"run_id":"fixture-run-5","session_id":"20261230-190433-787295-74b8-9adf-9710c9d0f5bf-ChronicleCase5.ai-hitl.collab-0.0.1","subject_refs":[],"trace":null},"duration_ns":null,"error":null,"event_id":"case5.e2","event_type":{"id":"legacy.import","sha256":"2bcaebfbf0f552a36a78b096e00bdc995f6c64176dbd98cf255d0392478c67ce","version":"2.0.0"},"inputs":[],"item_id":null,"limitations":["Original source line retained."],"monotonic_ns":"2000000","observed_at":"2026-01-05T00:00:00.002000Z","operation":{"id":"source.acquire","sha256":"92d8546c9a2fd4425fdc2e8392268eb18888b2ce8ea7eb4abdee22a7011d92a3","version":"2.0.0"},"outcome":null,"outputs":[{"bytes":"400","fidelity":"original","locator":"objects/6c3fb85609222b7f2db537ee7d515356cc3a1de6c2165b449a2ae1a6046ed4fb","media_type":"application/x-ndjson","privacy":"private","reason":null,"schema":null,"sha256":"6c3fb85609222b7f2db537ee7d515356cc3a1de6c2165b449a2ae1a6046ed4fb","storage":"cas"}],"phase":"import","previous_sha256":"fa88d95950972276f10850f17a2de6684e4b0fb5614013e222535c855bc82281","procedure":{"id":"source.acquire.procedure","sha256":"86c82eef259797194c62de4814495a775461e370e8d66d90b51b3a831e9b71ae","version":"2.0.0"},"producer":{"epoch":"epoch-1","id":"fixture-recorder","sequence":"2"},"schema_version":"2.0.0","sequence":"2","sha256":"d1649c9dbc1d5ac596bd5a2d67f56ab72e54088ad2ee15fd4d5962570b10a0e7","source_time":null,"transaction_id":null,"witness_ids":[]}
{"capture":"intercepted","clock_domain":"fixture-monotonic","context":{"actor_id":"fixture-agent","actor_kind":"agent","attempt_id":"case5.quality.verify.event3","authorization_ref":"fixture-scope","causation_ids":["case5.e1","case5.e2"],"correlation_id":"case5","domain":"chronicle","operation_id":"case5.quality.verify","parent_operation_id":null,"registry":{"id":"fixture.registry","sha256":"55954d0983e066bc86c179a3c0734d223badae61489f920047e122e5d4c097e0","version":"2.0.0"},"run_id":"fixture-run-5","session_id":"20261230-190433-787295-74b8-9adf-9710c9d0f5bf-ChronicleCase5.ai-hitl.collab-0.0.1","subject_refs":[],"trace":null},"duration_ns":null,"error":null,"event_id":"case5.e3","event_type":{"id":"domain.observation","sha256":"e5e6d622aacbf27163d1b795ddbf73f654229e6caf01a0c99e788389e192fc7f","version":"2.0.0"},"inputs":[],"item_id":null,"limitations":[],"monotonic_ns":"3000000","observed_at":"2026-01-05T00:00:00.003000Z","operation":{"id":"quality.verify","sha256":"41c32e1e6b7197410664165511f86fe855a01e7bd26a2d56dcaf78ed168b8387","version":"2.0.0"},"outcome":null,"outputs":[{"bytes":"23","fidelity":"original","locator":"objects/03028c63eefdbf08d97101a8073a511d68a9fe1c0098e7233b37fff5d2ea12b0","media_type":"text/plain; charset=utf-8","privacy":"private","reason":null,"schema":null,"sha256":"03028c63eefdbf08d97101a8073a511d68a9fe1c0098e7233b37fff5d2ea12b0","storage":"cas"}],"phase":"observation","previous_sha256":"d1649c9dbc1d5ac596bd5a2d67f56ab72e54088ad2ee15fd4d5962570b10a0e7","procedure":{"id":"quality.verify.procedure","sha256":"6bd355799d5c0f6fb16a9371ab3a29d4df15001d0296cd4bd7bf22ed29f5da84","version":"2.0.0"},"producer":{"epoch":"epoch-1","id":"fixture-recorder","sequence":"3"},"schema_version":"2.0.0","sequence":"3","sha256":"84a34e0ee4ddec6fecb53a50244c02bd4431e87d6dae84b04b50db384dc10a32","source_time":"2026-01-05T00:00:00.003000Z","transaction_id":null,"witness_ids":[]}
```

</details>

### 6. Concurrent history

**Record 6.1 — First completion.** A worker reports D-04 complete. Its journal position breaks the tie in the observation time.

Local payload (JSON string literal):

```json
"D-04 completed."
```

<details>
<summary>Full indented record 6.1</summary>

```json
{
  "schema_version": "2.0.0",
  "event_id": "case6.e1",
  "event_type": {
    "id": "domain.observation",
    "version": "2.0.0",
    "sha256": "e5e6d622aacbf27163d1b795ddbf73f654229e6caf01a0c99e788389e192fc7f"
  },
  "sequence": "1",
  "previous_sha256": null,
  "context": {
    "session_id": "20261230-190433-795213-7368-a619-f72a191d014a-ChronicleCase6.ai-hitl.collab-0.0.1",
    "run_id": "fixture-run-6",
    "actor_id": "fixture-tool",
    "actor_kind": "tool",
    "subject_refs": [
      "D-04"
    ],
    "domain": "chronicle",
    "operation_id": "case6.source.parse",
    "attempt_id": "case6.source.parse.event1",
    "parent_operation_id": null,
    "correlation_id": "case6",
    "causation_ids": [],
    "authorization_ref": "fixture-scope",
    "registry": {
      "id": "fixture.registry",
      "version": "2.0.0",
      "sha256": "55954d0983e066bc86c179a3c0734d223badae61489f920047e122e5d4c097e0"
    },
    "trace": null
  },
  "producer": {
    "id": "fixture-recorder",
    "epoch": "epoch-1",
    "sequence": "1"
  },
  "procedure": {
    "id": "source.parse.procedure",
    "version": "2.0.0",
    "sha256": "21b7243e522d302580ba4990168854192e33a6d6fa03a4cbfab50a8a7aed364d"
  },
  "operation": {
    "id": "source.parse",
    "version": "2.0.0",
    "sha256": "d23b02945040ebf3056ae377d3929443687e166ae4755d3cb80abc468e4cce39"
  },
  "phase": "observation",
  "outcome": null,
  "item_id": null,
  "observed_at": "2026-01-06T00:00:00.000000Z",
  "source_time": "2026-01-06T00:00:00.000000Z",
  "clock_domain": "fixture-monotonic",
  "monotonic_ns": "0",
  "duration_ns": null,
  "capture": "intercepted",
  "witness_ids": [],
  "inputs": [],
  "outputs": [
    {
      "sha256": "68070d0f5f5d5bd96cfebc72ec7e6cef77a2031bfb0dc3072b8a9be1736ceee3",
      "bytes": "15",
      "media_type": "text/plain; charset=utf-8",
      "fidelity": "original",
      "privacy": "private",
      "storage": "cas",
      "locator": "objects/68070d0f5f5d5bd96cfebc72ec7e6cef77a2031bfb0dc3072b8a9be1736ceee3",
      "reason": null,
      "schema": null
    }
  ],
  "error": null,
  "transaction_id": null,
  "limitations": [],
  "sha256": "d1f42eab8549a79a7702b5b080382ac371facc1a8aaad98f76b6d9c76a6fa6de"
}
```

</details>

**Record 6.2 — Concurrent completion.** D-05 completes at the same timestamp. It has its own subject and no causal link to D-04.

Local payload (JSON string literal):

```json
"D-05 completed."
```

<details>
<summary>Full indented record 6.2</summary>

```json
{
  "schema_version": "2.0.0",
  "event_id": "case6.e2",
  "event_type": {
    "id": "domain.observation",
    "version": "2.0.0",
    "sha256": "e5e6d622aacbf27163d1b795ddbf73f654229e6caf01a0c99e788389e192fc7f"
  },
  "sequence": "2",
  "previous_sha256": "d1f42eab8549a79a7702b5b080382ac371facc1a8aaad98f76b6d9c76a6fa6de",
  "context": {
    "session_id": "20261230-190433-795213-7368-a619-f72a191d014a-ChronicleCase6.ai-hitl.collab-0.0.1",
    "run_id": "fixture-run-6",
    "actor_id": "fixture-tool",
    "actor_kind": "tool",
    "subject_refs": [
      "D-05"
    ],
    "domain": "chronicle",
    "operation_id": "case6.source.parse",
    "attempt_id": "case6.source.parse.event2",
    "parent_operation_id": null,
    "correlation_id": "case6",
    "causation_ids": [],
    "authorization_ref": "fixture-scope",
    "registry": {
      "id": "fixture.registry",
      "version": "2.0.0",
      "sha256": "55954d0983e066bc86c179a3c0734d223badae61489f920047e122e5d4c097e0"
    },
    "trace": null
  },
  "producer": {
    "id": "fixture-recorder",
    "epoch": "epoch-1",
    "sequence": "2"
  },
  "procedure": {
    "id": "source.parse.procedure",
    "version": "2.0.0",
    "sha256": "21b7243e522d302580ba4990168854192e33a6d6fa03a4cbfab50a8a7aed364d"
  },
  "operation": {
    "id": "source.parse",
    "version": "2.0.0",
    "sha256": "d23b02945040ebf3056ae377d3929443687e166ae4755d3cb80abc468e4cce39"
  },
  "phase": "observation",
  "outcome": null,
  "item_id": null,
  "observed_at": "2026-01-06T00:00:00.000000Z",
  "source_time": "2026-01-06T00:00:00.000000Z",
  "clock_domain": "fixture-monotonic",
  "monotonic_ns": "0",
  "duration_ns": null,
  "capture": "intercepted",
  "witness_ids": [],
  "inputs": [],
  "outputs": [
    {
      "sha256": "b55ed20238a0409f8ce14eea9b88b0e3eb69bc361479788e100812034e363678",
      "bytes": "15",
      "media_type": "text/plain; charset=utf-8",
      "fidelity": "original",
      "privacy": "private",
      "storage": "cas",
      "locator": "objects/b55ed20238a0409f8ce14eea9b88b0e3eb69bc361479788e100812034e363678",
      "reason": null,
      "schema": null
    }
  ],
  "error": null,
  "transaction_id": null,
  "limitations": [],
  "sha256": "62936b9d8589e481bb7b2f45993ffcce1cb0f774e9a74eb4dd4b8c3265008333"
}
```

</details>

**Record 6.3 — D-04 verified.** A reviewer verifies D-04. D-05 remains completed with no verification recorded.

Local payload (JSON string literal):

```json
"D-04 verified."
```

<details>
<summary>Full indented record 6.3</summary>

```json
{
  "schema_version": "2.0.0",
  "event_id": "case6.e3",
  "event_type": {
    "id": "domain.observation",
    "version": "2.0.0",
    "sha256": "e5e6d622aacbf27163d1b795ddbf73f654229e6caf01a0c99e788389e192fc7f"
  },
  "sequence": "3",
  "previous_sha256": "62936b9d8589e481bb7b2f45993ffcce1cb0f774e9a74eb4dd4b8c3265008333",
  "context": {
    "session_id": "20261230-190433-795213-7368-a619-f72a191d014a-ChronicleCase6.ai-hitl.collab-0.0.1",
    "run_id": "fixture-run-6",
    "actor_id": "fixture-agent",
    "actor_kind": "agent",
    "subject_refs": [
      "D-04"
    ],
    "domain": "chronicle",
    "operation_id": "case6.review.independent",
    "attempt_id": "case6.review.independent.event3",
    "parent_operation_id": null,
    "correlation_id": "case6",
    "causation_ids": [
      "case6.e1"
    ],
    "authorization_ref": "fixture-scope",
    "registry": {
      "id": "fixture.registry",
      "version": "2.0.0",
      "sha256": "55954d0983e066bc86c179a3c0734d223badae61489f920047e122e5d4c097e0"
    },
    "trace": null
  },
  "producer": {
    "id": "fixture-recorder",
    "epoch": "epoch-1",
    "sequence": "3"
  },
  "procedure": {
    "id": "review.independent.procedure",
    "version": "2.0.0",
    "sha256": "2ee1735950cb97e7d044137609c0dc38e49bb06d3fbc2bd8d12efb20b6f19a72"
  },
  "operation": {
    "id": "review.independent",
    "version": "2.0.0",
    "sha256": "06329770a24852eb540c20c6a05542dfa8d694ec16683286792d469f8595df2a"
  },
  "phase": "observation",
  "outcome": null,
  "item_id": null,
  "observed_at": "2026-01-06T00:00:00.003000Z",
  "source_time": "2026-01-06T00:00:00.003000Z",
  "clock_domain": "fixture-monotonic",
  "monotonic_ns": "3000000",
  "duration_ns": null,
  "capture": "intercepted",
  "witness_ids": [],
  "inputs": [],
  "outputs": [
    {
      "sha256": "ecaa2fbf3d951abf0d625b654364b282b2582d27419039a1d604e5e047223b03",
      "bytes": "14",
      "media_type": "text/plain; charset=utf-8",
      "fidelity": "original",
      "privacy": "private",
      "storage": "cas",
      "locator": "objects/ecaa2fbf3d951abf0d625b654364b282b2582d27419039a1d604e5e047223b03",
      "reason": null,
      "schema": null
    }
  ],
  "error": null,
  "transaction_id": null,
  "limitations": [],
  "sha256": "3896f4a1bbf0caa7ca933bfd32a711fb3bfaf4f36410de2e472ba786f79c4e40"
}
```

</details>

<details>
<summary>Copy as JSONL — 3 records</summary>

```jsonl
{"capture":"intercepted","clock_domain":"fixture-monotonic","context":{"actor_id":"fixture-tool","actor_kind":"tool","attempt_id":"case6.source.parse.event1","authorization_ref":"fixture-scope","causation_ids":[],"correlation_id":"case6","domain":"chronicle","operation_id":"case6.source.parse","parent_operation_id":null,"registry":{"id":"fixture.registry","sha256":"55954d0983e066bc86c179a3c0734d223badae61489f920047e122e5d4c097e0","version":"2.0.0"},"run_id":"fixture-run-6","session_id":"20261230-190433-795213-7368-a619-f72a191d014a-ChronicleCase6.ai-hitl.collab-0.0.1","subject_refs":["D-04"],"trace":null},"duration_ns":null,"error":null,"event_id":"case6.e1","event_type":{"id":"domain.observation","sha256":"e5e6d622aacbf27163d1b795ddbf73f654229e6caf01a0c99e788389e192fc7f","version":"2.0.0"},"inputs":[],"item_id":null,"limitations":[],"monotonic_ns":"0","observed_at":"2026-01-06T00:00:00.000000Z","operation":{"id":"source.parse","sha256":"d23b02945040ebf3056ae377d3929443687e166ae4755d3cb80abc468e4cce39","version":"2.0.0"},"outcome":null,"outputs":[{"bytes":"15","fidelity":"original","locator":"objects/68070d0f5f5d5bd96cfebc72ec7e6cef77a2031bfb0dc3072b8a9be1736ceee3","media_type":"text/plain; charset=utf-8","privacy":"private","reason":null,"schema":null,"sha256":"68070d0f5f5d5bd96cfebc72ec7e6cef77a2031bfb0dc3072b8a9be1736ceee3","storage":"cas"}],"phase":"observation","previous_sha256":null,"procedure":{"id":"source.parse.procedure","sha256":"21b7243e522d302580ba4990168854192e33a6d6fa03a4cbfab50a8a7aed364d","version":"2.0.0"},"producer":{"epoch":"epoch-1","id":"fixture-recorder","sequence":"1"},"schema_version":"2.0.0","sequence":"1","sha256":"d1f42eab8549a79a7702b5b080382ac371facc1a8aaad98f76b6d9c76a6fa6de","source_time":"2026-01-06T00:00:00.000000Z","transaction_id":null,"witness_ids":[]}
{"capture":"intercepted","clock_domain":"fixture-monotonic","context":{"actor_id":"fixture-tool","actor_kind":"tool","attempt_id":"case6.source.parse.event2","authorization_ref":"fixture-scope","causation_ids":[],"correlation_id":"case6","domain":"chronicle","operation_id":"case6.source.parse","parent_operation_id":null,"registry":{"id":"fixture.registry","sha256":"55954d0983e066bc86c179a3c0734d223badae61489f920047e122e5d4c097e0","version":"2.0.0"},"run_id":"fixture-run-6","session_id":"20261230-190433-795213-7368-a619-f72a191d014a-ChronicleCase6.ai-hitl.collab-0.0.1","subject_refs":["D-05"],"trace":null},"duration_ns":null,"error":null,"event_id":"case6.e2","event_type":{"id":"domain.observation","sha256":"e5e6d622aacbf27163d1b795ddbf73f654229e6caf01a0c99e788389e192fc7f","version":"2.0.0"},"inputs":[],"item_id":null,"limitations":[],"monotonic_ns":"0","observed_at":"2026-01-06T00:00:00.000000Z","operation":{"id":"source.parse","sha256":"d23b02945040ebf3056ae377d3929443687e166ae4755d3cb80abc468e4cce39","version":"2.0.0"},"outcome":null,"outputs":[{"bytes":"15","fidelity":"original","locator":"objects/b55ed20238a0409f8ce14eea9b88b0e3eb69bc361479788e100812034e363678","media_type":"text/plain; charset=utf-8","privacy":"private","reason":null,"schema":null,"sha256":"b55ed20238a0409f8ce14eea9b88b0e3eb69bc361479788e100812034e363678","storage":"cas"}],"phase":"observation","previous_sha256":"d1f42eab8549a79a7702b5b080382ac371facc1a8aaad98f76b6d9c76a6fa6de","procedure":{"id":"source.parse.procedure","sha256":"21b7243e522d302580ba4990168854192e33a6d6fa03a4cbfab50a8a7aed364d","version":"2.0.0"},"producer":{"epoch":"epoch-1","id":"fixture-recorder","sequence":"2"},"schema_version":"2.0.0","sequence":"2","sha256":"62936b9d8589e481bb7b2f45993ffcce1cb0f774e9a74eb4dd4b8c3265008333","source_time":"2026-01-06T00:00:00.000000Z","transaction_id":null,"witness_ids":[]}
{"capture":"intercepted","clock_domain":"fixture-monotonic","context":{"actor_id":"fixture-agent","actor_kind":"agent","attempt_id":"case6.review.independent.event3","authorization_ref":"fixture-scope","causation_ids":["case6.e1"],"correlation_id":"case6","domain":"chronicle","operation_id":"case6.review.independent","parent_operation_id":null,"registry":{"id":"fixture.registry","sha256":"55954d0983e066bc86c179a3c0734d223badae61489f920047e122e5d4c097e0","version":"2.0.0"},"run_id":"fixture-run-6","session_id":"20261230-190433-795213-7368-a619-f72a191d014a-ChronicleCase6.ai-hitl.collab-0.0.1","subject_refs":["D-04"],"trace":null},"duration_ns":null,"error":null,"event_id":"case6.e3","event_type":{"id":"domain.observation","sha256":"e5e6d622aacbf27163d1b795ddbf73f654229e6caf01a0c99e788389e192fc7f","version":"2.0.0"},"inputs":[],"item_id":null,"limitations":[],"monotonic_ns":"3000000","observed_at":"2026-01-06T00:00:00.003000Z","operation":{"id":"review.independent","sha256":"06329770a24852eb540c20c6a05542dfa8d694ec16683286792d469f8595df2a","version":"2.0.0"},"outcome":null,"outputs":[{"bytes":"14","fidelity":"original","locator":"objects/ecaa2fbf3d951abf0d625b654364b282b2582d27419039a1d604e5e047223b03","media_type":"text/plain; charset=utf-8","privacy":"private","reason":null,"schema":null,"sha256":"ecaa2fbf3d951abf0d625b654364b282b2582d27419039a1d604e5e047223b03","storage":"cas"}],"phase":"observation","previous_sha256":"62936b9d8589e481bb7b2f45993ffcce1cb0f774e9a74eb4dd4b8c3265008333","procedure":{"id":"review.independent.procedure","sha256":"2ee1735950cb97e7d044137609c0dc38e49bb06d3fbc2bd8d12efb20b6f19a72","version":"2.0.0"},"producer":{"epoch":"epoch-1","id":"fixture-recorder","sequence":"3"},"schema_version":"2.0.0","sequence":"3","sha256":"3896f4a1bbf0caa7ca933bfd32a711fb3bfaf4f36410de2e472ba786f79c4e40","source_time":"2026-01-06T00:00:00.003000Z","transaction_id":null,"witness_ids":[]}
```

</details>

### 7. Telemetry export

**Record 7.1 — Observed start.** Attempt A opens with a monotonic clock reading in the fixture clock domain.

Local payload (JSON string literal):

```json
"Begin capture."
```

<details>
<summary>Full indented record 7.1</summary>

```json
{
  "schema_version": "2.0.0",
  "event_id": "case7.e1",
  "event_type": {
    "id": "operation.start",
    "version": "2.0.0",
    "sha256": "ccb13c851e7cd80c50bb66ac1a2aae6d718364b7f6772f49e257520f097a52e8"
  },
  "sequence": "1",
  "previous_sha256": null,
  "context": {
    "session_id": "20261230-190433-803402-766e-b2ee-721ec459b31b-ChronicleCase7.ai-hitl.collab-0.0.1",
    "run_id": "fixture-run-7",
    "actor_id": "fixture-agent",
    "actor_kind": "agent",
    "subject_refs": [],
    "domain": "chronicle",
    "operation_id": "case7.model.request",
    "attempt_id": "case7.model.request.A",
    "parent_operation_id": null,
    "correlation_id": "case7",
    "causation_ids": [],
    "authorization_ref": "fixture-scope",
    "registry": {
      "id": "fixture.registry",
      "version": "2.0.0",
      "sha256": "55954d0983e066bc86c179a3c0734d223badae61489f920047e122e5d4c097e0"
    },
    "trace": null
  },
  "producer": {
    "id": "fixture-recorder",
    "epoch": "epoch-1",
    "sequence": "1"
  },
  "procedure": {
    "id": "model.request.procedure",
    "version": "2.0.0",
    "sha256": "88070b17f34495c23dab2640866a876765a1631cf0b00f516665b8695b41a390"
  },
  "operation": {
    "id": "model.request",
    "version": "2.0.0",
    "sha256": "e83db50b344893460ac1028018a7ba923ccf9720e6ed78c5691934f3342d3262"
  },
  "phase": "start",
  "outcome": null,
  "item_id": null,
  "observed_at": "2026-01-07T00:00:00.000000Z",
  "source_time": "2026-01-07T00:00:00.000000Z",
  "clock_domain": "fixture-monotonic",
  "monotonic_ns": "0",
  "duration_ns": null,
  "capture": "intercepted",
  "witness_ids": [],
  "inputs": [],
  "outputs": [
    {
      "sha256": "ae3dab23ecf407920f1eb1f049ff00feda3f88d573f2106b199e3f6ac2d47015",
      "bytes": "14",
      "media_type": "text/plain; charset=utf-8",
      "fidelity": "original",
      "privacy": "private",
      "storage": "cas",
      "locator": "objects/ae3dab23ecf407920f1eb1f049ff00feda3f88d573f2106b199e3f6ac2d47015",
      "reason": null,
      "schema": null
    }
  ],
  "error": null,
  "transaction_id": null,
  "limitations": [],
  "sha256": "42043da7f6a923c9f9d3ace1e438055bc57780ca89977b79182cf525a8f6f23b"
}
```

</details>

**Record 7.2 — Observed end.** A closes 543 microseconds later. Export one completed interval of 543000 ns.

Local payload (JSON string literal):

```json
"Capture finished."
```

<details>
<summary>Full indented record 7.2</summary>

```json
{
  "schema_version": "2.0.0",
  "event_id": "case7.e2",
  "event_type": {
    "id": "operation.terminal",
    "version": "2.0.0",
    "sha256": "2a9ce3a91c98c5c2a346c948875ebf22bbd52d4bda1a806348e0236bb79c3af3"
  },
  "sequence": "2",
  "previous_sha256": "42043da7f6a923c9f9d3ace1e438055bc57780ca89977b79182cf525a8f6f23b",
  "context": {
    "session_id": "20261230-190433-803402-766e-b2ee-721ec459b31b-ChronicleCase7.ai-hitl.collab-0.0.1",
    "run_id": "fixture-run-7",
    "actor_id": "fixture-agent",
    "actor_kind": "agent",
    "subject_refs": [],
    "domain": "chronicle",
    "operation_id": "case7.model.request",
    "attempt_id": "case7.model.request.A",
    "parent_operation_id": null,
    "correlation_id": "case7",
    "causation_ids": [
      "case7.e1"
    ],
    "authorization_ref": "fixture-scope",
    "registry": {
      "id": "fixture.registry",
      "version": "2.0.0",
      "sha256": "55954d0983e066bc86c179a3c0734d223badae61489f920047e122e5d4c097e0"
    },
    "trace": null
  },
  "producer": {
    "id": "fixture-recorder",
    "epoch": "epoch-1",
    "sequence": "2"
  },
  "procedure": {
    "id": "model.request.procedure",
    "version": "2.0.0",
    "sha256": "88070b17f34495c23dab2640866a876765a1631cf0b00f516665b8695b41a390"
  },
  "operation": {
    "id": "model.request",
    "version": "2.0.0",
    "sha256": "e83db50b344893460ac1028018a7ba923ccf9720e6ed78c5691934f3342d3262"
  },
  "phase": "terminal",
  "outcome": "succeeded",
  "item_id": null,
  "observed_at": "2026-01-07T00:00:00.000543Z",
  "source_time": "2026-01-07T00:00:00.000543Z",
  "clock_domain": "fixture-monotonic",
  "monotonic_ns": "543000",
  "duration_ns": "543000",
  "capture": "intercepted",
  "witness_ids": [],
  "inputs": [],
  "outputs": [
    {
      "sha256": "3190ba3f0817ca54446310a07eecbd11d452a68d28859c7020b87ce25db43212",
      "bytes": "17",
      "media_type": "text/plain; charset=utf-8",
      "fidelity": "original",
      "privacy": "private",
      "storage": "cas",
      "locator": "objects/3190ba3f0817ca54446310a07eecbd11d452a68d28859c7020b87ce25db43212",
      "reason": null,
      "schema": null
    }
  ],
  "error": null,
  "transaction_id": null,
  "limitations": [],
  "sha256": "7d96d9a4fb9e082022931639a8f3c0b34c9c439a185531e38707adfa92448ed6"
}
```

</details>

**Record 7.3 — Unfinished start.** B starts without an end. Re-exporting the journal must preserve this unknown duration and the original event count.

Local payload (JSON string literal):

```json
"Begin next capture."
```

<details>
<summary>Full indented record 7.3</summary>

```json
{
  "schema_version": "2.0.0",
  "event_id": "case7.e3",
  "event_type": {
    "id": "operation.start",
    "version": "2.0.0",
    "sha256": "ccb13c851e7cd80c50bb66ac1a2aae6d718364b7f6772f49e257520f097a52e8"
  },
  "sequence": "3",
  "previous_sha256": "7d96d9a4fb9e082022931639a8f3c0b34c9c439a185531e38707adfa92448ed6",
  "context": {
    "session_id": "20261230-190433-803402-766e-b2ee-721ec459b31b-ChronicleCase7.ai-hitl.collab-0.0.1",
    "run_id": "fixture-run-7",
    "actor_id": "fixture-agent",
    "actor_kind": "agent",
    "subject_refs": [],
    "domain": "chronicle",
    "operation_id": "case7.model.request",
    "attempt_id": "case7.model.request.B",
    "parent_operation_id": null,
    "correlation_id": "case7",
    "causation_ids": [],
    "authorization_ref": "fixture-scope",
    "registry": {
      "id": "fixture.registry",
      "version": "2.0.0",
      "sha256": "55954d0983e066bc86c179a3c0734d223badae61489f920047e122e5d4c097e0"
    },
    "trace": null
  },
  "producer": {
    "id": "fixture-recorder",
    "epoch": "epoch-1",
    "sequence": "3"
  },
  "procedure": {
    "id": "model.request.procedure",
    "version": "2.0.0",
    "sha256": "88070b17f34495c23dab2640866a876765a1631cf0b00f516665b8695b41a390"
  },
  "operation": {
    "id": "model.request",
    "version": "2.0.0",
    "sha256": "e83db50b344893460ac1028018a7ba923ccf9720e6ed78c5691934f3342d3262"
  },
  "phase": "start",
  "outcome": null,
  "item_id": null,
  "observed_at": "2026-01-07T00:00:00.000650Z",
  "source_time": "2026-01-07T00:00:00.000650Z",
  "clock_domain": "fixture-monotonic",
  "monotonic_ns": "650000",
  "duration_ns": null,
  "capture": "intercepted",
  "witness_ids": [],
  "inputs": [],
  "outputs": [
    {
      "sha256": "5d18af35200c2575a17dd08738885213eedce712ea97d1eb1a338b421d58d8ac",
      "bytes": "19",
      "media_type": "text/plain; charset=utf-8",
      "fidelity": "original",
      "privacy": "private",
      "storage": "cas",
      "locator": "objects/5d18af35200c2575a17dd08738885213eedce712ea97d1eb1a338b421d58d8ac",
      "reason": null,
      "schema": null
    }
  ],
  "error": null,
  "transaction_id": null,
  "limitations": [],
  "sha256": "890a0bee109f7ffb0bc54739d4429d7a8f6b007652358dc6f3576bad6e585b5d"
}
```

</details>

<details>
<summary>Copy as JSONL — 3 records</summary>

```jsonl
{"capture":"intercepted","clock_domain":"fixture-monotonic","context":{"actor_id":"fixture-agent","actor_kind":"agent","attempt_id":"case7.model.request.A","authorization_ref":"fixture-scope","causation_ids":[],"correlation_id":"case7","domain":"chronicle","operation_id":"case7.model.request","parent_operation_id":null,"registry":{"id":"fixture.registry","sha256":"55954d0983e066bc86c179a3c0734d223badae61489f920047e122e5d4c097e0","version":"2.0.0"},"run_id":"fixture-run-7","session_id":"20261230-190433-803402-766e-b2ee-721ec459b31b-ChronicleCase7.ai-hitl.collab-0.0.1","subject_refs":[],"trace":null},"duration_ns":null,"error":null,"event_id":"case7.e1","event_type":{"id":"operation.start","sha256":"ccb13c851e7cd80c50bb66ac1a2aae6d718364b7f6772f49e257520f097a52e8","version":"2.0.0"},"inputs":[],"item_id":null,"limitations":[],"monotonic_ns":"0","observed_at":"2026-01-07T00:00:00.000000Z","operation":{"id":"model.request","sha256":"e83db50b344893460ac1028018a7ba923ccf9720e6ed78c5691934f3342d3262","version":"2.0.0"},"outcome":null,"outputs":[{"bytes":"14","fidelity":"original","locator":"objects/ae3dab23ecf407920f1eb1f049ff00feda3f88d573f2106b199e3f6ac2d47015","media_type":"text/plain; charset=utf-8","privacy":"private","reason":null,"schema":null,"sha256":"ae3dab23ecf407920f1eb1f049ff00feda3f88d573f2106b199e3f6ac2d47015","storage":"cas"}],"phase":"start","previous_sha256":null,"procedure":{"id":"model.request.procedure","sha256":"88070b17f34495c23dab2640866a876765a1631cf0b00f516665b8695b41a390","version":"2.0.0"},"producer":{"epoch":"epoch-1","id":"fixture-recorder","sequence":"1"},"schema_version":"2.0.0","sequence":"1","sha256":"42043da7f6a923c9f9d3ace1e438055bc57780ca89977b79182cf525a8f6f23b","source_time":"2026-01-07T00:00:00.000000Z","transaction_id":null,"witness_ids":[]}
{"capture":"intercepted","clock_domain":"fixture-monotonic","context":{"actor_id":"fixture-agent","actor_kind":"agent","attempt_id":"case7.model.request.A","authorization_ref":"fixture-scope","causation_ids":["case7.e1"],"correlation_id":"case7","domain":"chronicle","operation_id":"case7.model.request","parent_operation_id":null,"registry":{"id":"fixture.registry","sha256":"55954d0983e066bc86c179a3c0734d223badae61489f920047e122e5d4c097e0","version":"2.0.0"},"run_id":"fixture-run-7","session_id":"20261230-190433-803402-766e-b2ee-721ec459b31b-ChronicleCase7.ai-hitl.collab-0.0.1","subject_refs":[],"trace":null},"duration_ns":"543000","error":null,"event_id":"case7.e2","event_type":{"id":"operation.terminal","sha256":"2a9ce3a91c98c5c2a346c948875ebf22bbd52d4bda1a806348e0236bb79c3af3","version":"2.0.0"},"inputs":[],"item_id":null,"limitations":[],"monotonic_ns":"543000","observed_at":"2026-01-07T00:00:00.000543Z","operation":{"id":"model.request","sha256":"e83db50b344893460ac1028018a7ba923ccf9720e6ed78c5691934f3342d3262","version":"2.0.0"},"outcome":"succeeded","outputs":[{"bytes":"17","fidelity":"original","locator":"objects/3190ba3f0817ca54446310a07eecbd11d452a68d28859c7020b87ce25db43212","media_type":"text/plain; charset=utf-8","privacy":"private","reason":null,"schema":null,"sha256":"3190ba3f0817ca54446310a07eecbd11d452a68d28859c7020b87ce25db43212","storage":"cas"}],"phase":"terminal","previous_sha256":"42043da7f6a923c9f9d3ace1e438055bc57780ca89977b79182cf525a8f6f23b","procedure":{"id":"model.request.procedure","sha256":"88070b17f34495c23dab2640866a876765a1631cf0b00f516665b8695b41a390","version":"2.0.0"},"producer":{"epoch":"epoch-1","id":"fixture-recorder","sequence":"2"},"schema_version":"2.0.0","sequence":"2","sha256":"7d96d9a4fb9e082022931639a8f3c0b34c9c439a185531e38707adfa92448ed6","source_time":"2026-01-07T00:00:00.000543Z","transaction_id":null,"witness_ids":[]}
{"capture":"intercepted","clock_domain":"fixture-monotonic","context":{"actor_id":"fixture-agent","actor_kind":"agent","attempt_id":"case7.model.request.B","authorization_ref":"fixture-scope","causation_ids":[],"correlation_id":"case7","domain":"chronicle","operation_id":"case7.model.request","parent_operation_id":null,"registry":{"id":"fixture.registry","sha256":"55954d0983e066bc86c179a3c0734d223badae61489f920047e122e5d4c097e0","version":"2.0.0"},"run_id":"fixture-run-7","session_id":"20261230-190433-803402-766e-b2ee-721ec459b31b-ChronicleCase7.ai-hitl.collab-0.0.1","subject_refs":[],"trace":null},"duration_ns":null,"error":null,"event_id":"case7.e3","event_type":{"id":"operation.start","sha256":"ccb13c851e7cd80c50bb66ac1a2aae6d718364b7f6772f49e257520f097a52e8","version":"2.0.0"},"inputs":[],"item_id":null,"limitations":[],"monotonic_ns":"650000","observed_at":"2026-01-07T00:00:00.000650Z","operation":{"id":"model.request","sha256":"e83db50b344893460ac1028018a7ba923ccf9720e6ed78c5691934f3342d3262","version":"2.0.0"},"outcome":null,"outputs":[{"bytes":"19","fidelity":"original","locator":"objects/5d18af35200c2575a17dd08738885213eedce712ea97d1eb1a338b421d58d8ac","media_type":"text/plain; charset=utf-8","privacy":"private","reason":null,"schema":null,"sha256":"5d18af35200c2575a17dd08738885213eedce712ea97d1eb1a338b421d58d8ac","storage":"cas"}],"phase":"start","previous_sha256":"7d96d9a4fb9e082022931639a8f3c0b34c9c439a185531e38707adfa92448ed6","procedure":{"id":"model.request.procedure","sha256":"88070b17f34495c23dab2640866a876765a1631cf0b00f516665b8695b41a390","version":"2.0.0"},"producer":{"epoch":"epoch-1","id":"fixture-recorder","sequence":"3"},"schema_version":"2.0.0","sequence":"3","sha256":"890a0bee109f7ffb0bc54739d4429d7a8f6b007652358dc6f3576bad6e585b5d","source_time":"2026-01-07T00:00:00.000650Z","transaction_id":null,"witness_ids":[]}
```

</details>

### 8. Offline copy and missing content

**Record 8.1 — Local dialogue.** This exact reply is a required content object. Remove its locator only in the damaged-copy test.

Local payload (JSON string literal):

```json
"The review is complete."
```

<details>
<summary>Full indented record 8.1</summary>

```json
{
  "schema_version": "2.0.0",
  "event_id": "case8.e1",
  "event_type": {
    "id": "domain.observation",
    "version": "2.0.0",
    "sha256": "e5e6d622aacbf27163d1b795ddbf73f654229e6caf01a0c99e788389e192fc7f"
  },
  "sequence": "1",
  "previous_sha256": null,
  "context": {
    "session_id": "20261230-190433-812863-7dce-acf2-5a0ce502e059-ChronicleCase8.ai-hitl.collab-0.0.1",
    "run_id": "fixture-run-8",
    "actor_id": "fixture-agent",
    "actor_kind": "agent",
    "subject_refs": [],
    "domain": "chronicle",
    "operation_id": "case8.model.request",
    "attempt_id": "case8.model.request.event1",
    "parent_operation_id": null,
    "correlation_id": "case8",
    "causation_ids": [],
    "authorization_ref": "fixture-scope",
    "registry": {
      "id": "fixture.registry",
      "version": "2.0.0",
      "sha256": "55954d0983e066bc86c179a3c0734d223badae61489f920047e122e5d4c097e0"
    },
    "trace": null
  },
  "producer": {
    "id": "fixture-recorder",
    "epoch": "epoch-1",
    "sequence": "1"
  },
  "procedure": {
    "id": "model.request.procedure",
    "version": "2.0.0",
    "sha256": "88070b17f34495c23dab2640866a876765a1631cf0b00f516665b8695b41a390"
  },
  "operation": {
    "id": "model.request",
    "version": "2.0.0",
    "sha256": "e83db50b344893460ac1028018a7ba923ccf9720e6ed78c5691934f3342d3262"
  },
  "phase": "observation",
  "outcome": null,
  "item_id": null,
  "observed_at": "2026-01-08T00:00:00.001000Z",
  "source_time": "2026-01-08T00:00:00.001000Z",
  "clock_domain": "fixture-monotonic",
  "monotonic_ns": "1000000",
  "duration_ns": null,
  "capture": "intercepted",
  "witness_ids": [],
  "inputs": [],
  "outputs": [
    {
      "sha256": "c5b6ffee9a515dd0efd22f80c704231f7839af8ef3e2b3ea6856aaeb906f606d",
      "bytes": "23",
      "media_type": "text/plain; charset=utf-8",
      "fidelity": "original",
      "privacy": "private",
      "storage": "cas",
      "locator": "objects/c5b6ffee9a515dd0efd22f80c704231f7839af8ef3e2b3ea6856aaeb906f606d",
      "reason": null,
      "schema": null
    }
  ],
  "error": null,
  "transaction_id": null,
  "limitations": [],
  "sha256": "053da02ada15bcb7dba2dddbbd556e8c782cb1a831632d112ac19ce4ca0934f0"
}
```

</details>

**Record 8.2 — Human closure.** The human explicitly closes the Chronicle, supplies a conclusion and identifies one unresolved item.

Local payload (JSON string literal):

```json
"Close: reviewed. Conclusion: fit accepted. Unresolved: live export."
```

<details>
<summary>Full indented record 8.2</summary>

```json
{
  "schema_version": "2.0.0",
  "event_id": "case8.e2",
  "event_type": {
    "id": "domain.observation",
    "version": "2.0.0",
    "sha256": "e5e6d622aacbf27163d1b795ddbf73f654229e6caf01a0c99e788389e192fc7f"
  },
  "sequence": "2",
  "previous_sha256": "053da02ada15bcb7dba2dddbbd556e8c782cb1a831632d112ac19ce4ca0934f0",
  "context": {
    "session_id": "20261230-190433-812863-7dce-acf2-5a0ce502e059-ChronicleCase8.ai-hitl.collab-0.0.1",
    "run_id": "fixture-run-8",
    "actor_id": "fixture-human",
    "actor_kind": "human",
    "subject_refs": [],
    "domain": "chronicle",
    "operation_id": "case8.human.decide",
    "attempt_id": "case8.human.decide.event2",
    "parent_operation_id": null,
    "correlation_id": "case8",
    "causation_ids": [
      "case8.e1"
    ],
    "authorization_ref": "fixture-scope",
    "registry": {
      "id": "fixture.registry",
      "version": "2.0.0",
      "sha256": "55954d0983e066bc86c179a3c0734d223badae61489f920047e122e5d4c097e0"
    },
    "trace": null
  },
  "producer": {
    "id": "fixture-recorder",
    "epoch": "epoch-1",
    "sequence": "2"
  },
  "procedure": {
    "id": "human.decide.procedure",
    "version": "2.0.0",
    "sha256": "38c354050a97fc81caaa89a4a11df4c24b6b9b4ec0ad55eb4532eec9fd32d057"
  },
  "operation": {
    "id": "human.decide",
    "version": "2.0.0",
    "sha256": "f4c618ca7f8f9e412563c09c940776cc459be7411372093ddcef1afbe0b2338a"
  },
  "phase": "observation",
  "outcome": null,
  "item_id": null,
  "observed_at": "2026-01-08T00:00:00.002000Z",
  "source_time": "2026-01-08T00:00:00.002000Z",
  "clock_domain": "fixture-monotonic",
  "monotonic_ns": "2000000",
  "duration_ns": null,
  "capture": "intercepted",
  "witness_ids": [],
  "inputs": [],
  "outputs": [
    {
      "sha256": "4b3d382837ff04e114f09925efeec0ec46ea207a0afebc9d36bb7ab94429e163",
      "bytes": "67",
      "media_type": "text/plain; charset=utf-8",
      "fidelity": "original",
      "privacy": "private",
      "storage": "cas",
      "locator": "objects/4b3d382837ff04e114f09925efeec0ec46ea207a0afebc9d36bb7ab94429e163",
      "reason": null,
      "schema": null
    }
  ],
  "error": null,
  "transaction_id": null,
  "limitations": [],
  "sha256": "df0a20295850bcbdf8a5d02b99b1952f9f73c62d1156040378a04a18718b958f"
}
```

</details>

**Record 8.3 — Closure recorded.** Replay through line 3 should yield CLOSED from the decision on line 2. Missing line 1 content must identify the affected event.

Local payload (JSON string literal):

```json
"Closure recorded."
```

<details>
<summary>Full indented record 8.3</summary>

```json
{
  "schema_version": "2.0.0",
  "event_id": "case8.e3",
  "event_type": {
    "id": "domain.observation",
    "version": "2.0.0",
    "sha256": "e5e6d622aacbf27163d1b795ddbf73f654229e6caf01a0c99e788389e192fc7f"
  },
  "sequence": "3",
  "previous_sha256": "df0a20295850bcbdf8a5d02b99b1952f9f73c62d1156040378a04a18718b958f",
  "context": {
    "session_id": "20261230-190433-812863-7dce-acf2-5a0ce502e059-ChronicleCase8.ai-hitl.collab-0.0.1",
    "run_id": "fixture-run-8",
    "actor_id": "fixture-tool",
    "actor_kind": "tool",
    "subject_refs": [],
    "domain": "chronicle",
    "operation_id": "case8.state.replay",
    "attempt_id": "case8.state.replay.event3",
    "parent_operation_id": null,
    "correlation_id": "case8",
    "causation_ids": [
      "case8.e2"
    ],
    "authorization_ref": "fixture-scope",
    "registry": {
      "id": "fixture.registry",
      "version": "2.0.0",
      "sha256": "55954d0983e066bc86c179a3c0734d223badae61489f920047e122e5d4c097e0"
    },
    "trace": null
  },
  "producer": {
    "id": "fixture-recorder",
    "epoch": "epoch-1",
    "sequence": "3"
  },
  "procedure": {
    "id": "state.replay.procedure",
    "version": "2.0.0",
    "sha256": "ac15617589ac48be33fa3deeb2bbf96d31032296195d2dd40685443f2b7ffb3e"
  },
  "operation": {
    "id": "state.replay",
    "version": "2.0.0",
    "sha256": "af6f25f1a48ce97a823ced7590f9f4b452afc78fa6160a4798877625f743246b"
  },
  "phase": "observation",
  "outcome": null,
  "item_id": null,
  "observed_at": "2026-01-08T00:00:00.003000Z",
  "source_time": "2026-01-08T00:00:00.003000Z",
  "clock_domain": "fixture-monotonic",
  "monotonic_ns": "3000000",
  "duration_ns": null,
  "capture": "intercepted",
  "witness_ids": [],
  "inputs": [],
  "outputs": [
    {
      "sha256": "bfc1fc8bbb17fa253589dc6ad73eb1630de8469799d2fd73f142870cc8db22f8",
      "bytes": "17",
      "media_type": "text/plain; charset=utf-8",
      "fidelity": "original",
      "privacy": "private",
      "storage": "cas",
      "locator": "objects/bfc1fc8bbb17fa253589dc6ad73eb1630de8469799d2fd73f142870cc8db22f8",
      "reason": null,
      "schema": null
    }
  ],
  "error": null,
  "transaction_id": null,
  "limitations": [],
  "sha256": "9df894fdac071ba3baae594670fc9a7200d352cc98dc7f3096324d89af3e1baf"
}
```

</details>

<details>
<summary>Copy as JSONL — 3 records</summary>

```jsonl
{"capture":"intercepted","clock_domain":"fixture-monotonic","context":{"actor_id":"fixture-agent","actor_kind":"agent","attempt_id":"case8.model.request.event1","authorization_ref":"fixture-scope","causation_ids":[],"correlation_id":"case8","domain":"chronicle","operation_id":"case8.model.request","parent_operation_id":null,"registry":{"id":"fixture.registry","sha256":"55954d0983e066bc86c179a3c0734d223badae61489f920047e122e5d4c097e0","version":"2.0.0"},"run_id":"fixture-run-8","session_id":"20261230-190433-812863-7dce-acf2-5a0ce502e059-ChronicleCase8.ai-hitl.collab-0.0.1","subject_refs":[],"trace":null},"duration_ns":null,"error":null,"event_id":"case8.e1","event_type":{"id":"domain.observation","sha256":"e5e6d622aacbf27163d1b795ddbf73f654229e6caf01a0c99e788389e192fc7f","version":"2.0.0"},"inputs":[],"item_id":null,"limitations":[],"monotonic_ns":"1000000","observed_at":"2026-01-08T00:00:00.001000Z","operation":{"id":"model.request","sha256":"e83db50b344893460ac1028018a7ba923ccf9720e6ed78c5691934f3342d3262","version":"2.0.0"},"outcome":null,"outputs":[{"bytes":"23","fidelity":"original","locator":"objects/c5b6ffee9a515dd0efd22f80c704231f7839af8ef3e2b3ea6856aaeb906f606d","media_type":"text/plain; charset=utf-8","privacy":"private","reason":null,"schema":null,"sha256":"c5b6ffee9a515dd0efd22f80c704231f7839af8ef3e2b3ea6856aaeb906f606d","storage":"cas"}],"phase":"observation","previous_sha256":null,"procedure":{"id":"model.request.procedure","sha256":"88070b17f34495c23dab2640866a876765a1631cf0b00f516665b8695b41a390","version":"2.0.0"},"producer":{"epoch":"epoch-1","id":"fixture-recorder","sequence":"1"},"schema_version":"2.0.0","sequence":"1","sha256":"053da02ada15bcb7dba2dddbbd556e8c782cb1a831632d112ac19ce4ca0934f0","source_time":"2026-01-08T00:00:00.001000Z","transaction_id":null,"witness_ids":[]}
{"capture":"intercepted","clock_domain":"fixture-monotonic","context":{"actor_id":"fixture-human","actor_kind":"human","attempt_id":"case8.human.decide.event2","authorization_ref":"fixture-scope","causation_ids":["case8.e1"],"correlation_id":"case8","domain":"chronicle","operation_id":"case8.human.decide","parent_operation_id":null,"registry":{"id":"fixture.registry","sha256":"55954d0983e066bc86c179a3c0734d223badae61489f920047e122e5d4c097e0","version":"2.0.0"},"run_id":"fixture-run-8","session_id":"20261230-190433-812863-7dce-acf2-5a0ce502e059-ChronicleCase8.ai-hitl.collab-0.0.1","subject_refs":[],"trace":null},"duration_ns":null,"error":null,"event_id":"case8.e2","event_type":{"id":"domain.observation","sha256":"e5e6d622aacbf27163d1b795ddbf73f654229e6caf01a0c99e788389e192fc7f","version":"2.0.0"},"inputs":[],"item_id":null,"limitations":[],"monotonic_ns":"2000000","observed_at":"2026-01-08T00:00:00.002000Z","operation":{"id":"human.decide","sha256":"f4c618ca7f8f9e412563c09c940776cc459be7411372093ddcef1afbe0b2338a","version":"2.0.0"},"outcome":null,"outputs":[{"bytes":"67","fidelity":"original","locator":"objects/4b3d382837ff04e114f09925efeec0ec46ea207a0afebc9d36bb7ab94429e163","media_type":"text/plain; charset=utf-8","privacy":"private","reason":null,"schema":null,"sha256":"4b3d382837ff04e114f09925efeec0ec46ea207a0afebc9d36bb7ab94429e163","storage":"cas"}],"phase":"observation","previous_sha256":"053da02ada15bcb7dba2dddbbd556e8c782cb1a831632d112ac19ce4ca0934f0","procedure":{"id":"human.decide.procedure","sha256":"38c354050a97fc81caaa89a4a11df4c24b6b9b4ec0ad55eb4532eec9fd32d057","version":"2.0.0"},"producer":{"epoch":"epoch-1","id":"fixture-recorder","sequence":"2"},"schema_version":"2.0.0","sequence":"2","sha256":"df0a20295850bcbdf8a5d02b99b1952f9f73c62d1156040378a04a18718b958f","source_time":"2026-01-08T00:00:00.002000Z","transaction_id":null,"witness_ids":[]}
{"capture":"intercepted","clock_domain":"fixture-monotonic","context":{"actor_id":"fixture-tool","actor_kind":"tool","attempt_id":"case8.state.replay.event3","authorization_ref":"fixture-scope","causation_ids":["case8.e2"],"correlation_id":"case8","domain":"chronicle","operation_id":"case8.state.replay","parent_operation_id":null,"registry":{"id":"fixture.registry","sha256":"55954d0983e066bc86c179a3c0734d223badae61489f920047e122e5d4c097e0","version":"2.0.0"},"run_id":"fixture-run-8","session_id":"20261230-190433-812863-7dce-acf2-5a0ce502e059-ChronicleCase8.ai-hitl.collab-0.0.1","subject_refs":[],"trace":null},"duration_ns":null,"error":null,"event_id":"case8.e3","event_type":{"id":"domain.observation","sha256":"e5e6d622aacbf27163d1b795ddbf73f654229e6caf01a0c99e788389e192fc7f","version":"2.0.0"},"inputs":[],"item_id":null,"limitations":[],"monotonic_ns":"3000000","observed_at":"2026-01-08T00:00:00.003000Z","operation":{"id":"state.replay","sha256":"af6f25f1a48ce97a823ced7590f9f4b452afc78fa6160a4798877625f743246b","version":"2.0.0"},"outcome":null,"outputs":[{"bytes":"17","fidelity":"original","locator":"objects/bfc1fc8bbb17fa253589dc6ad73eb1630de8469799d2fd73f142870cc8db22f8","media_type":"text/plain; charset=utf-8","privacy":"private","reason":null,"schema":null,"sha256":"bfc1fc8bbb17fa253589dc6ad73eb1630de8469799d2fd73f142870cc8db22f8","storage":"cas"}],"phase":"observation","previous_sha256":"df0a20295850bcbdf8a5d02b99b1952f9f73c62d1156040378a04a18718b958f","procedure":{"id":"state.replay.procedure","sha256":"ac15617589ac48be33fa3deeb2bbf96d31032296195d2dd40685443f2b7ffb3e","version":"2.0.0"},"producer":{"epoch":"epoch-1","id":"fixture-recorder","sequence":"3"},"schema_version":"2.0.0","sequence":"3","sha256":"9df894fdac071ba3baae594670fc9a7200d352cc98dc7f3096324d89af3e1baf","source_time":"2026-01-08T00:00:00.003000Z","transaction_id":null,"witness_ids":[]}
```

</details>

### 9. Cancellation after work begins

**Record 9.1 — Work starts.** A specialist begins the authorized review. A later stop request cannot erase this start.

Local payload (JSON string literal):

```json
"Review started."
```

<details>
<summary>Full indented record 9.1</summary>

```json
{
  "schema_version": "2.0.0",
  "event_id": "case9.e1",
  "event_type": {
    "id": "operation.start",
    "version": "2.0.0",
    "sha256": "ccb13c851e7cd80c50bb66ac1a2aae6d718364b7f6772f49e257520f097a52e8"
  },
  "sequence": "1",
  "previous_sha256": null,
  "context": {
    "session_id": "20261230-190433-819828-7d3f-9548-8fa82614af0c-ChronicleCase9.ai-hitl.collab-0.0.1",
    "run_id": "fixture-run-9",
    "actor_id": "fixture-service",
    "actor_kind": "service",
    "subject_refs": [],
    "domain": "chronicle",
    "operation_id": "case9.agent.dispatch",
    "attempt_id": "case9.agent.dispatch.A",
    "parent_operation_id": null,
    "correlation_id": "case9",
    "causation_ids": [],
    "authorization_ref": "fixture-scope",
    "registry": {
      "id": "fixture.registry",
      "version": "2.0.0",
      "sha256": "55954d0983e066bc86c179a3c0734d223badae61489f920047e122e5d4c097e0"
    },
    "trace": null
  },
  "producer": {
    "id": "fixture-recorder",
    "epoch": "epoch-1",
    "sequence": "1"
  },
  "procedure": {
    "id": "agent.dispatch.procedure",
    "version": "2.0.0",
    "sha256": "1cf24a3eb6b4f2c7acd7141173eed7badf43918f91f7e922debb5d6e67061a8b"
  },
  "operation": {
    "id": "agent.dispatch",
    "version": "2.0.0",
    "sha256": "ba280a4f8ffcda1afe4efdcf9bc288873c9c7cfdfba678990b726dc684e3e7af"
  },
  "phase": "start",
  "outcome": null,
  "item_id": null,
  "observed_at": "2026-01-09T00:00:00.001000Z",
  "source_time": "2026-01-09T00:00:00.001000Z",
  "clock_domain": "fixture-monotonic",
  "monotonic_ns": "1000000",
  "duration_ns": null,
  "capture": "intercepted",
  "witness_ids": [],
  "inputs": [],
  "outputs": [
    {
      "sha256": "8b8e06ff3f4d1d15cae63a030cd13cae14df0b407e5035552462f50cc4e8a33b",
      "bytes": "15",
      "media_type": "text/plain; charset=utf-8",
      "fidelity": "original",
      "privacy": "private",
      "storage": "cas",
      "locator": "objects/8b8e06ff3f4d1d15cae63a030cd13cae14df0b407e5035552462f50cc4e8a33b",
      "reason": null,
      "schema": null
    }
  ],
  "error": null,
  "transaction_id": null,
  "limitations": [],
  "sha256": "977881e94841be2fcf7112a948ea2ee53e2ddc8ae2217dcc5e1a513cca766f01"
}
```

</details>

**Record 9.2 — Stop requested.** The human requests a stop. At this point cancellation is requested and execution status is still open.

Local payload (JSON string literal):

```json
"Stop the review."
```

<details>
<summary>Full indented record 9.2</summary>

```json
{
  "schema_version": "2.0.0",
  "event_id": "case9.e2",
  "event_type": {
    "id": "domain.observation",
    "version": "2.0.0",
    "sha256": "e5e6d622aacbf27163d1b795ddbf73f654229e6caf01a0c99e788389e192fc7f"
  },
  "sequence": "2",
  "previous_sha256": "977881e94841be2fcf7112a948ea2ee53e2ddc8ae2217dcc5e1a513cca766f01",
  "context": {
    "session_id": "20261230-190433-819828-7d3f-9548-8fa82614af0c-ChronicleCase9.ai-hitl.collab-0.0.1",
    "run_id": "fixture-run-9",
    "actor_id": "fixture-human",
    "actor_kind": "human",
    "subject_refs": [],
    "domain": "chronicle",
    "operation_id": "case9.human.decide",
    "attempt_id": "case9.human.decide.event2",
    "parent_operation_id": null,
    "correlation_id": "case9",
    "causation_ids": [
      "case9.e1"
    ],
    "authorization_ref": "fixture-scope",
    "registry": {
      "id": "fixture.registry",
      "version": "2.0.0",
      "sha256": "55954d0983e066bc86c179a3c0734d223badae61489f920047e122e5d4c097e0"
    },
    "trace": null
  },
  "producer": {
    "id": "fixture-recorder",
    "epoch": "epoch-1",
    "sequence": "2"
  },
  "procedure": {
    "id": "human.decide.procedure",
    "version": "2.0.0",
    "sha256": "38c354050a97fc81caaa89a4a11df4c24b6b9b4ec0ad55eb4532eec9fd32d057"
  },
  "operation": {
    "id": "human.decide",
    "version": "2.0.0",
    "sha256": "f4c618ca7f8f9e412563c09c940776cc459be7411372093ddcef1afbe0b2338a"
  },
  "phase": "observation",
  "outcome": null,
  "item_id": null,
  "observed_at": "2026-01-09T00:00:00.002000Z",
  "source_time": "2026-01-09T00:00:00.002000Z",
  "clock_domain": "fixture-monotonic",
  "monotonic_ns": "2000000",
  "duration_ns": null,
  "capture": "intercepted",
  "witness_ids": [],
  "inputs": [],
  "outputs": [
    {
      "sha256": "482652a3fb8d52cfe17bf52c0c02d3f9ed8d8cfd66a6b5289db261814ca7ddf6",
      "bytes": "16",
      "media_type": "text/plain; charset=utf-8",
      "fidelity": "original",
      "privacy": "private",
      "storage": "cas",
      "locator": "objects/482652a3fb8d52cfe17bf52c0c02d3f9ed8d8cfd66a6b5289db261814ca7ddf6",
      "reason": null,
      "schema": null
    }
  ],
  "error": null,
  "transaction_id": null,
  "limitations": [],
  "sha256": "e5d35e5d782d8dbeb6b5c3d45fcff57b3c9aca9913c2d9d1daa8723ee939f988"
}
```

</details>

**Record 9.3 — Cancellation acknowledged.** The dispatcher reports cancellation for A. A cancelled attempt does not imply the conversation itself is closed.

Local payload (JSON string literal):

```json
"Worker acknowledged stop."
```

<details>
<summary>Full indented record 9.3</summary>

```json
{
  "schema_version": "2.0.0",
  "event_id": "case9.e3",
  "event_type": {
    "id": "operation.terminal",
    "version": "2.0.0",
    "sha256": "2a9ce3a91c98c5c2a346c948875ebf22bbd52d4bda1a806348e0236bb79c3af3"
  },
  "sequence": "3",
  "previous_sha256": "e5d35e5d782d8dbeb6b5c3d45fcff57b3c9aca9913c2d9d1daa8723ee939f988",
  "context": {
    "session_id": "20261230-190433-819828-7d3f-9548-8fa82614af0c-ChronicleCase9.ai-hitl.collab-0.0.1",
    "run_id": "fixture-run-9",
    "actor_id": "fixture-service",
    "actor_kind": "service",
    "subject_refs": [],
    "domain": "chronicle",
    "operation_id": "case9.agent.dispatch",
    "attempt_id": "case9.agent.dispatch.A",
    "parent_operation_id": null,
    "correlation_id": "case9",
    "causation_ids": [
      "case9.e1",
      "case9.e2"
    ],
    "authorization_ref": "fixture-scope",
    "registry": {
      "id": "fixture.registry",
      "version": "2.0.0",
      "sha256": "55954d0983e066bc86c179a3c0734d223badae61489f920047e122e5d4c097e0"
    },
    "trace": null
  },
  "producer": {
    "id": "fixture-recorder",
    "epoch": "epoch-1",
    "sequence": "3"
  },
  "procedure": {
    "id": "agent.dispatch.procedure",
    "version": "2.0.0",
    "sha256": "1cf24a3eb6b4f2c7acd7141173eed7badf43918f91f7e922debb5d6e67061a8b"
  },
  "operation": {
    "id": "agent.dispatch",
    "version": "2.0.0",
    "sha256": "ba280a4f8ffcda1afe4efdcf9bc288873c9c7cfdfba678990b726dc684e3e7af"
  },
  "phase": "terminal",
  "outcome": "cancelled",
  "item_id": null,
  "observed_at": "2026-01-09T00:00:00.003000Z",
  "source_time": "2026-01-09T00:00:00.003000Z",
  "clock_domain": "fixture-monotonic",
  "monotonic_ns": "3000000",
  "duration_ns": null,
  "capture": "intercepted",
  "witness_ids": [],
  "inputs": [],
  "outputs": [
    {
      "sha256": "2f9d4223a153b600d36cf17add114996baaec34c6d49dc5a27c856abff541c21",
      "bytes": "25",
      "media_type": "text/plain; charset=utf-8",
      "fidelity": "original",
      "privacy": "private",
      "storage": "cas",
      "locator": "objects/2f9d4223a153b600d36cf17add114996baaec34c6d49dc5a27c856abff541c21",
      "reason": null,
      "schema": null
    }
  ],
  "error": null,
  "transaction_id": null,
  "limitations": [],
  "sha256": "0eb34569409ca5fe63cc1098cee0e835aa5e6453de4eb5bf1c83c71cfc6b1879"
}
```

</details>

<details>
<summary>Copy as JSONL — 3 records</summary>

```jsonl
{"capture":"intercepted","clock_domain":"fixture-monotonic","context":{"actor_id":"fixture-service","actor_kind":"service","attempt_id":"case9.agent.dispatch.A","authorization_ref":"fixture-scope","causation_ids":[],"correlation_id":"case9","domain":"chronicle","operation_id":"case9.agent.dispatch","parent_operation_id":null,"registry":{"id":"fixture.registry","sha256":"55954d0983e066bc86c179a3c0734d223badae61489f920047e122e5d4c097e0","version":"2.0.0"},"run_id":"fixture-run-9","session_id":"20261230-190433-819828-7d3f-9548-8fa82614af0c-ChronicleCase9.ai-hitl.collab-0.0.1","subject_refs":[],"trace":null},"duration_ns":null,"error":null,"event_id":"case9.e1","event_type":{"id":"operation.start","sha256":"ccb13c851e7cd80c50bb66ac1a2aae6d718364b7f6772f49e257520f097a52e8","version":"2.0.0"},"inputs":[],"item_id":null,"limitations":[],"monotonic_ns":"1000000","observed_at":"2026-01-09T00:00:00.001000Z","operation":{"id":"agent.dispatch","sha256":"ba280a4f8ffcda1afe4efdcf9bc288873c9c7cfdfba678990b726dc684e3e7af","version":"2.0.0"},"outcome":null,"outputs":[{"bytes":"15","fidelity":"original","locator":"objects/8b8e06ff3f4d1d15cae63a030cd13cae14df0b407e5035552462f50cc4e8a33b","media_type":"text/plain; charset=utf-8","privacy":"private","reason":null,"schema":null,"sha256":"8b8e06ff3f4d1d15cae63a030cd13cae14df0b407e5035552462f50cc4e8a33b","storage":"cas"}],"phase":"start","previous_sha256":null,"procedure":{"id":"agent.dispatch.procedure","sha256":"1cf24a3eb6b4f2c7acd7141173eed7badf43918f91f7e922debb5d6e67061a8b","version":"2.0.0"},"producer":{"epoch":"epoch-1","id":"fixture-recorder","sequence":"1"},"schema_version":"2.0.0","sequence":"1","sha256":"977881e94841be2fcf7112a948ea2ee53e2ddc8ae2217dcc5e1a513cca766f01","source_time":"2026-01-09T00:00:00.001000Z","transaction_id":null,"witness_ids":[]}
{"capture":"intercepted","clock_domain":"fixture-monotonic","context":{"actor_id":"fixture-human","actor_kind":"human","attempt_id":"case9.human.decide.event2","authorization_ref":"fixture-scope","causation_ids":["case9.e1"],"correlation_id":"case9","domain":"chronicle","operation_id":"case9.human.decide","parent_operation_id":null,"registry":{"id":"fixture.registry","sha256":"55954d0983e066bc86c179a3c0734d223badae61489f920047e122e5d4c097e0","version":"2.0.0"},"run_id":"fixture-run-9","session_id":"20261230-190433-819828-7d3f-9548-8fa82614af0c-ChronicleCase9.ai-hitl.collab-0.0.1","subject_refs":[],"trace":null},"duration_ns":null,"error":null,"event_id":"case9.e2","event_type":{"id":"domain.observation","sha256":"e5e6d622aacbf27163d1b795ddbf73f654229e6caf01a0c99e788389e192fc7f","version":"2.0.0"},"inputs":[],"item_id":null,"limitations":[],"monotonic_ns":"2000000","observed_at":"2026-01-09T00:00:00.002000Z","operation":{"id":"human.decide","sha256":"f4c618ca7f8f9e412563c09c940776cc459be7411372093ddcef1afbe0b2338a","version":"2.0.0"},"outcome":null,"outputs":[{"bytes":"16","fidelity":"original","locator":"objects/482652a3fb8d52cfe17bf52c0c02d3f9ed8d8cfd66a6b5289db261814ca7ddf6","media_type":"text/plain; charset=utf-8","privacy":"private","reason":null,"schema":null,"sha256":"482652a3fb8d52cfe17bf52c0c02d3f9ed8d8cfd66a6b5289db261814ca7ddf6","storage":"cas"}],"phase":"observation","previous_sha256":"977881e94841be2fcf7112a948ea2ee53e2ddc8ae2217dcc5e1a513cca766f01","procedure":{"id":"human.decide.procedure","sha256":"38c354050a97fc81caaa89a4a11df4c24b6b9b4ec0ad55eb4532eec9fd32d057","version":"2.0.0"},"producer":{"epoch":"epoch-1","id":"fixture-recorder","sequence":"2"},"schema_version":"2.0.0","sequence":"2","sha256":"e5d35e5d782d8dbeb6b5c3d45fcff57b3c9aca9913c2d9d1daa8723ee939f988","source_time":"2026-01-09T00:00:00.002000Z","transaction_id":null,"witness_ids":[]}
{"capture":"intercepted","clock_domain":"fixture-monotonic","context":{"actor_id":"fixture-service","actor_kind":"service","attempt_id":"case9.agent.dispatch.A","authorization_ref":"fixture-scope","causation_ids":["case9.e1","case9.e2"],"correlation_id":"case9","domain":"chronicle","operation_id":"case9.agent.dispatch","parent_operation_id":null,"registry":{"id":"fixture.registry","sha256":"55954d0983e066bc86c179a3c0734d223badae61489f920047e122e5d4c097e0","version":"2.0.0"},"run_id":"fixture-run-9","session_id":"20261230-190433-819828-7d3f-9548-8fa82614af0c-ChronicleCase9.ai-hitl.collab-0.0.1","subject_refs":[],"trace":null},"duration_ns":null,"error":null,"event_id":"case9.e3","event_type":{"id":"operation.terminal","sha256":"2a9ce3a91c98c5c2a346c948875ebf22bbd52d4bda1a806348e0236bb79c3af3","version":"2.0.0"},"inputs":[],"item_id":null,"limitations":[],"monotonic_ns":"3000000","observed_at":"2026-01-09T00:00:00.003000Z","operation":{"id":"agent.dispatch","sha256":"ba280a4f8ffcda1afe4efdcf9bc288873c9c7cfdfba678990b726dc684e3e7af","version":"2.0.0"},"outcome":"cancelled","outputs":[{"bytes":"25","fidelity":"original","locator":"objects/2f9d4223a153b600d36cf17add114996baaec34c6d49dc5a27c856abff541c21","media_type":"text/plain; charset=utf-8","privacy":"private","reason":null,"schema":null,"sha256":"2f9d4223a153b600d36cf17add114996baaec34c6d49dc5a27c856abff541c21","storage":"cas"}],"phase":"terminal","previous_sha256":"e5d35e5d782d8dbeb6b5c3d45fcff57b3c9aca9913c2d9d1daa8723ee939f988","procedure":{"id":"agent.dispatch.procedure","sha256":"1cf24a3eb6b4f2c7acd7141173eed7badf43918f91f7e922debb5d6e67061a8b","version":"2.0.0"},"producer":{"epoch":"epoch-1","id":"fixture-recorder","sequence":"3"},"schema_version":"2.0.0","sequence":"3","sha256":"0eb34569409ca5fe63cc1098cee0e835aa5e6453de4eb5bf1c83c71cfc6b1879","source_time":"2026-01-09T00:00:00.003000Z","transaction_id":null,"witness_ids":[]}
```

</details>

### 10. Partial response and interrupted stream

**Record 10.1 — Stream starts.** The model begins a response. Only observed fragments may appear in the transcript.

Local payload (JSON string literal):

```json
"Explain replay."
```

<details>
<summary>Full indented record 10.1</summary>

```json
{
  "schema_version": "2.0.0",
  "event_id": "case10.e1",
  "event_type": {
    "id": "operation.start",
    "version": "2.0.0",
    "sha256": "ccb13c851e7cd80c50bb66ac1a2aae6d718364b7f6772f49e257520f097a52e8"
  },
  "sequence": "1",
  "previous_sha256": null,
  "context": {
    "session_id": "20261230-190433-831668-7ab0-bf1f-9d3b95fed783-ChronicleCase10.ai-hitl.collab-0.0.1",
    "run_id": "fixture-run-10",
    "actor_id": "fixture-agent",
    "actor_kind": "agent",
    "subject_refs": [],
    "domain": "chronicle",
    "operation_id": "case10.model.request",
    "attempt_id": "case10.model.request.A",
    "parent_operation_id": null,
    "correlation_id": "case10",
    "causation_ids": [],
    "authorization_ref": "fixture-scope",
    "registry": {
      "id": "fixture.registry",
      "version": "2.0.0",
      "sha256": "55954d0983e066bc86c179a3c0734d223badae61489f920047e122e5d4c097e0"
    },
    "trace": null
  },
  "producer": {
    "id": "fixture-recorder",
    "epoch": "epoch-1",
    "sequence": "1"
  },
  "procedure": {
    "id": "model.request.procedure",
    "version": "2.0.0",
    "sha256": "88070b17f34495c23dab2640866a876765a1631cf0b00f516665b8695b41a390"
  },
  "operation": {
    "id": "model.request",
    "version": "2.0.0",
    "sha256": "e83db50b344893460ac1028018a7ba923ccf9720e6ed78c5691934f3342d3262"
  },
  "phase": "start",
  "outcome": null,
  "item_id": null,
  "observed_at": "2026-01-10T00:00:00.001000Z",
  "source_time": "2026-01-10T00:00:00.001000Z",
  "clock_domain": "fixture-monotonic",
  "monotonic_ns": "1000000",
  "duration_ns": null,
  "capture": "intercepted",
  "witness_ids": [],
  "inputs": [],
  "outputs": [
    {
      "sha256": "e8c26264134beb29d2f40ad5ef972144383b765416e9cae108865190c8899c51",
      "bytes": "15",
      "media_type": "text/plain; charset=utf-8",
      "fidelity": "original",
      "privacy": "private",
      "storage": "cas",
      "locator": "objects/e8c26264134beb29d2f40ad5ef972144383b765416e9cae108865190c8899c51",
      "reason": null,
      "schema": null
    }
  ],
  "error": null,
  "transaction_id": null,
  "limitations": [],
  "sha256": "20e9a567662fc084acf1c4e3a25160ef905c6d2d973a551dbf3150b99e6b89a4"
}
```

</details>

**Record 10.2 — First fragment.** The first item includes a trailing space. Preserve it when reconstructing the visible reply.

Local payload (JSON string literal):

```json
"Replay reads "
```

<details>
<summary>Full indented record 10.2</summary>

```json
{
  "schema_version": "2.0.0",
  "event_id": "case10.e2",
  "event_type": {
    "id": "operation.item",
    "version": "2.0.0",
    "sha256": "5f4373807d31939187b7d8875a5603b54a5b8267e29e13ce8ea3fc4e37e7137a"
  },
  "sequence": "2",
  "previous_sha256": "20e9a567662fc084acf1c4e3a25160ef905c6d2d973a551dbf3150b99e6b89a4",
  "context": {
    "session_id": "20261230-190433-831668-7ab0-bf1f-9d3b95fed783-ChronicleCase10.ai-hitl.collab-0.0.1",
    "run_id": "fixture-run-10",
    "actor_id": "fixture-agent",
    "actor_kind": "agent",
    "subject_refs": [],
    "domain": "chronicle",
    "operation_id": "case10.model.request",
    "attempt_id": "case10.model.request.A",
    "parent_operation_id": null,
    "correlation_id": "case10",
    "causation_ids": [
      "case10.e1"
    ],
    "authorization_ref": "fixture-scope",
    "registry": {
      "id": "fixture.registry",
      "version": "2.0.0",
      "sha256": "55954d0983e066bc86c179a3c0734d223badae61489f920047e122e5d4c097e0"
    },
    "trace": null
  },
  "producer": {
    "id": "fixture-recorder",
    "epoch": "epoch-1",
    "sequence": "2"
  },
  "procedure": {
    "id": "model.request.procedure",
    "version": "2.0.0",
    "sha256": "88070b17f34495c23dab2640866a876765a1631cf0b00f516665b8695b41a390"
  },
  "operation": {
    "id": "model.request",
    "version": "2.0.0",
    "sha256": "e83db50b344893460ac1028018a7ba923ccf9720e6ed78c5691934f3342d3262"
  },
  "phase": "item",
  "outcome": null,
  "item_id": "case10.e2.item",
  "observed_at": "2026-01-10T00:00:00.002000Z",
  "source_time": "2026-01-10T00:00:00.002000Z",
  "clock_domain": "fixture-monotonic",
  "monotonic_ns": "2000000",
  "duration_ns": null,
  "capture": "intercepted",
  "witness_ids": [],
  "inputs": [],
  "outputs": [
    {
      "sha256": "3c6d926c62e69c624f65ef540c20183cdb4b353f6b9262d32e326494549c6124",
      "bytes": "13",
      "media_type": "text/plain; charset=utf-8",
      "fidelity": "original",
      "privacy": "private",
      "storage": "cas",
      "locator": "objects/3c6d926c62e69c624f65ef540c20183cdb4b353f6b9262d32e326494549c6124",
      "reason": null,
      "schema": null
    }
  ],
  "error": null,
  "transaction_id": null,
  "limitations": [],
  "sha256": "2d4e1929a72bf589a1ae954192a2ea2bda010165cff695426e8a37810868db65"
}
```

</details>

**Record 10.3 — Second fragment.** The second item ends with a newline. The input stops here; replay yields two fragments and an incomplete attempt.

Local payload (JSON string literal):

```json
"the journal.\n"
```

<details>
<summary>Full indented record 10.3</summary>

```json
{
  "schema_version": "2.0.0",
  "event_id": "case10.e3",
  "event_type": {
    "id": "operation.item",
    "version": "2.0.0",
    "sha256": "5f4373807d31939187b7d8875a5603b54a5b8267e29e13ce8ea3fc4e37e7137a"
  },
  "sequence": "3",
  "previous_sha256": "2d4e1929a72bf589a1ae954192a2ea2bda010165cff695426e8a37810868db65",
  "context": {
    "session_id": "20261230-190433-831668-7ab0-bf1f-9d3b95fed783-ChronicleCase10.ai-hitl.collab-0.0.1",
    "run_id": "fixture-run-10",
    "actor_id": "fixture-agent",
    "actor_kind": "agent",
    "subject_refs": [],
    "domain": "chronicle",
    "operation_id": "case10.model.request",
    "attempt_id": "case10.model.request.A",
    "parent_operation_id": null,
    "correlation_id": "case10",
    "causation_ids": [
      "case10.e2"
    ],
    "authorization_ref": "fixture-scope",
    "registry": {
      "id": "fixture.registry",
      "version": "2.0.0",
      "sha256": "55954d0983e066bc86c179a3c0734d223badae61489f920047e122e5d4c097e0"
    },
    "trace": null
  },
  "producer": {
    "id": "fixture-recorder",
    "epoch": "epoch-1",
    "sequence": "3"
  },
  "procedure": {
    "id": "model.request.procedure",
    "version": "2.0.0",
    "sha256": "88070b17f34495c23dab2640866a876765a1631cf0b00f516665b8695b41a390"
  },
  "operation": {
    "id": "model.request",
    "version": "2.0.0",
    "sha256": "e83db50b344893460ac1028018a7ba923ccf9720e6ed78c5691934f3342d3262"
  },
  "phase": "item",
  "outcome": null,
  "item_id": "case10.e3.item",
  "observed_at": "2026-01-10T00:00:00.003000Z",
  "source_time": "2026-01-10T00:00:00.003000Z",
  "clock_domain": "fixture-monotonic",
  "monotonic_ns": "3000000",
  "duration_ns": null,
  "capture": "intercepted",
  "witness_ids": [],
  "inputs": [],
  "outputs": [
    {
      "sha256": "bbd6f25eef984164aaf498f570e0821dcb5a8d3f206ce6d765d8b0f1f3f7ceac",
      "bytes": "13",
      "media_type": "text/plain; charset=utf-8",
      "fidelity": "original",
      "privacy": "private",
      "storage": "cas",
      "locator": "objects/bbd6f25eef984164aaf498f570e0821dcb5a8d3f206ce6d765d8b0f1f3f7ceac",
      "reason": null,
      "schema": null
    }
  ],
  "error": null,
  "transaction_id": null,
  "limitations": [],
  "sha256": "103051887bfff72023c5f705282cceb94be70d5c2642ebdcd42220b85c6d3826"
}
```

</details>

<details>
<summary>Copy as JSONL — 3 records</summary>

```jsonl
{"capture":"intercepted","clock_domain":"fixture-monotonic","context":{"actor_id":"fixture-agent","actor_kind":"agent","attempt_id":"case10.model.request.A","authorization_ref":"fixture-scope","causation_ids":[],"correlation_id":"case10","domain":"chronicle","operation_id":"case10.model.request","parent_operation_id":null,"registry":{"id":"fixture.registry","sha256":"55954d0983e066bc86c179a3c0734d223badae61489f920047e122e5d4c097e0","version":"2.0.0"},"run_id":"fixture-run-10","session_id":"20261230-190433-831668-7ab0-bf1f-9d3b95fed783-ChronicleCase10.ai-hitl.collab-0.0.1","subject_refs":[],"trace":null},"duration_ns":null,"error":null,"event_id":"case10.e1","event_type":{"id":"operation.start","sha256":"ccb13c851e7cd80c50bb66ac1a2aae6d718364b7f6772f49e257520f097a52e8","version":"2.0.0"},"inputs":[],"item_id":null,"limitations":[],"monotonic_ns":"1000000","observed_at":"2026-01-10T00:00:00.001000Z","operation":{"id":"model.request","sha256":"e83db50b344893460ac1028018a7ba923ccf9720e6ed78c5691934f3342d3262","version":"2.0.0"},"outcome":null,"outputs":[{"bytes":"15","fidelity":"original","locator":"objects/e8c26264134beb29d2f40ad5ef972144383b765416e9cae108865190c8899c51","media_type":"text/plain; charset=utf-8","privacy":"private","reason":null,"schema":null,"sha256":"e8c26264134beb29d2f40ad5ef972144383b765416e9cae108865190c8899c51","storage":"cas"}],"phase":"start","previous_sha256":null,"procedure":{"id":"model.request.procedure","sha256":"88070b17f34495c23dab2640866a876765a1631cf0b00f516665b8695b41a390","version":"2.0.0"},"producer":{"epoch":"epoch-1","id":"fixture-recorder","sequence":"1"},"schema_version":"2.0.0","sequence":"1","sha256":"20e9a567662fc084acf1c4e3a25160ef905c6d2d973a551dbf3150b99e6b89a4","source_time":"2026-01-10T00:00:00.001000Z","transaction_id":null,"witness_ids":[]}
{"capture":"intercepted","clock_domain":"fixture-monotonic","context":{"actor_id":"fixture-agent","actor_kind":"agent","attempt_id":"case10.model.request.A","authorization_ref":"fixture-scope","causation_ids":["case10.e1"],"correlation_id":"case10","domain":"chronicle","operation_id":"case10.model.request","parent_operation_id":null,"registry":{"id":"fixture.registry","sha256":"55954d0983e066bc86c179a3c0734d223badae61489f920047e122e5d4c097e0","version":"2.0.0"},"run_id":"fixture-run-10","session_id":"20261230-190433-831668-7ab0-bf1f-9d3b95fed783-ChronicleCase10.ai-hitl.collab-0.0.1","subject_refs":[],"trace":null},"duration_ns":null,"error":null,"event_id":"case10.e2","event_type":{"id":"operation.item","sha256":"5f4373807d31939187b7d8875a5603b54a5b8267e29e13ce8ea3fc4e37e7137a","version":"2.0.0"},"inputs":[],"item_id":"case10.e2.item","limitations":[],"monotonic_ns":"2000000","observed_at":"2026-01-10T00:00:00.002000Z","operation":{"id":"model.request","sha256":"e83db50b344893460ac1028018a7ba923ccf9720e6ed78c5691934f3342d3262","version":"2.0.0"},"outcome":null,"outputs":[{"bytes":"13","fidelity":"original","locator":"objects/3c6d926c62e69c624f65ef540c20183cdb4b353f6b9262d32e326494549c6124","media_type":"text/plain; charset=utf-8","privacy":"private","reason":null,"schema":null,"sha256":"3c6d926c62e69c624f65ef540c20183cdb4b353f6b9262d32e326494549c6124","storage":"cas"}],"phase":"item","previous_sha256":"20e9a567662fc084acf1c4e3a25160ef905c6d2d973a551dbf3150b99e6b89a4","procedure":{"id":"model.request.procedure","sha256":"88070b17f34495c23dab2640866a876765a1631cf0b00f516665b8695b41a390","version":"2.0.0"},"producer":{"epoch":"epoch-1","id":"fixture-recorder","sequence":"2"},"schema_version":"2.0.0","sequence":"2","sha256":"2d4e1929a72bf589a1ae954192a2ea2bda010165cff695426e8a37810868db65","source_time":"2026-01-10T00:00:00.002000Z","transaction_id":null,"witness_ids":[]}
{"capture":"intercepted","clock_domain":"fixture-monotonic","context":{"actor_id":"fixture-agent","actor_kind":"agent","attempt_id":"case10.model.request.A","authorization_ref":"fixture-scope","causation_ids":["case10.e2"],"correlation_id":"case10","domain":"chronicle","operation_id":"case10.model.request","parent_operation_id":null,"registry":{"id":"fixture.registry","sha256":"55954d0983e066bc86c179a3c0734d223badae61489f920047e122e5d4c097e0","version":"2.0.0"},"run_id":"fixture-run-10","session_id":"20261230-190433-831668-7ab0-bf1f-9d3b95fed783-ChronicleCase10.ai-hitl.collab-0.0.1","subject_refs":[],"trace":null},"duration_ns":null,"error":null,"event_id":"case10.e3","event_type":{"id":"operation.item","sha256":"5f4373807d31939187b7d8875a5603b54a5b8267e29e13ce8ea3fc4e37e7137a","version":"2.0.0"},"inputs":[],"item_id":"case10.e3.item","limitations":[],"monotonic_ns":"3000000","observed_at":"2026-01-10T00:00:00.003000Z","operation":{"id":"model.request","sha256":"e83db50b344893460ac1028018a7ba923ccf9720e6ed78c5691934f3342d3262","version":"2.0.0"},"outcome":null,"outputs":[{"bytes":"13","fidelity":"original","locator":"objects/bbd6f25eef984164aaf498f570e0821dcb5a8d3f206ce6d765d8b0f1f3f7ceac","media_type":"text/plain; charset=utf-8","privacy":"private","reason":null,"schema":null,"sha256":"bbd6f25eef984164aaf498f570e0821dcb5a8d3f206ce6d765d8b0f1f3f7ceac","storage":"cas"}],"phase":"item","previous_sha256":"2d4e1929a72bf589a1ae954192a2ea2bda010165cff695426e8a37810868db65","procedure":{"id":"model.request.procedure","sha256":"88070b17f34495c23dab2640866a876765a1631cf0b00f516665b8695b41a390","version":"2.0.0"},"producer":{"epoch":"epoch-1","id":"fixture-recorder","sequence":"3"},"schema_version":"2.0.0","sequence":"3","sha256":"103051887bfff72023c5f705282cceb94be70d5c2642ebdcd42220b85c6d3826","source_time":"2026-01-10T00:00:00.003000Z","transaction_id":null,"witness_ids":[]}
```

</details>