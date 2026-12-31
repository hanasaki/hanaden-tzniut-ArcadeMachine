# Generic Event Record - 0.0.1-DRAFT-1

**Decision.** Use a small common envelope, preserve native evidence, and choose a payload validator from a frozen local registry. Existing UTCRS and GEE IDs retain their meanings. The new wire label is the string `0.0.1-DRAFT-1`. This draft is a proposal.

| Consumer | Requirement and compromise |
|---|---|
| Build | Preserve source revision, commands and artifacts in typed build evidence. |
| Test | Keep UTCRS run, test and suite identity, attempts and outcomes. Roll up once per execution. |
| Chronicle | Preserve exact text, ordering and corrections. Bundle every referenced payload and schema locally. |
| Security | Retain the original finding and its digest. Restrict access to the original when exporting a redacted view. |
| Live logging | Allow a typed inline log without a chain or model attempt. Put native trace context on correlated records. |

## File header and tail readers

Line 1 MUST be one UTF-8 JSON object. It declares the journal format and embeds the complete schema set. The following indented outline shows the fields; the serialized header occupies one physical line.

| Header field | Required meaning |
|---|---|
| record_type | Literal `schema.header`. |
| draft | String `0.0.1-DRAFT-1`. |
| event_schema_id | Exact root schema ID, `urn:hanaden:generic-event-record:0.0.1-DRAFT-1`. |
| schemas | Object keyed by schema ID, containing the full event schema plus every payload schema and transitive dependency this file permits. Each key matches its schema's `$id`. |
| bindings | Object mapping each allowed event_type to its finite list of payload schema IDs. |

Each schema declares its JSON Schema dialect with `$schema`. Resolve application references from this header with network access disabled. A Draft 2020-12 validator supplies the dialect locally. Duplicate IDs, unresolved references and undeclared type/schema pairs fail admission. The header is immutable. A changed schema set starts a new journal segment with its own complete header.

**Read:** open the file, parse line 1 once, build the validator registry, then seek to the last N complete event lines or follow new appends. The first event has sequence 1 in the archive profile. The header is outside event numbering and counts. Ignore an unfinished trailing line while following a live writer. On rotation load the new header before consuming its events.

**Integrity:** retain the SHA-256 of the exact header bytes excluding the LF in the trusted archive checkpoint together with the tail digest. A tail reader can validate record structure immediately. Full-history integrity or reconstruction of a conversation's earlier state requires the prefix or a verified checkpoint. A short tail alone cannot establish either.

## Validation contract

1. Validate this envelope. Resolve the exact (event_type, payload.schema_id) pair in the local registry. Reject unknown pairs for typed ingestion. Validate the inline value or decoded local bytes against the bound schema. A generic JSON object passing the envelope alone is insufficient.
2. For native UTCRS JSONL, preserve original bytes under objects/<sha256>. Validate the native envelope and registered event-specific payload schema. Native run and test identifiers survive unchanged. Legacy GEE records follow the same import route and retain their original digest chain.
3. For a portable Chronicle, require archive on every record. Sequence starts at one, previous_sha256 starts null, and each subsequent event links to its predecessor. Hash canonical JSON (RFC 8785) with archive.sha256 omitted. Validate byte length and digest of every referenced object. Require operation/attempt IDs for lifecycle records. Capture unknown source time by omission; use actual observation time. Keep producer identity distinct from the speaker in the typed payload.
4. The session_id scopes a recording stream, including builds and services. For OTel, map observed_at to ObservedTimestamp and known source_time to Timestamp. Preserve native trace/span IDs. Produce spans from observed boundaries; derive metrics once per physical attempt. Keep severity, instrumentation scope, resource and typed signal details in the payload. Keep raw evidence local if export fails.
5. A security archive that needs independent proof of authenticity anchors its verified tail outside the writable journal. Chronicle reading and replay remain standalone.

## Acceptance evidence

The preceding DRAFT-0 prototype wrapped 32 existing Chronicle examples and all 10 native UTCRS fixture lines in digest-addressed payload descriptors. All 42 envelopes passed Draft 2020-12 structural validation. This checks carriage; it does not qualify a producer, every semantic adapter, or a Collector. Release gates include exact native byte round-trip, failure on missing schema/object, trace correlation, duplicate retry accounting, and an interrupted archive write.

## Digest policy

Keep SHA-256 for archive chains and content addressing. Use a reusable streaming buffer. Measure throughput and peak process memory at production concurrency before adding a second algorithm. XXH64 is suitable for a disposable cache index. Test BLAKE3-256 only if digest time is material. Keep existing SHA-256 identities intact.

## Event schema

```json
{
  "type": "object",
  "properties": {
    "draft": {
      "const": "0.0.1-DRAFT-1",
      "description": "Exact protocol revision announced by line 1."
    },
    "event_id": {
      "type": "string",
      "minLength": 1,
      "description": "Unique occurrence in this journal; retry delivery preserves the source identity."
    },
    "event_type": {
      "type": "string",
      "minLength": 1,
      "description": "Select a registered payload family. The header restricts this set further.",
      "oneOf": [
        {
          "const": "native.import",
          "description": "Retain a native UTCRS or legacy GEE record."
        },
        {
          "const": "chat.message",
          "description": "Capture one attributed message or fragment."
        },
        {
          "const": "operation.start",
          "description": "Open an attempt."
        },
        {
          "const": "operation.terminal",
          "description": "Record the observed outcome."
        },
        {
          "const": "resource.usage",
          "description": "Attach usage for one attempt."
        },
        {
          "const": "human.decision",
          "description": "Record authorization, clarification or closure."
        },
        {
          "const": "build.result",
          "description": "Capture a build outcome."
        },
        {
          "const": "test.result",
          "description": "Capture suite or test evidence."
        },
        {
          "const": "security.finding",
          "description": "Capture a scanner finding."
        },
        {
          "const": "log.record",
          "description": "Capture one live application log."
        }
      ]
    },
    "observed_at": {
      "type": "string",
      "format": "date-time",
      "pattern": "^[0-9]{4}-[0-9]{2}-[0-9]{2}T[0-9]{2}:[0-9]{2}:[0-9]{2}[.][0-9]{6}Z$",
      "description": "Live recorder time in UTC, exactly six fractional digits and Z."
    },
    "producer": {
      "type": "string",
      "minLength": 1,
      "description": "Identifier of the recording component."
    },
    "context": {
      "type": "object",
      "properties": {
        "session_id": {
          "type": "string",
          "minLength": 1,
          "description": "Recording identity; for Chronicles use the complete Hanaden Extended UUIDv7 name."
        },
        "run_id": {
          "type": "string",
          "minLength": 1,
          "description": "Native build or test run identity, when available."
        },
        "operation_id": {
          "type": "string",
          "minLength": 1,
          "description": "Logical operation; stable across retries."
        },
        "attempt_id": {
          "type": "string",
          "minLength": 1,
          "description": "One physical attempt of an operation."
        },
        "causation_ids": {
          "type": "array",
          "items": {
            "type": "string",
            "minLength": 1
          },
          "description": "Distinct identifiers of earlier causal events in this Chronicle.",
          "uniqueItems": true
        },
        "trace_id": {
          "type": "string",
          "pattern": "^(?!0{32}$)[0-9a-f]{32}$",
          "description": "Native nonzero 16-byte OTel trace ID in lowercase hex."
        },
        "span_id": {
          "type": "string",
          "pattern": "^(?!0{16}$)[0-9a-f]{16}$",
          "description": "Native nonzero 8-byte span ID. Requires trace_id."
        }
      },
      "required": [
        "session_id"
      ],
      "additionalProperties": false,
      "description": "Identifiers for this recording and its causal relationships.",
      "dependentRequired": {
        "span_id": [
          "trace_id"
        ],
        "attempt_id": [
          "operation_id"
        ]
      }
    },
    "payload": {
      "oneOf": [
        {
          "type": "object",
          "properties": {
            "schema_id": {
              "type": "string",
              "minLength": 1,
              "description": "Exact schema identifier permitted for this event type by the header."
            },
            "sha256": {
              "type": "string",
              "pattern": "^[0-9a-f]{64}$",
              "description": "Lowercase SHA-256 of exact content bytes; in archive, digest of the canonical event with archive.sha256 omitted."
            },
            "bytes": {
              "type": "string",
              "pattern": "^(0|[1-9][0-9]*)$",
              "description": "Exact byte length written as an unsigned decimal string."
            }
          },
          "required": [
            "schema_id",
            "sha256",
            "bytes"
          ],
          "additionalProperties": false
        },
        {
          "type": "object",
          "properties": {
            "schema_id": {
              "type": "string",
              "minLength": 1,
              "description": "Exact schema identifier permitted for this event type by the header."
            },
            "value": {
              "type": "object",
              "description": "Inline object validated against the bound local schema."
            }
          },
          "required": [
            "schema_id",
            "value"
          ],
          "additionalProperties": false
        }
      ],
      "description": "Select exactly one form: typed inline object or exact local content bytes."
    },
    "archive": {
      "type": "object",
      "properties": {
        "sequence": {
          "type": "string",
          "pattern": "^[1-9][0-9]*$",
          "description": "One-based consecutive archive position as a decimal string."
        },
        "previous_sha256": {
          "oneOf": [
            {
              "type": "string",
              "pattern": "^[0-9a-f]{64}$"
            },
            {
              "type": "null"
            }
          ],
          "description": "Null for the first event; otherwise preceding event digest."
        },
        "sha256": {
          "type": "string",
          "pattern": "^[0-9a-f]{64}$",
          "description": "Lowercase SHA-256 of exact content bytes; in archive, digest of the canonical event with archive.sha256 omitted."
        }
      },
      "required": [
        "sequence",
        "previous_sha256",
        "sha256"
      ],
      "additionalProperties": false,
      "description": "Required for durable Chronicle records. Verify chain in stream order."
    },
    "source_time": {
      "type": "string",
      "format": "date-time",
      "pattern": "Z$",
      "description": "Original occurrence time normalized to UTC if known. Retain original precision in the source bytes."
    }
  },
  "required": [
    "draft",
    "event_id",
    "event_type",
    "observed_at",
    "producer",
    "context",
    "payload"
  ],
  "additionalProperties": false,
  "$schema": "https://json-schema.org/draft/2020-12/schema",
  "title": "Generic Event Record - 0.0.1-DRAFT-1",
  "$id": "urn:hanaden:generic-event-record:0.0.1-DRAFT-1",
  "allOf": [
    {
      "if": {
        "properties": {
          "event_type": {
            "enum": [
              "operation.start",
              "operation.terminal",
              "resource.usage"
            ]
          }
        }
      },
      "then": {
        "properties": {
          "context": {
            "required": [
              "operation_id",
              "attempt_id"
            ]
          }
        }
      }
    }
  ]
}
```

## Header schema

```json
{
  "$schema": "https://json-schema.org/draft/2020-12/schema",
  "title": "Journal header",
  "type": "object",
  "additionalProperties": false,
  "required": [
    "record_type",
    "draft",
    "event_schema_id",
    "schemas",
    "bindings"
  ],
  "properties": {
    "record_type": {
      "const": "schema.header",
      "description": "Discriminator for physical line one."
    },
    "draft": {
      "const": "0.0.1-DRAFT-1",
      "description": "Journal protocol revision."
    },
    "event_schema_id": {
      "const": "urn:hanaden:generic-event-record:0.0.1-DRAFT-1",
      "description": "Root event schema key."
    },
    "schemas": {
      "type": "object",
      "minProperties": 2,
      "additionalProperties": {
        "type": "object",
        "required": [
          "$id",
          "$schema"
        ]
      },
      "description": "Complete offline registry. Keys equal the embedded schema IDs."
    },
    "bindings": {
      "type": "object",
      "minProperties": 1,
      "propertyNames": {
        "enum": [
          "native.import",
          "chat.message",
          "operation.start",
          "operation.terminal",
          "resource.usage",
          "human.decision",
          "build.result",
          "test.result",
          "security.finding",
          "log.record"
        ]
      },
      "additionalProperties": {
        "type": "array",
        "minItems": 1,
        "uniqueItems": true,
        "items": {
          "type": "string",
          "minLength": 1
        }
      },
      "description": "Each admitted family maps to permitted local payload schema IDs."
    }
  }
}
```

## Complete two-line file: live logging

The header embeds both schemas. The second line carries the typed message. Reject an unbound family, an undeclared message key, or a span without a trace. Validate UTC dates with a format-aware validator. For archives resolve content at objects/<sha256>. Original payload bytes retain their original encoding.

```jsonl
{"record_type":"schema.header","draft":"0.0.1-DRAFT-1","event_schema_id":"urn:hanaden:generic-event-record:0.0.1-DRAFT-1","schemas":{"urn:hanaden:generic-event-record:0.0.1-DRAFT-1":{"type":"object","properties":{"draft":{"const":"0.0.1-DRAFT-1","description":"Exact protocol revision announced by line 1."},"event_id":{"type":"string","minLength":1,"description":"Unique occurrence in this journal; retry delivery preserves the source identity."},"event_type":{"type":"string","minLength":1,"description":"Select a registered payload family. The header restricts this set further.","oneOf":[{"const":"native.import","description":"Retain a native UTCRS or legacy GEE record."},{"const":"chat.message","description":"Capture one attributed message or fragment."},{"const":"operation.start","description":"Open an attempt."},{"const":"operation.terminal","description":"Record the observed outcome."},{"const":"resource.usage","description":"Attach usage for one attempt."},{"const":"human.decision","description":"Record authorization, clarification or closure."},{"const":"build.result","description":"Capture a build outcome."},{"const":"test.result","description":"Capture suite or test evidence."},{"const":"security.finding","description":"Capture a scanner finding."},{"const":"log.record","description":"Capture one live application log."}]},"observed_at":{"type":"string","format":"date-time","pattern":"^[0-9]{4}-[0-9]{2}-[0-9]{2}T[0-9]{2}:[0-9]{2}:[0-9]{2}[.][0-9]{6}Z$","description":"Live recorder time in UTC, exactly six fractional digits and Z."},"producer":{"type":"string","minLength":1,"description":"Identifier of the recording component."},"context":{"type":"object","properties":{"session_id":{"type":"string","minLength":1,"description":"Recording identity; for Chronicles use the complete Hanaden Extended UUIDv7 name."},"run_id":{"type":"string","minLength":1,"description":"Native build or test run identity, when available."},"operation_id":{"type":"string","minLength":1,"description":"Logical operation; stable across retries."},"attempt_id":{"type":"string","minLength":1,"description":"One physical attempt of an operation."},"causation_ids":{"type":"array","items":{"type":"string","minLength":1},"description":"Distinct identifiers of earlier causal events in this Chronicle.","uniqueItems":true},"trace_id":{"type":"string","pattern":"^(?!0{32}$)[0-9a-f]{32}$","description":"Native nonzero 16-byte OTel trace ID in lowercase hex."},"span_id":{"type":"string","pattern":"^(?!0{16}$)[0-9a-f]{16}$","description":"Native nonzero 8-byte span ID. Requires trace_id."}},"required":["session_id"],"additionalProperties":false,"description":"Identifiers for this recording and its causal relationships.","dependentRequired":{"span_id":["trace_id"],"attempt_id":["operation_id"]}},"payload":{"oneOf":[{"type":"object","properties":{"schema_id":{"type":"string","minLength":1,"description":"Exact schema identifier permitted for this event type by the header."},"sha256":{"type":"string","pattern":"^[0-9a-f]{64}$","description":"Lowercase SHA-256 of exact content bytes; in archive, digest of the canonical event with archive.sha256 omitted."},"bytes":{"type":"string","pattern":"^(0|[1-9][0-9]*)$","description":"Exact byte length written as an unsigned decimal string."}},"required":["schema_id","sha256","bytes"],"additionalProperties":false},{"type":"object","properties":{"schema_id":{"type":"string","minLength":1,"description":"Exact schema identifier permitted for this event type by the header."},"value":{"type":"object","description":"Inline object validated against the bound local schema."}},"required":["schema_id","value"],"additionalProperties":false}],"description":"Select exactly one form: typed inline object or exact local content bytes."},"archive":{"type":"object","properties":{"sequence":{"type":"string","pattern":"^[1-9][0-9]*$","description":"One-based consecutive archive position as a decimal string."},"previous_sha256":{"oneOf":[{"type":"string","pattern":"^[0-9a-f]{64}$"},{"type":"null"}],"description":"Null for the first event; otherwise preceding event digest."},"sha256":{"type":"string","pattern":"^[0-9a-f]{64}$","description":"Lowercase SHA-256 of exact content bytes; in archive, digest of the canonical event with archive.sha256 omitted."}},"required":["sequence","previous_sha256","sha256"],"additionalProperties":false,"description":"Required for durable Chronicle records. Verify chain in stream order."},"source_time":{"type":"string","format":"date-time","pattern":"Z$","description":"Original occurrence time normalized to UTC if known. Retain original precision in the source bytes."}},"required":["draft","event_id","event_type","observed_at","producer","context","payload"],"additionalProperties":false,"$schema":"https://json-schema.org/draft/2020-12/schema","title":"Generic Event Record - 0.0.1-DRAFT-1","$id":"urn:hanaden:generic-event-record:0.0.1-DRAFT-1","allOf":[{"if":{"properties":{"event_type":{"enum":["operation.start","operation.terminal","resource.usage"]}}},"then":{"properties":{"context":{"required":["operation_id","attempt_id"]}}}}]},"urn:hanaden:example:log:0.0.1-DRAFT-1":{"$id":"urn:hanaden:example:log:0.0.1-DRAFT-1","$schema":"https://json-schema.org/draft/2020-12/schema","description":"Minimal local log payload for the worked example.","type":"object","additionalProperties":false,"required":["message"],"properties":{"message":{"type":"string","description":"Original visible log message.","examples":["Ready"]}}}},"bindings":{"log.record":["urn:hanaden:example:log:0.0.1-DRAFT-1"]}}
{"draft":"0.0.1-DRAFT-1","event_id":"fixture.e1","event_type":"log.record","observed_at":"2026-12-30T00:00:00.000001Z","producer":"fixture","context":{"session_id":"fixture"},"payload":{"schema_id":"urn:hanaden:example:log:0.0.1-DRAFT-1","value":{"message":"Ready"}}}
```

## Arcade project placement (design view)

Observed: git-bare.git and git-worktrees/main. Proposed writable review branch: develop. Below is the integrated design tree, with the additional Chronicle placement shown first. Build targets and cartridges are planned.

```text
git-bare.git/
git-worktrees/main/
git-worktrees/develop/.gitmessage
git-worktrees/develop/docs/arch-design/Generic-Event-Record-0.0.1-DRAFT-1.md
git-worktrees/develop/docs/ai-hitl/chronicles/20261001-151013-986219-73d5-a7f2-0ce763998b52-HanadenEcosystemArchitectureDesign.ai-hitl.collab-0.0.1/
  20261001-151013-986219-73d5-a7f2-0ce763998b52-HanadenEcosystemArchitectureDesign.ai-hitl.collab-0.0.1.jsonl
  20261001-151013-986219-73d5-a7f2-0ce763998b52-HanadenEcosystemArchitectureDesign.ai-hitl.collab-0.0.1.schema.json
  AI-HITL-Instructions.md
  STATE.md
  objects/<sha256>
git-worktrees/develop/
|-- AGENTS.md                         # required recursive agent operating contract
|-- README.md                         # entry, review gate, clone/bootstrap instructions
|-- LICENSE                           # AGPL-3.0-only license text, not ownership of dependencies
|-- NOTICE.md
|-- Cargo.toml                        # real workspace on first approved executable increment
|-- Cargo.lock                        # generated and committed, never fabricated
|-- rust-toolchain.toml                # selected, pinned Rust toolchains
|-- mise.toml                         # approved versions and provenance, including RTK
|-- .cargo/config.toml
|-- spec/
|   |-- engineering.md                # THIS single normative design, after approval
|   |-- schemas/                      # validated machine-readable derived contracts
|   |-- adr/                          # decision records, no duplicate requirements
|   |-- trace/                        # generated ID-to-test edges/status
|   +-- history/                      # immutable dated reviews, provenance
|-- crates/                           # 15 proposed workspace packages, section 11.1
|   |-- contracts/   hgl/       bytecode/   vm/
|   |-- mechanics/   assets/    policy/     cartridge/
|   |-- session/    render/    native/     web/
|   +-- tooling/    cli/       evidence/
|       # each real crate: Cargo.toml, src/, tests/, README.md
|-- cartridges/
|   +-- official/<game>/
|       |-- manifest.json
|       |-- source/game.hgl
|       |-- assets/{2d,2.5d,3d,audio,world}/
|       |-- docs/{game-help.md,specification.md}
|       |-- tests/
|       |-- LICENSE
|       +-- NOTICE
|-- hosts/
|   |-- browser/{bootstrap,manifest,service-worker}/
|   |-- native/platform-manifests/
|   +-- vscode/{src,tests,package.json}
|-- tests/
|   |-- suites/                       # recursive suite DAG, stable leaf IDs
|   |-- integration/                  # between crates and hosts
|   |-- conformance/                  # language/VM/manifest, native/WASM parity
|   |-- security/                     # hostile archives, runtime, content policy
|   |-- fixtures/                     # synthetic and lawful input cases
|   |-- replays/                      # deterministic input and state digests
|   |-- goldens/                      # intentional visual/test expectation baselines
|   |-- e2e/{browser,native,vscode}/   # actual running application
|   |-- performance/
|   +-- reproducibility/
|-- fuzz/
|-- xtask/                            # Rust orchestration, generated help/docs/test reports
|-- docs/{site-src,manual,mockups}/    # generated/presentation layers; source is spec
|-- packaging/{native,web,vscode,cartridge,docs}/
|-- engineering/
|   |-- praxis/                       # versioned process-consumer contract
|   |-- tasks/                        # scoped work/acceptance handoff records
|   |-- decisions/
|   |-- lessons/
|   |-- evidence-index/               # exact artifact/run IDs, hashes, retention
|   +-- status.toml                   # machine-readable phase and review gate
+-- .github/{workflows,ISSUE_TEMPLATE,PULL_REQUEST_TEMPLATE.md}
```

Stable interface paths (engineering.md, manifest.json, game.hgl, README.md) retain their literal names. Use the complete dated Hanaden Extended UUIDv7 prefix for new historical Chronicle directories and their matching transcript/schema filenames. Independently minted historical decisions have their own prefix. Existing HAM-* requirement IDs are references inside the integrated design, not new UUID filenames. Objects use their byte digest. No additional numeric filename prefix is assumed.

## Game specification decomposition

One integrated normative source: spec/engineering.md. Each strategy, motivator, driver, feature and specification owns tests with input, expected output, verification and validation evidence. Roll regressions upward. The following preserves the baseline feature ownership and all its registered atomic acceptance rows; unexecuted tests remain unqualified.


Preserve the canonical IDs from the earlier engineering specification. In that original terminology a driver identifies a deficit and a motivator identifies a measurable response. The navigation view groups drivers below motivating outcomes; the directed semantic relationship remains driver -> motivator. A product owns 1..N motivating outcomes, each groups 1..N driver links, each owns/refines 1..N features, and each feature has 1..N atomic specifications. Cross-reference edges support many-to-many dependency and traceability without assigning multiple ownership parents. Specifications map to one or more tests; a test can validate several specs but is counted once per exact execution. Architecture allocates a responsible boundary, not a prescribed one-crate-per-ID shape.

```mermaid
flowchart TD
    P[HAM product] --> S[STRAT 1..N]
    S --> M[MOTI outcomes 1..N]
    M --> D[DRIV deficits 1..N]
    D --> F[FEAT capabilities 1..N]
    F --> A[ARCH responsibility]
    F --> Q[SPEC atomic contract 1..N]
    A --> Q
    Q --> T[TEST atomic leaf 1..N]
    T --> E[Evidence on exact artifact]
    E --> R[Independent qualification]
    R --> I[Parent integration and release gate]
    I -. feedback .-> M
```

| Motivator | Driver / risk | Owner features (canonical feature identifiers) | Measurable outcome |
|---|---|---|---|
| HAM-MOTI-01 common portable engine | HAM-DRIV-01 fragmented devices | HAM-FEAT-01 shared engine; 11 distribution | native test/WASM canonical-state parity, browser capability matrix |
| HAM-MOTI-02 seamless transitions | HAM-DRIV-02 switches corrupt sessions | HAM-FEAT-02 renderer and game mode; 12 games | unchanged state for visual-only switch; explicit rule migration |
| HAM-MOTI-03 player control and inclusion | HAM-DRIV-03 diverse players/screens | HAM-FEAT-03 controls/audio/accessibility; 04 catalog/settings | real mapped gameplay area, equivalent logical input, sound probes |
| HAM-MOTI-04 local resilience | HAM-DRIV-04 service/network loss | HAM-FEAT-01, 04, 05 multiplayer, 09 exports, 11 | offline gameplay and docs, local scores, independent backup |
| HAM-MOTI-05 safe cartridge ecosystem | HAM-DRIV-05 untrusted inputs and packages | HAM-FEAT-06 HGL/cartridge; 07 security/content; 08 developer tools | deny malformed and unreviewed content; no host access |
| HAM-MOTI-06 reproducibility | HAM-DRIV-06 lost code/context | HAM-FEAT-08, 09 reproducibility/docs | complete exports, dual digest and clean-room comparison |
| HAM-MOTI-07 verify composition | HAM-DRIV-07 passing parts may fail together | HAM-FEAT-10 governance; 01,06,08,12 integrations | recursive microtests, actual integrated behavior, regressions |
| HAM-MOTI-08 governed workforce | HAM-DRIV-08 unmanaged delegation | HAM-FEAT-10 process/assigned scope | bounded same-template recursion, independent reviewer, no false success |
| HAM-MOTI-09 durable stewardship | HAM-DRIV-09 untracked/proprietary forks | HAM-FEAT-06,07,09 | verified licensing, author credit, complete corresponding source |
| HAM-MOTI-10 distribution compatibility | HAM-DRIV-10 platform restrictions | HAM-FEAT-01,06,07,11 | offline install paths, explicit unsupported features, signing/store gates |

### 2.1 Feature tree and specification ownership

The numbering below is stable, not renumbered to align visually with a later brainstorm. The requirement register (section 16) uses groups and unique IDs with a primary owner and explicit dependencies. New leaf subfeatures:

- HAM-FEAT-01 universal cabinet: deterministic core, native headless test adapter, browser worker adapter, canonical simulation and recovery.
- HAM-FEAT-02 graphics: 2D, 2.5D, 3D, independent color and physics, camera/collision.
- HAM-FEAT-03 input/audio: per-cartridge controller actions; adaptive layout; audio recovery, diagnostics and spatialization.
- HAM-FEAT-04 cabinet/session: catalog, live settings, assistance, profiles, scores/save/replay, attract 04.1, contextual help 04.2.
- HAM-FEAT-05 multiplayer: local same-device first, LAN/optional online future.
- HAM-FEAT-06 cartridges and HGL: language core 06.1, compilation/cache 06.2, VM/primitive API 06.3, archive and install 06.4.
- HAM-FEAT-07 content and technical security: scan 07.1, rating/rights/Tzniut 07.2, trust/signature/review 07.3.
- HAM-FEAT-08 unified tooling: one CLI 08.1, Studio 08.2, source debugging/VS Code 08.3, fsck/repair 08.4.
- HAM-FEAT-09 self-export: complete system 09.1, standalone documentation 09.2, reproducibility 09.3.
- HAM-FEAT-10 engineering process: Praxis microTDD 10.1, workforce 10.2, suites/evidence 10.3, lessons 10.4.
- HAM-FEAT-11 platform distribution and release policy.
- HAM-FEAT-12 original cartridge portfolio: proof suite 12.1, chess 12.2, other genre collections 12.3.

 (review, not executed)

Every row owns one primary feature and a positive/negative oracle. More detailed earlier IDs remain historical; complete machine-readable migration and frozen acceptance vectors remain a gate. All rows below are NOT RUN.

| Spec ID | Feature | Positive acceptance | Negative/breakage acceptance |
|---|---|---|---|
| HAM-SPEC-INT-001 | 01 | Same replay matches native/WASM canonical hashes | Reject incompatible replay or diverged state |
| HAM-SPEC-INT-002 | 01 | Launch and play offline | Missing cache explicitly reports unavailable |
| HAM-SPEC-INT-003 | 02 | 2D/2.5D live switch preserves state | Unsupported mode warns, no silent substitution |
| HAM-SPEC-INT-004 | 02 | True 3D entity moves in all declared axes | Invalid dimension migration rolls back |
| HAM-SPEC-INT-005 | 02 | Grayscale/medium/high palette switch | Palette changes do not alter simulation |
| HAM-SPEC-INT-006 | 03 | Portrait/landscape uses full available safe area | Tiny viewport warns, no inaccessible controls |
| HAM-SPEC-INT-007 | 03 | Keyboard/touch/gamepad equivalent logical actions | Disconnected device neutralized |
| HAM-SPEC-INT-008 | 03 | Actual hardware test tone and game sounds audible | Blocked audio shows recovery action |
| HAM-SPEC-INT-009 | 04 | Live difficulty changes at valid boundary | Invalid values rejected atomically |
| HAM-SPEC-INT-010 | 04 | User adds lives and assisted score is distinguished | Cannot falsify unassisted record |
| HAM-SPEC-INT-011 | 04 | Catalog filters by date, SemVer, type, rating | Unknown rating denied under policy |
| HAM-SPEC-INT-012 | 04 | Idle demo and contextual help | Demo never overwrites profile score |
| HAM-SPEC-INT-013 | 05 | Same-device multiplayer and chess locally | Player inputs remain separated |
| HAM-SPEC-INT-014 | 06 | HGL source compiles reproducibly | Malformed grammar yields location and diagnostic |
| HAM-SPEC-INT-015 | 06 | VM validates portable bytecode | Illegal opcode, out-of-bounds and fuel exhaustion safe |
| HAM-SPEC-INT-016 | 06 | Canonical archive and manifest round trip | Unexpected files and duplicate paths rejected |
| HAM-SPEC-INT-017 | 06 | Native persistent install and offline browser import | Cache purge cannot delete original cartridge/save |
| HAM-SPEC-INT-018 | 07 | Compile and load independently gate reviewed exact assets | Batch omission or altered hash cannot bypass |
| HAM-SPEC-INT-019 | 07 | Ratings, provenance and license visible | Unknown/unapproved content fails closed |
| HAM-SPEC-INT-020 | 07 | Bounded extraction/decompression | Traversal, symlink, archive bombs rejected |
| HAM-SPEC-INT-021 | 08 | Every CLI command provides full help and schema | Invalid options usage error; no writes |
| HAM-SPEC-INT-022 | 08 | Debug current actual runtime across targets | Wrong protocol/version cannot attach silently |
| HAM-SPEC-INT-023 | 08 | fsck is read-only and repair writes separate candidate | Original unchanged on failure |
| HAM-SPEC-INT-024 | 08 | Thin IDE package and compatible CLI start | Version mismatch reported; no implicit download |
| HAM-SPEC-INT-025 | 08 | Standalone target VSIX (if approved) boots offline | Wrong platform fails before execution |
| HAM-SPEC-INT-026 | 09 | Website, docs and full distribution extract exactly | Partial output fails verification |
| HAM-SPEC-INT-027 | 09 | Self-contained documentation rebuilds offline | Broken link/schema mismatch blocks review |
| HAM-SPEC-INT-028 | 10 | Scoped child can reconstruct candidate from exact base | Unauthorized path or absent independent review blocks |
| HAM-SPEC-INT-029 | 10 | Nested suites deduplicate leaf IDs and evidence | Duplicate count or absent required leaf fails rollup |
| HAM-SPEC-INT-030 | 10 | Both independent digests and byte comparison match | Single altered artifact fails reconstruction gate |
| HAM-SPEC-INT-031 | 11 | Static website served loopback with explicit or automatic port | Port occupied fails unless explicit fallback |
| HAM-SPEC-INT-032 | 11 | Offline eligible native and browser modes | Missing native graphics hardware produces clear mode report |
| HAM-SPEC-INT-033 | 12 | New original cartridge runs without changing cabinet code | Attempt to invoke arbitrary host code rejected |
| HAM-SPEC-INT-034 | 12 | Local chess opponent makes legal moves | Illegal move or search budget overrun safely handled |

