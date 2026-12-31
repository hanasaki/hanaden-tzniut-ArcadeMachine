<!-- (c) 2026-* Frederick Bloom -- uuidv7-extension-hanaden.spec.spectra -- Hanaden AI -->
<!--
  CROSS-REFERENCE — 4-File Specification Association
  ===================================================
  This specification exists in two formats and two locations (4 files total):

  Canonical (read-only reference copies):
    1. EXTERNAL-REFERENCES-READONLY-IMMUTABLE/uuidv7-extension-hanaden.spec.md
       Format: RFC-2119 prose style (1069 lines)
    2. EXTERNAL-REFERENCES-READONLY-IMMUTABLE/uuidv7-extension-hanaden.spec.spectra.md
       Format: SPECTRA formal encoding (681 lines)

  Competition working copies (evaluation-0001, Track A & Track B inputs):
    3. .../evaluation-0001/competition-rfc2119-vs-spectra/uuidv7-extension-hanaden.spec-rfc2119.md
       Byte-identical copy of file #1 — isolated input for Track A (RFC-only agents)
    4. THIS FILE — .../evaluation-0001/competition-rfc2119-vs-spectra/uuidv7-extension-hanaden.spec.spectra.md
       Byte-identical copy of file #2 — isolated input for Track B (SPECTRA-only agents)

  Both specifications describe the same system (Hanaden Hybrid UUIDv7 Extended
  Identifier) in different specification languages. The competition copies exist
  to enforce strict environment isolation per SpectraVsRfcCompetition.plan.md.
-->
---
filename-id:   uuidv7-extension-hanaden.spec
node-type:     SPEC
version:       0.0.1
status:        Active
author:        Frederick Bloom
copyright:     "(c) 2026-* Frederick Bloom"
sdlc-level:    SPEC
derived-from:  "PROJECT_HOME/boot/BOOTSTRAP.md#L49-L135"
companion:     "EXTERNAL-REFERENCES-READONLY-IMMUTABLE/uuidv7-extension-hanaden.spec.md"
description: >
  SPECTRA encoding of the Hanaden Hybrid UUIDv7 Extended Identifier
  specification. Serves as smoke test of the SPECTRA language for
  full spec + TDD + SDLC traceability documentation.
---

# HANADEN.Hybrid.UUIDv7 Identifier Specification (SPECTRA)

## SDLC Lineage

SPEC sdlc_lineage: PROC {
  TAG "traceability"

  DIAGRAM FLOWCHART derivation_hierarchy {
    ```mermaid
    flowchart TD
        STRAT["strat: Hanaden Ecosystem\nIdentifier Strategy"]:::strat
        DRIV["driv: Human-Readable\nSortable Identifiers"]:::driv
        MOTI["moti: RFC 9562 Compliance +\nMicrosecond Precision"]:::moti
        FEAT["feat: Hybrid UUIDv7 Codec System"]:::feat
        SPEC_BOOT["spec: BOOTSTRAP.md\n(L49-L135, authority)"]:::spec
        SPEC_THIS["spec: THIS FILE\n(.spectra, derived)"]:::spec_this

        STRAT --> DRIV --> MOTI --> FEAT
        FEAT --> SPEC_BOOT
        SPEC_BOOT -->|"extracted-from"| SPEC_THIS

        classDef strat fill:#003366,stroke:#001a33,color:#fff
        classDef driv fill:#004080,stroke:#002040,color:#fff
        classDef moti fill:#005599,stroke:#003366,color:#fff
        classDef feat fill:#0066b3,stroke:#004080,color:#fff
        classDef spec fill:#006600,stroke:#003300,color:#fff
        classDef spec_this fill:#008800,stroke:#004400,color:#fff
    ```
  }
}


## 1. Format Structure

SPEC format: DATA {
  TAG "REQ-SHAPE"

  -- The identifier is a concatenation of a UUIDv7-derived prefix and a
  -- Hanaden-specific suffix. Total length MUST NOT exceed 249 characters.

  VALIDATE {
    identifier.total_length MUST <= 249
    identifier.encoding     MUST == "ASCII"
  }

  SPEC prefix_structure: DATA {
    TAG "REQ-TS", "REQ-CSPRNG"

    -- UUIDv7 prefix: timestamp + entropy + version + variant

    VALIDATE {
      prefix.segment_count MUST == 6
      prefix.format        MUST match("YYYYMMDD-HHMMSS-uuuuuu-7xxx-Nxxx-xxxxxxxxxxxx")
    }
  }

  SPEC suffix_structure: DATA {
    TAG "REQ-SLUG", "REQ-CLASS"

    -- Hanaden suffix: slug.class[-semver].ext

    VALIDATE {
      suffix.slug          MUST match("[A-Z][A-Za-z0-9]*")
      suffix.slug.length   MUST be_in_range(1..187)
      suffix.class         MUST match("[a-z]{2,6}")
      suffix.ext           MUST be_in_range(1..6)
    }
  }

  DIAGRAM FLOWCHART segment_map {
    ```mermaid
    flowchart LR
        subgraph prefix["UUIDv7 Prefix -- bidirectional with RFC 9562"]
            direction LR
            A["YYYYMMDD"]:::std --> B["HHMMSS"]:::std --> C["uuuuuu"]:::ext
            C --> D["7xxx"]:::std --> E["Nxxx"]:::std --> F["xxxxxxxxxxxx"]:::std
        end
        subgraph suffix["Hanaden Suffix -- LOST on to-standard"]
            direction LR
            G["slug"]:::req --> H["[-NNN]"]:::opt --> I["[.prefix]"]:::opt
            I --> J[".class"]:::req --> K["[-semver]"]:::opt --> L[".ext"]:::req
        end
        prefix --> suffix

        classDef std fill:#e0e0e0,stroke:#333,color:#000
        classDef ext fill:#cc0066,stroke:#660033,color:#fff
        classDef req fill:#0066cc,stroke:#003366,color:#fff
        classDef opt fill:#6699cc,stroke:#336699,color:#fff
    ```
  }
}


## 2. Timestamp Generation

SPEC timestamp: FUNC {
  TAG "REQ-TS", "REQ-US"

  VERIFY {
    timestamp.source     MUST == "OS_CLOCK_UTC"
    timestamp.format     MUST match("[0-9]{8}-[0-9]{6}-[0-9]{6}")
    timestamp.precision  MUST == "microsecond"
    timestamp.digits     MUST == 6
  }

  SPEC reject_truncated: FUNC {
    TAG "REQ-FULLTS"

    GIVEN { input = "20261012-140430" }
    WHEN  { result = codec.generate(timestamp: input) }
    THEN  { result.exit_code MUST_NOT == 0 }
    AND   { result.stderr MUST contain("microsecond") }
  }
}


## 3. Entropy Generation

SPEC entropy: FUNC {
  TAG "REQ-CSPRNG", "REQ-VER", "REQ-VAR"

  VERIFY {
    entropy.source       MUST == "/dev/urandom"
    entropy.byte_count   MUST == 10
    entropy.rejection    MUST_NOT be("loop-based")
  }

  SPEC version_nibble: FUNC {
    TAG "REQ-VER"

    VERIFY for_each(generated_ids) {
      id.ver[0] MUST == '7'
    }
  }

  SPEC variant_nibble: FUNC {
    TAG "REQ-VAR"

    VERIFY for_each(generated_ids) {
      id.var[0] MUST be_in_range('8'..'b')
    }
  }
}


## 4. Class Glossary

SPEC class_glossary: DATA {
  TAG "REQ-CLASS"

  -- 35 classes aligned with BOOTSTRAP.md L73-L111.

  TABLE known_classes {
    | class  | description                  |
    | "arch"   | architecture document          |
    | "bom"    | bill of materials              |
    | "bstorm" | brainstorm                     |
    | "cert"   | certification                  |
    | "ci"     | continuous integration         |
    | "collab" | collaboration                  |
    | "config" | configuration                  |
    | "db"     | database                       |
    | "design" | design document                |
    | "driv"   | driver (SDLC hierarchy)        |
    | "feat"   | feature (SDLC hierarchy)       |
    | "flow"   | workflow                       |
    | "guide"  | guide                          |
    | "impl"   | implementation                 |
    | "index"  | document index/manifest        |
    | "infra"  | infrastructure                 |
    | "integ"  | integration                    |
    | "log"    | log/journal                    |
    | "meta"   | meta-document                  |
    | "metric" | metrics/observability          |
    | "moti"   | motivator (SDLC hierarchy)     |
    | "plan"   | plan                           |
    | "proto"  | protocol                       |
    | "recov"  | recovery artifact              |
    | "ref"    | reference                      |
    | "report" | report                         |
    | "review" | review                         |
    | "rfc"    | request for comments           |
    | "rule"   | rule/policy                    |
    | "schema" | schema                         |
    | "sec"    | security                       |
    | "spec"   | specification (SDLC hierarchy) |
    | "strat"  | strategy (SDLC hierarchy)      |
    | "system" | system specification           |
    | "tst"    | test                           |
    | "tstsu"  | test suite                     |
    | "wi"     | work item/task                 |
  }

  VALIDATE {
    known_classes.count MUST == 36
  }
}


## 5. Extension Prefixes

SPEC extension_prefixes: DATA {
  TAG "REQ-PREFIX"

  -- An extension prefix is an optional dot-separated token between slug
  -- and class. It qualifies the class without replacing it. Prefix chars
  -- + 1 (dot) reduce max slug length.

  TABLE known_prefixes {
    | prefix     | chars_added | max_slug | description                              |
    | "ai-hitl"  | 9           | 178      | AI-HITL collaboration protocol           |
    | "spectra"  | 8           | 179      | SPECTRA specification language (compilable source) |
    | "behav"    | 6           | 181      | Behavioral pattern qualifier (sub-prefix before spec) |
    | "struct"   | 7           | 180      | Structural contract qualifier (sub-prefix before spec) |
  }

  VALIDATE {
    known_prefixes.count MUST == 4
  }

  DIAGRAM FLOWCHART prefix_composition {
    ```mermaid
    flowchart LR
        subgraph std["Standard"]
            A1["{uuid}-{slug}"]:::slug --> B1[".class"]:::cls --> C1[".ext"]:::ext
        end
        subgraph pref["With prefix"]
            A2["{uuid}-{slug}"]:::slug --> P2[".prefix"]:::pref --> B2[".class"]:::cls --> C2[".ext"]:::ext
        end
        subgraph spectra["SPECTRA with sub-prefix"]
            A3["{uuid}-{slug}"]:::slug --> P3[".spectra"]:::pref --> Q3[".behav"]:::subpref --> B3[".spec"]:::cls --> C3[".md"]:::ext
        end

        classDef slug fill:#0066cc,stroke:#003366,color:#fff
        classDef pref fill:#cc6600,stroke:#663300,color:#fff
        classDef subpref fill:#cc9900,stroke:#664d00,color:#fff
        classDef cls fill:#006600,stroke:#003300,color:#fff
        classDef ext fill:#666,stroke:#333,color:#fff
    ```
  }
}


## 6. Codec Operations

SPEC codec: FUNC {
  TAG "REQ-DISPATCH"
  PROVIDER process { binary: "./scripts/hanaden-hybrid-uuidv7-codec-v0.1.1.sh" }

  SETUP {
    PROVISION process {
      binary: "./scripts/hanaden-hybrid-uuidv7-codec-v0.1.1.sh"
      mode:   "executable"
    }
  }

  -- 5.1 CLI Behavior Contract

  SPEC cli_behavior: PROC {
    TAG "REQ-EXIT"

    DIAGRAM FSM exit_codes {
      ```mermaid
      flowchart TD
          START(["CLI invocation"]):::neutral --> PA["ParseArgs"]:::neutral
          PA -->|"valid verb + options"| DISP["Dispatch"]:::neutral
          PA -->|"unknown verb / bad option"| EX2["Exit 2"]:::err

          DISP --> GEN["generate"]:::verb
          DISP --> PAR["parse"]:::verb
          DISP --> VAL["validate"]:::verb
          DISP --> TOS["to-standard"]:::verb
          DISP --> FRS["from-standard"]:::verb

          GEN -->|"success"| EX0["Exit 0"]:::ok
          GEN -->|"fatal"| EXF["Fatal"]:::fatal

          classDef neutral fill:#555,stroke:#333,color:#fff
          classDef verb fill:#336699,stroke:#1a3d5c,color:#fff
          classDef ok fill:#006600,stroke:#003300,color:#fff
          classDef err fill:#cc0000,stroke:#800000,color:#fff
          classDef fatal fill:#660000,stroke:#330000,color:#fff
      ```
    }

    TABLE exit_code_contract {
      | exit | meaning               | when                                          |
      | 0    | "Success"             | "Operation completed, output on stdout"       |
      | 1    | "Validation failure"  | "Input does not match expected format"        |
      | 2    | "Usage error"         | "Missing required args, unknown verb/option"  |
      | 127  | "Fatal"               | "CSPRNG failure, clock failure"               |
    }
  }

  -- 5.2 Dispatch Table

  SPEC dispatch: FUNC {
    TAG "REQ-DISPATCH"

    TABLE verbs {
      | verb           | expected_exit |
      | "generate"     | 0             |
      | "parse"        | 0             |
      | "validate"     | 0             |
      | "to-standard"  | 0             |
      | "from-standard"| 0             |
      | "spec.list"    | 0             |
      | "spec.print"   | 0             |
      | "decision.list"| 0             |
      | "decision.print"| 0            |
    }

    VERIFY for_each(verbs) {
      process.execute(verb, "--help").exit_code MUST_NOT == 127
    }
  }
}


## 7. Happy Path Tests

SPEC happy_path: FUNC {

  SPEC generate_basic: FUNC {
    TAG "REQ-SHAPE", "REQ-TS", "H1"
    GIVEN { slug = "TestSlug"; class = "spec" }
    WHEN  { result = codec.generate(slug: slug, class: class) }
    THEN  { result.exit_code MUST == 0 }
    AND   { result.stdout MUST match("[0-9]{8}-[0-9]{6}-[0-9]{6}-7[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}-TestSlug\\.spec\\.md") }
  }

  SPEC generate_with_timestamp: FUNC {
    TAG "REQ-TS", "H2"
    GIVEN { ts = "20261012-140430-654321" }
    WHEN  { result = codec.generate(slug: "A", class: "spec", timestamp: ts) }
    THEN  { result.stdout MUST start_with("20261012-140430-654321-") }
  }

  SPEC parse_output: FUNC {
    TAG "REQ-PARSE", "H3"
    GIVEN { fixture = "20261012-140430-123456-7a3f-b012-1234abcd5678-TestSlug.arch-0.0.1.md" }
    WHEN  { fields = codec.parse(fixture) }
    THEN  { fields.ts_date MUST == "20261012" }
    AND   { fields.ts_time MUST == "140430" }
    AND   { fields.ts_us   MUST == "123456" }
    AND   { fields.slug    MUST == "TestSlug" }
    AND   { fields.class   MUST == "arch" }
    AND   { fields.semver  MUST == "0.0.1" }
    AND   { fields.ext     MUST == "md" }
  }

  SPEC validate_fixture: FUNC {
    TAG "REQ-VALID", "H4"
    GIVEN { fixture = "20261012-140430-123456-7a3f-b012-1234abcd5678-TestSlug.arch-0.0.1.md" }
    WHEN  { result = codec.validate(fixture) }
    THEN  { result.exit_code MUST == 0 }
    AND   { result.stdout MUST contain("VALID") }
  }

  SPEC to_standard: FUNC {
    TAG "REQ-TOSTANDARD", "H5"
    GIVEN { fixture = "20261012-140430-123456-7a3f-b012-1234abcd5678-TestSlug.arch-0.0.1.md" }
    WHEN  { result = codec.to_standard(fixture) }
    THEN  { result.exit_code MUST == 0 }
    AND   { result.stdout MUST match("[0-9a-f]{8}-[0-9a-f]{4}-7[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}") }
  }

  SPEC from_standard: FUNC {
    TAG "REQ-FROMSTANDARD", "H6"
    GIVEN { uuid = "01a1306d-e22b-7a3f-b012-1234abcd5678" }
    WHEN  { result = codec.from_standard(uuid, slug: "TestSlug", class: "arch") }
    THEN  { result.exit_code MUST == 0 }
    AND   { result.stdout MUST contain("TestSlug.arch") }
  }
}


## 8. Unhappy Path Tests

SPEC unhappy_path: FUNC {

  TABLE error_cases {
    | test_id | verb           | args                                   | expected_exit |
    | "U1"    | "validate"     | "totally-not-a-uuid"                   | 1             |
    | "U2"    | "generate"     | "--slug X --class spec --timestamp 20261012-140430" | 2   |
    | "U3"    | "from-standard"| "01a1306d-e22b-7a3f-b012-1234abcd5678" | 2             |
    | "U4"    | "generate"     | "--class spec"                         | 2             |
    | "U5"    | "generate"     | "--slug X"                             | 2             |
    | "U6"    | "parse"        | ""                                     | 1             |
  }

  VERIFY for_each(error_cases) {
    process.execute(verb, args).exit_code MUST == expected_exit
  }
}


## 9. Entropy Tests

SPEC entropy_tests: FUNC {
  TAG "REQ-CSPRNG"

  SPEC csprng_nibble_distribution: FUNC {
    TAG "E1"
    GIVEN { ids = codec.generate_n(100, slug: "E", class: "tst") }
    WHEN  { nibbles = extract_random_nibbles(ids) }
    THEN  { nibbles SHOULD have_all_hex_digits }
  }

  SPEC version_nibble_check: FUNC {
    TAG "E2"
    VERIFY for_each(generated_ids) {
      id.field("ver")[0] MUST == '7'
    }
  }

  SPEC variant_nibble_check: FUNC {
    TAG "E3"
    VERIFY for_each(generated_ids) {
      id.field("var")[0] MUST be_in_range('8'..'b')
    }
  }
}


## 10. Roundtrip Tests

SPEC roundtrip: FUNC {

  SPEC generate_parse: FUNC {
    TAG "R1"
    GIVEN { id = codec.generate(slug: "Round", class: "tst") }
    WHEN  { fields = codec.parse(id) }
    THEN  { fields.slug  MUST == "Round" }
    AND   { fields.class MUST == "tst" }
    AND   { fields.ext   MUST == "md" }
  }

  SPEC generate_validate: FUNC {
    TAG "R2"
    GIVEN { id = codec.generate(slug: "Valid", class: "tst") }
    WHEN  { result = codec.validate(id) }
    THEN  { result.exit_code MUST == 0 }
    AND   { result.stdout MUST contain("VALID") }
  }

  SPEC full_roundtrip: FUNC {
    TAG "R3"
    GIVEN { id_a = codec.generate(slug: "Trip", class: "tst") }
    WHEN  { standard = codec.to_standard(id_a) }
    AND   { id_b = codec.from_standard(standard, slug: "Trip", class: "tst") }
    THEN  { id_b.ts_date MUST == id_a.ts_date }
    AND   { id_b.ts_time MUST == id_a.ts_time }
    AND   { id_b.ts_us[3..6] MUST == "000" }
  }
}


## 11. Sort Order Tests

SPEC sort_order: FUNC {
  TAG "REQ-SORT"

  SPEC lexicographic_equals_chronological: FUNC {
    TAG "S1"
    GIVEN { ids = generate_ids_at_intervals(count: 10, interval: 1s) }
    WHEN  { sorted = shell_sort(ids) }
    THEN  { sorted MUST == ids }
  }

  SPEC sub_second_ordering: FUNC {
    TAG "S2"
    TABLE timestamps {
      | ts                        |
      | "20261012-140430-100000"  |
      | "20261012-140430-200000"  |
      | "20261012-140430-300000"  |
    }
    GIVEN { ids = generate_for_each(timestamps, slug: "S", class: "tst") }
    WHEN  { sorted = shell_sort(ids) }
    THEN  { sorted MUST == ids }
  }
}


## 12. Collision Resistance Tests

SPEC collision: FUNC {
  TAG "REQ-CSPRNG"

  SPEC rapid_mints_unique: FUNC {
    TAG "C1"
    GIVEN { ids = codec.generate_n(10, slug: "C", class: "tst") }
    THEN  { unique(ids).count MUST == 10 }
  }

  SPEC same_timestamp_unique: FUNC {
    TAG "C2"
    GIVEN { ids = codec.generate_n(10, slug: "C", class: "tst", timestamp: "20261012-140430-000000") }
    THEN  { unique(ids).count MUST == 10 }
  }
}


## 13. Boundary and Limit Tests

SPEC boundaries: FUNC {
  TAG "REQ-LEN", "REQ-SLUG"

  TABLE boundary_cases {
    | test_id | slug_len | expected_exit | description            |
    | "B1"    | 187      | 0             | "max slug exactly 187" |
    | "B2"    | 188      | 2             | "slug too long"        |
    | "B3"    | 185      | 0             | "exactly 249 total"    |
    | "B4"    | 186      | 2             | "250 total"            |
    | "B8"    | 1        | 0             | "single-char slug"     |
  }

  VERIFY for_each(boundary_cases) {
    codec.generate(slug: "A" * slug_len, class: "wi").exit_code MUST == expected_exit
  }

  TABLE time_boundaries {
    | test_id | timestamp                  | expected_exit |
    | "B5"    | "20261012-000000-000000"   | 0             |
    | "B6"    | "20261012-235959-999999"   | 0             |
    | "B9"    | "20261012-140430-000000"   | 0             |
    | "B10"   | "20261012-140430-999999"   | 0             |
  }

  VERIFY for_each(time_boundaries) {
    codec.generate(slug: "B", class: "tst", timestamp: timestamp).exit_code MUST == expected_exit
  }
}


## 14. Input Validation Tests

SPEC input_validation: FUNC {
  TAG "REQ-SLUG", "REQ-CLASS"

  TABLE validation_cases {
    | test_id | slug        | class    | expected_behavior |
    | "V1"    | "Test Slug" | "spec"   | "error"           |
    | "V4"    | "Test"      | "toolong"| "error_or_warn"   |
    | "V5"    | "Test"      | "x"      | "error_or_warn"   |
    | "V6"    | "Test"      | "a-b"    | "error"           |
    | "V11"   | ""          | "spec"   | "error"           |
  }

  SPEC spaces_in_slug: FUNC {
    TAG "V1"
    GIVEN { slug = "Test Slug" }
    WHEN  { result = codec.generate(slug: slug, class: "spec") }
    THEN  { result.exit_code MUST_NOT == 0 }
  }

  SPEC empty_slug: FUNC {
    TAG "V11"
    GIVEN { slug = "" }
    WHEN  { result = codec.generate(slug: slug, class: "spec") }
    THEN  { result.exit_code MUST_NOT == 0 }
  }
}


## 15. Filesystem Safety Tests

SPEC filesystem_safety: FUNC {
  TAG "REQ-FSSAFE"

  SPEC linux_safe: FUNC {
    TAG "F1"
    GIVEN { id = codec.generate(slug: "Safe", class: "tst") }
    THEN  { id MUST_NOT contain("/") }
    AND   { id MUST_NOT contain("\0") }
  }

  SPEC windows_safe: FUNC {
    TAG "F3"
    GIVEN { id = codec.generate(slug: "Safe", class: "tst") }
    THEN  { id MUST_NOT match("[<>:\"/\\|?*]") }
    AND   { id.length MUST <= 255 }
  }
}


## 16. Deterministic Timestamp Tests

SPEC deterministic_ts: FUNC {
  TAG "REQ-TS"

  SPEC fixed_timestamp_prefix: FUNC {
    TAG "D1"
    GIVEN { ts = "20261012-140430-654321" }
    WHEN  { id1 = codec.generate(slug: "D", class: "tst", timestamp: ts) }
    AND   { id2 = codec.generate(slug: "D", class: "tst", timestamp: ts) }
    THEN  { id1 MUST start_with("20261012-140430-654321-") }
    AND   { id2 MUST start_with("20261012-140430-654321-") }
    AND   { id1 MUST_NOT == id2 }
  }
}


## 17. Conversion Data Flow

SPEC conversion: PROC {
  TAG "REQ-TOSTANDARD", "REQ-FROMSTANDARD"

  DIAGRAM FLOWCHART data_flow {
    ```mermaid
    flowchart LR
        subgraph encode["Encode (generate)"]
            direction LR
            OS["OS Clock"]:::src --> TS["timestamp"]
            RNG["/dev/urandom"]:::src --> ENT["entropy"]
            TS --> PREF["prefix"]
            ENT -->|"ver=7, var=10"| PREF
            SLUG["slug + class"]:::input --> SUFF["suffix"]
            PREF --> ID["full identifier"]:::id
            SUFF --> ID
        end

        subgraph convert["Convert"]
            direction LR
            HYB["hybrid"]:::id -->|"to-standard"| STD["standard UUID"]:::lossy
            STD -->|"from-standard + slug + class"| HYB2["hybrid (padded)"]:::lossy
        end

        classDef src fill:#006600,stroke:#003300,color:#fff
        classDef input fill:#336699,stroke:#1a3d5c,color:#fff
        classDef id fill:#0066cc,stroke:#003366,color:#fff
        classDef lossy fill:#cc6600,stroke:#994d00,color:#fff
    ```
  }

  VERIFY {
    conversion.to_standard      MUST be("lossy")
    conversion.from_standard    MUST be("padded")
    conversion.sub_ms_precision MUST be("lost")
    conversion.random_fields    MUST be("verbatim")
  }

  TABLE loss_summary {
    | direction      | timestamp    | random  | suffix   | sub_ms   |
    | "to-standard"  | "lossless"   | "copy"  | "LOST"   | "LOST"   |
    | "from-standard"| "lossless"   | "copy"  | "input"  | "PADDED" |
  }
}


## 18. Concrete Test Vectors

SPEC concrete_vectors: FUNC {
  TAG "cross-implementation"

  FIXTURE fixture_id = "20261012-140430-123456-7a3f-b012-1234abcd5678-TestSlug.arch-0.0.1.md"

  SPEC to_standard_vector: FUNC {
    GIVEN { input = fixture_id }
    WHEN  { result = codec.to_standard(input) }
    THEN  { result.stdout MUST match("[0-9a-f]{8}-[0-9a-f]{4}-7a3f-b012-1234abcd5678") }
  }

  SPEC from_standard_roundtrip: FUNC {
    GIVEN { input = fixture_id }
    WHEN  { standard = codec.to_standard(input) }
    AND   { hybrid = codec.from_standard(standard, slug: "TestSlug", class: "arch") }
    THEN  { hybrid.ts_date   MUST == "20261012" }
    AND   { hybrid.ts_time   MUST == "140430" }
    AND   { hybrid.ts_us[3..6] MUST == "000" }
    AND   { hybrid.ver       MUST == "7a3f" }
    AND   { hybrid.var       MUST == "b012" }
    AND   { hybrid.payload   MUST == "1234abcd5678" }
  }
}


## 19. Requirement Traceability

SPEC traceability: PROC {
  TAG "governance"

  TABLE requirement_to_test {
    | req_id          | requirement                        | test_ids                            |
    | "REQ-TS"        | "Timestamp from OS clock"          | "H1, H2, D1, D2, B5, B6"           |
    | "REQ-US"        | "Microsecond 6-digit field"        | "H1, B9, B10, R1"                   |
    | "REQ-CSPRNG"    | "Entropy from CSPRNG"              | "E1, E2, E3, C1, C2"               |
    | "REQ-VER"       | "Version nibble = 7"               | "E2"                                |
    | "REQ-VAR"       | "Variant nibble in [89ab]"         | "E3"                                |
    | "REQ-SLUG"      | "CamelCase slug, <= 187 chars"     | "V1, V11, B1, B2, B8"              |
    | "REQ-CLASS"     | "Class 2-6 chars, no hyphens"      | "V4, V5, V6"                        |
    | "REQ-LEN"       | "Total length <= 249"              | "B1, B2, B3, B4"                    |
    | "REQ-SHAPE"     | "Output matches SHAPE_RE"          | "H1, R2"                            |
    | "REQ-PARSE"     | "Parse extracts all fields"        | "H3, R1, D2"                        |
    | "REQ-VALID"     | "Validate checks time/dots/len"    | "H4, U1"                            |
    | "REQ-TOSTANDARD"| "Lossy conversion, warns LOST"     | "H5, R3"                            |
    | "REQ-FROMSTANDARD"| "Padded conversion, requires slug"| "H6, U3, R3"                       |
    | "REQ-FULLTS"    | "Reject truncated timestamp"       | "U2"                                |
    | "REQ-EXIT"      | "Exit code contract"               | "U1-U6, H1-H6"                     |
    | "REQ-SORT"      | "Lexicographic == chronological"   | "S1, S2"                            |
    | "REQ-DISPATCH"  | "All verbs implemented"            | "dispatch"                          |
    | "REQ-FSSAFE"    | "Filesystem-safe output"           | "F1, F3"                            |
  }

  VALIDATE {
    requirement_to_test.every_row.test_ids MUST_NOT be_empty
  }
}
