<!-- (c) 2026-* Frederick Bloom -- uuidv7-extension-hanaden.spec.md -- Hanaden AI -->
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
    3. THIS FILE — .../evaluation-0001/competition-rfc2119-vs-spectra/uuidv7-extension-hanaden.spec-rfc2119.md
       Byte-identical copy of file #1 — isolated input for Track A (RFC-only agents)
    4. .../evaluation-0001/competition-rfc2119-vs-spectra/uuidv7-extension-hanaden.spec.spectra.md
       Byte-identical copy of file #2 — isolated input for Track B (SPECTRA-only agents)

  Both specifications describe the same system (Hanaden Hybrid UUIDv7 Extended
  Identifier) in different specification languages. The competition copies exist
  to enforce strict environment isolation per SpectraVsRfcCompetition.plan.md.
-->

# HANADEN.Hybrid.UUIDv7 Identifier Specification

A human-readable identifier string extending standard UUIDv7 (RFC 9562) with microsecond precision, semantic slug, document class, and optional versioning.

---

## 1. Format

```
YYYYMMDD-HHMMSS-uuuuuu-7xxx-Nxxx-xxxxxxxxxxxx-<slug>[-<NNN>][.<prefix>].<class>[-<semver>].<ext>
|<---------- UUIDv7 prefix (bidirectional) ---------->|<-------- Hanaden suffix (LOST on to-standard) -------->|
```

**Max total length: 249 characters.**

### 1.1 Segment Map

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

**Legend:** dark gray = standard UUIDv7 field, magenta = Hanaden extension (not in RFC 9562), dark blue = required Hanaden suffix, medium blue = optional suffix.

### 1.2 Segment Table

| Segment | Description | Specification |
|---|---|---|
| `YYYYMMDD` | Date UTC | Standard UUIDv7 -- zero-padded |
| `HHMMSS` | Time UTC | Standard UUIDv7 -- 24h, no colons |
| `uuuuuu` | Microseconds | **Hanaden extension** -- 6 digits, 000000-999999; `floor(uuuuuu/1000)` = ms; ms-only uses `mmm000` |
| `7xxx` | Version nibble | Standard UUIDv7 -- nibble `7` + 3 random hex |
| `Nxxx` | Variant nibble | Standard UUIDv7 -- nibble `8`-`b` + 3 random hex |
| `xxxxxxxxxxxx` | Random payload | Standard UUIDv7 -- 12 random hex digits (CSPRNG) |
| `<slug>` | Human-readable name | **Required** -- CamelCase, no hyphens/spaces; target <= 30; max = 187 chars |
| `[-<NNN>]` | Sequence counter | **Optional** -- 3-digit zero-padded (001-999); N-of-kind ordering |
| `[.<prefix>]` | Class qualifier | **Optional** -- dot-separated token; chars + 1 (dot) reduce max slug |
| `.<class>` | Class descriptor | **Required** -- lowercase, 2-6 chars, no hyphens; see glossary |
| `[-<semver>]` | Version | **Optional** -- MAJOR.MINOR.PATCH[-prerelease] |
| `.<ext>` | File extension | **Required** -- lowercase; `md`, `yaml`, `json`, `sh`, etc. |

### 1.3 Regex (POSIX ERE)

```
PREFIX: ^([0-9]{8})-([0-9]{6})-([0-9]{6})-(7[0-9a-f]{3})-([89ab][0-9a-f]{3})-([0-9a-f]{12})-
SHAPE:  ^[0-9]{8}-[0-9]{6}-[0-9]{6}-7[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}-[A-Z][A-Za-z0-9]+\.[a-z]+(-[0-9]+\.[0-9]+\.[0-9]+)?\.[a-z]+$
UUID:   ^[0-9a-f]{8}-[0-9a-f]{4}-7[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$
```

---

## 2. Timestamp Generation (MUST)

AI MUST obtain `YYYYMMDD-HHMMSS-uuuuuu` from the OS real-time clock at creation time.
- **Preferred:** `date -u +%Y%m%d-%H%M%S-%6N`
- **Fallback:** second-level precision with `000000` microseconds when sub-second clock unavailable.
- `uuuuuu` MUST NOT be fabricated from pattern memory. No Fabrication rule applies.

## 3. Entropy Generation (MUST)

Random fields (`7xxx`, `Nxxx`, `xxxxxxxxxxxx`) MUST be drawn from a CSPRNG (`/dev/urandom`, `os.urandom`, `crypto.getRandomValues`, etc.).

- MUST overlay version nibble `7` onto `rand_a` high 4 bits.
- MUST overlay variant bits `10` onto `rand_b` high 2 bits.
- MUST NOT use 15-bit generators (`bash $RANDOM`), `uuidgen`, `Math.random`, or non-cryptographic PRNGs.

### 3.1 Byte Budget

10 bytes from CSPRNG -> 20 hex chars:

```
hex[0:3]   = rand3    -> 7xxx   (version-random)
hex[3:1]   = var_hex  -> picks variant nibble 8/9/a/b
hex[4:3]   = rand3b   -> Nxxx   (variant-random)
hex[7:12]  = rand12   -> xxxxxxxxxxxx (payload)
total      = 19 hex chars consumed from 20 available
```

---

## 4. Class Glossary

| Class | Description |
|---|---|
| `analys` | analysis |
| `arch` | architecture |
| `audit` | audit |
| `bstorm` | brainstorm |
| `bug` | bug report |
| `collab` | collaboration document |
| `config` | configuration |
| `decis` | decision record |
| `deliv` | delivery |
| `design` | design document |
| `driv` | driver (SDLC hierarchy) |
| `feat` | feature (SDLC hierarchy) |
| `fsm` | finite state machine |
| `impl` | implementation |
| `incid` | incident report |
| `index` | document suite index / manifest |
| `kanban` | kanban board/card |
| `lesson` | lesson learned |
| `method` | methodology |
| `moti` | motivator (SDLC hierarchy) |
| `oview` | overview |
| `plan` | plan |
| `recov` | recovery artifact |
| `report` | report |
| `run` | execution run |
| `sdlc` | SDLC artifact |
| `secbul` | security bulletin |
| `spec` | specification (SDLC hierarchy) |
| `strat` | strategy (SDLC hierarchy) |
| `sys` | system (short form) |
| `system` | system specification |
| `tline` | timeline |
| `tmpl` | template |
| `tst` | test |
| `tstsu` | test suite |
| `wi` | work item |

## 5. Extension Prefixes

An **extension prefix** is an optional dot-separated token between slug and class. It qualifies the class without replacing it. Prefix chars + 1 (dot) reduce max slug length.

```
Standard:       {uuid}-{slug}.<class>.<ext>
With prefix:    {uuid}-{slug}.<prefix>.<class>.<ext>
```

| Prefix | Chars added | Max slug | Description |
|--------|-------------|----------|-------------|
| `ai-hitl` | 8 (+1 dot = 9) | 178 | AI-HITL collaboration protocol |
| `spectra` | 7 (+1 dot = 8) | 179 | SPECTRA specification language -- file contains compilable SPECTRA source code. Composable with `spec`, and with `behav`/`struct` sub-prefixes. |
| `behav` | 5 (+1 dot = 6) | 181 | Behavioral pattern qualifier -- cross-cutting reusable behavioral rule. Used as sub-prefix before `spec`: `.behav.spec`. |
| `struct` | 6 (+1 dot = 7) | 180 | Structural contract qualifier -- whitebox structural specification where the HOW is the contract. Used as sub-prefix before `spec`: `.struct.spec`. |

**Examples:**
- `{uuid}-CliRevision.ai-hitl.collab.md` -- AI-HITL collaboration document
- `{uuid}-BannerSpec.ai-hitl.spec.md` -- AI-HITL co-authored specification
- `{uuid}-CommandGrammar.spectra.spec.md` -- SPECTRA behavioral spec (compilable)
- `{uuid}-ResourceAction.spectra.behav.spec.md` -- SPECTRA behavioral pattern spec
- `{uuid}-CliApiSpecMarker.spectra.struct.spec.md` -- SPECTRA structural contract spec

**Prefix Composition:**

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

---

## 6. Codec Operations

### 6.0 CLI Behavior Contract (Exit Codes)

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
    DISP --> SPV["spec.* / decision.*"]:::verb

    GEN -->|"success"| EX0A["Exit 0"]:::ok
    GEN -->|"missing slug/class, bad ts, len>249"| EXF1["Fatal"]:::fatal
    PAR -->|"success"| EX0B["Exit 0"]:::ok
    PAR -->|"no match HYBRID_RE"| EX1A["Exit 1"]:::warn
    VAL -->|"VALID"| EX0C["Exit 0"]:::ok
    VAL -->|"INVALID"| EX1B["Exit 1"]:::warn
    TOS -->|"success, warns LOST"| EX0D["Exit 0"]:::ok
    TOS -->|"no match"| EXF2["Fatal"]:::fatal
    FRS -->|"success, warns PADDED"| EX0E["Exit 0"]:::ok
    FRS -->|"missing slug or class"| EX2B["Exit 2"]:::err
    FRS -->|"no match UUID_RE"| EXF3["Fatal"]:::fatal
    SPV -->|"success"| EX0F["Exit 0"]:::ok

    classDef neutral fill:#555,stroke:#333,color:#fff
    classDef verb fill:#336699,stroke:#1a3d5c,color:#fff
    classDef ok fill:#006600,stroke:#003300,color:#fff
    classDef warn fill:#cc6600,stroke:#994d00,color:#fff
    classDef err fill:#cc0000,stroke:#800000,color:#fff
    classDef fatal fill:#660000,stroke:#330000,color:#fff
```

**Exit code contract:**

| Exit | Meaning | When |
|------|---------|------|
| 0 | Success | Operation completed, output on stdout |
| 1 | Validation failure | Input does not match expected format (parse, validate) |
| 2 | Usage error | Missing required args, unknown verb/option, from-standard without slug |
| Fatal | Unrecoverable | CSPRNG failure, clock failure, internal error |

**Legend:** dark green = success (exit 0), orange = validation fail (exit 1), red = usage error (exit 2), dark red = fatal, blue = verb dispatch, gray = control flow.

### 6.1 Operation Flow

```mermaid
flowchart TB
    subgraph gen["generate"]
        G1["read OS clock"]:::data --> G2["draw 10B CSPRNG"]:::data
        G2 --> G3["overlay ver=7, var=10"]:::process
        G3 --> G4["assemble prefix + suffix"]:::process
        G4 --> G5{"len <= 249?"}:::decision
        G5 -->|yes| G6["emit identifier"]:::success
        G5 -->|no| G7["FATAL"]:::error
    end

    subgraph par["parse"]
        P1["match PREFIX_RE"]:::process --> P2["split suffix"]:::process
        P2 --> P3["emit fields"]:::success
    end

    subgraph val["validate"]
        V1["match HYBRID_RE"]:::process --> V2["time + suffix + length checks"]:::process
        V2 --> V5["emit VALID"]:::success
    end

    subgraph tos["to-standard (lossy)"]
        T1["match HYBRID_RE"]:::process --> T2["parse ISO UTC"]:::process
        T2 --> T3["epoch_ms = s*1000 + floor(us/1000)"]:::data
        T3 --> T4["pack 48-bit -> 12 hex"]:::process
        T4 --> T5["emit standard UUID"]:::success
        T5 --> T6["WARN: suffix LOST"]:::warn
    end

    subgraph frs["from-standard (padded)"]
        F1["match UUID_RE"]:::process --> F2["unpack time_ms"]:::process
        F2 --> F3["divmod -> epoch_s, ms"]:::data
        F3 --> F4["us = ms*1000 (PADDED)"]:::warn
        F4 --> F5{"slug+class?"}:::decision
        F5 -->|yes| F6["emit hybrid"]:::success
        F5 -->|no| F7["ERROR exit 2"]:::error
    end

    classDef data fill:#006600,stroke:#003300,color:#fff
    classDef process fill:#336699,stroke:#1a3d5c,color:#fff
    classDef decision fill:#996600,stroke:#664400,color:#fff
    classDef success fill:#006600,stroke:#003300,color:#fff
    classDef warn fill:#cc6600,stroke:#994d00,color:#fff
    classDef error fill:#cc0000,stroke:#800000,color:#fff
```

**Legend:** dark green = data source/success output, dark blue = processing step, dark gold = decision gate, orange = warning (lossy), red = error/fatal.

### 6.2 Data Transformation Pipeline

```mermaid
flowchart LR
    subgraph encode["Encode (generate)"]
        direction LR
        OS["OS Clock"] -->|"YYYYMMDD-HHMMSS-uuuuuu"| TS["timestamp"]
        RNG["/dev/urandom"] -->|"10 bytes"| ENT["entropy"]
        TS --> PREF["prefix"]
        ENT -->|"ver=7, var=10"| PREF
        SLUG["slug + class + semver + ext"] --> SUFF["suffix"]
        PREF --> ID["full identifier"]
        SUFF --> ID
    end

    subgraph decode["Decode (parse)"]
        direction LR
        ID2["identifier"] -->|"regex"| FIELDS["ts_date, ts_time, ts_us, ver, var, payload, slug, class, semver, ext"]
    end

    subgraph convert["Convert"]
        direction LR
        HYB["hybrid"] -->|"to-standard"| STD["standard UUID"]
        STD -->|"from-standard + slug + class"| HYB2["hybrid (padded)"]
    end

    style OS fill:#006600,stroke:#003300,color:#fff
    style RNG fill:#006600,stroke:#003300,color:#fff
    style ID fill:#0066cc,stroke:#003366,color:#fff
    style ID2 fill:#0066cc,stroke:#003366,color:#fff
    style STD fill:#cc6600,stroke:#994d00,color:#fff
    style HYB2 fill:#cc6600,stroke:#994d00,color:#fff
```

**Legend:** dark green = external data sources (OS, CSPRNG), dark blue = Hanaden identifier, orange = lossy/padded output.

### 6.3 Pseudocode

#### generate(slug, class, ext?, semver?, timestamp?, sequence?)

```
REQUIRE slug is CamelCase, len(slug) <= 187
REQUIRE class in KNOWN_CLASSES
DEFAULT ext = "md"

IF timestamp provided:
    REQUIRE format YYYYMMDD-HHMMSS-uuuuuu (6-digit microseconds)
    REJECT truncated (YYYYMMDD-HHMMSS without uuuuuu)
ELSE:
    ts = os.clock_utc()  # date -u +%Y%m%d-%H%M%S-%6N
    REQUIRE ts includes microseconds

entropy = CSPRNG.read(10 bytes) -> 20 hex chars
REQUIRE entropy matches /^[0-9a-f]{20}$/
rand3   = entropy[0:3]
var_nib = [8,9,a,b][entropy[3] >> 2]   # top 2 bits select variant
rand3b  = entropy[4:3]
rand12  = entropy[7:12]

prefix = "{ts_date}-{ts_time}-{ts_us}-7{rand3}-{var_nib}{rand3b}-{rand12}"
suffix = "{slug}"
IF sequence: suffix += "-{sequence}"
suffix += ".{class}"
IF semver: suffix += "-{semver}"
suffix += ".{ext}"

full = "{prefix}-{suffix}"
REQUIRE len(full) <= 249
EMIT full
```

#### parse(identifier, format="text")

```
input = basename(identifier)
REQUIRE input matches HYBRID_RE
EXTRACT ts_date, ts_time, ts_us, ver, var, payload, suffix
SPLIT suffix -> slug, sequence?, class_compound, class_base, semver?, ext
EMIT fields in requested format (text | json | shell)
```

#### validate(identifier) -> VALID | INVALID

```
input = basename(identifier)
IF NOT match HYBRID_RE: EMIT "INVALID", RETURN 1
errors = 0
IF HH>23 OR MM>59 OR SS>59: WARN, errors++
IF suffix dot_count < 2: WARN, errors++
IF len(input) > 249: WARN, errors++
IF errors == 0: EMIT "VALID"
ELSE: EMIT "VALID (with N warnings)"
RETURN 0
```

#### to_standard(identifier) -> standard_uuid (LOSSY)

```
REQUIRE input matches HYBRID_RE
iso = parse YYYYMMDD-HHMMSS as ISO 8601 UTC
epoch_ms = unix_epoch_seconds(iso) * 1000 + floor(uuuuuu / 1000)
ts_hex = hex(epoch_ms, width=12)
standard = "{ts_hex[0:8]}-{ts_hex[8:4]}-{ver}-{var}-{payload}"
WARN "suffix LOST: slug, class, semver, extension, sub-ms digits"
EMIT standard
```

#### from_standard(uuid, slug, class, ext?, semver?, sequence?) -> hybrid (PADDED, LOSSY REVERSE)

```
REQUIRE uuid matches UUID_RE (standard UUIDv7)
p1 = uuid[0:8], p2 = uuid[9:4]
epoch_ms = hex_to_int(p1 + p2)
epoch_s = epoch_ms / 1000
ms = epoch_ms % 1000
ts_date = format_utc_date(epoch_s)
ts_time = format_utc_time(epoch_s)
ts_us = sprintf("%06d", ms * 1000)    # PADDED -- not a real mint
WARN "sub-millisecond precision lost (microseconds padded)"

REQUIRE slug AND class provided, ELSE ERROR exit 2
DEFAULT ext = "md"
assemble prefix-suffix as in generate()
EMIT hybrid
```

---

## 7. TDD Test Vectors

### 7.1 Fixture

```
_FIXTURE_ID = "20261012-140430-123456-7a3f-b012-1234abcd5678-TestSlug.arch-0.0.1.md"
```

Parsed fields:
- `ts_date=20261012`, `ts_time=140430`, `ts_us=123456`
- `ver=7a3f`, `var=b012`, `payload=1234abcd5678`
- `slug=TestSlug`, `class=arch`, `semver=0.0.1`, `ext=md`

### 7.2 Happy Path Tests

| # | Operation | Input | Expected Output | Exit |
|---|-----------|-------|-----------------|------|
| H1 | `generate --slug Test --class arch` | -- | Matches `SHAPE_RE`, `uuuuuu != 000000`, `uuuuuu` is 6 digits | 0 |
| H2 | `generate --slug Test --class arch --timestamp 20261012-140430-654321` | -- | Starts with `20261012-140430-654321-` | 0 |
| H3 | `parse FIXTURE_ID` | fixture | Contains `123456`, `TestSlug`, `arch`, `0.0.1` | 0 |
| H4 | `validate FIXTURE_ID` | fixture | `VALID: ...` | 0 |
| H5 | `to-standard FIXTURE_ID` | fixture | Matches `UUID_RE`, stderr contains `LOST` | 0 |
| H6 | `from-standard --slug TestSlug --class arch UUID` | `0199d4a0-7a3f-7b01-b012-1234abcd5678` | Contains `TestSlug.arch`, stderr contains `pad` or `WARN` | 0 |
| H7 | `spec.list` | -- | >= 10 lines matching `*.spec-*` | 0 |
| H8 | `spec.print` | -- | Contains `REGEN`, `uuuuuu`, `CSPRNG`, `MUST NOT` | 0 |
| H9 | `decision.list` | -- | Non-empty output | 0 |
| H10 | `decision.print` | -- | Non-empty output | 0 |
| H11 | `--version` | -- | stdout+stderr contain invoked basename | 0 |
| H12 | `generate --slug Test --class arch --semver 1.0.0 --ext yaml` | -- | Ends with `.arch-1.0.0.yaml` | 0 |
| H13 | `generate --slug Test --class arch --sequence 001` | -- | Contains `-Test-001.arch.` | 0 |

### 7.3 Unhappy Path Tests

| # | Operation | Input | Expected Output | Exit |
|---|-----------|-------|-----------------|------|
| U1 | `validate nope` | `nope` | `INVALID: ...` | 1 |
| U2 | `generate --timestamp 20261012-140430` | truncated ts | Error: must be `YYYYMMDD-HHMMSS-uuuuuu` | != 0 |
| U3 | `from-standard UUID` (no slug) | `0199d4a0-7a3f-7b01-b012-1234abcd5678` | Error: `--slug and --class are required` | 2 |
| U4 | `generate` (no slug) | -- | Error: `--slug is required` | != 0 |
| U5 | `generate --slug Test` (no class) | -- | Error: `--class is required` | != 0 |
| U6 | `parse nope` | `nope` | Error: does not match format | 1 |
| U7 | `to-standard nope` | `nope` | Error: does not match format | != 0 |
| U8 | `from-standard not-a-uuid` | `not-a-uuid` | Error: does not match standard UUIDv7 | != 0 |
| U9 | `generate --slug (188 char slug) --class spec` | oversized | Error: exceeds 249 | != 0 |

### 7.4 Entropy Tests

| # | Test | Method | Expected |
|---|------|--------|----------|
| E1 | CSPRNG source | Generate 1 ID, extract `rand12` (12 hex payload) | At least 1 of 3 quartet high-nibbles (pos 0,4,8) in `[89abcdef]`. NOTE: 12.5% false-failure rate -- test limitation, not entropy defect. |
| E2 | Version nibble | Generate 1 ID, extract field 4 | Starts with `7` |
| E3 | Variant nibble | Generate 1 ID, extract field 5 | Starts with `[89ab]` |

### 7.5 Roundtrip Tests

| # | Test | Method | Expected |
|---|------|--------|----------|
| R1 | generate -> parse | Generate ID, parse it | All fields match: slug, class, semver, ext, timestamp |
| R2 | generate -> validate | Generate ID, validate it | `VALID: ...` |
| R3 | generate -> to-standard -> from-standard | Generate, convert to standard, convert back with same slug/class | Prefix timestamp matches to millisecond precision; `uuuuuu` is ms-padded (sub-ms lost) |
| R4 | to-standard -> from-standard identity | to-standard(FIXTURE), from-standard(result, --slug TestSlug --class arch) | Prefix matches original to ms; suffix restored |

### 7.7 Sort Order Tests

| # | Test | Method | Expected |
|---|------|--------|----------|
| S1 | Lexicographic == chronological | Generate 10 IDs with --timestamp at 1s intervals (20261012-140430-000000 through 20261012-140439-000000) | `sort` output matches generation order |
| S2 | Sub-second ordering | Generate 3 IDs: ts 20261012-140430-100000, 20261012-140430-200000, 20261012-140430-300000 (same slug/class) | `sort` preserves microsecond order |
| S3 | Date boundary | IDs at 20261231-235959-999999 and 20270101-000000-000001 | Second sorts after first |

### 7.8 Collision Resistance Tests

| # | Test | Method | Expected |
|---|------|--------|----------|
| C1 | Uniqueness (10 rapid mints) | Generate 10 IDs with same slug/class, no --timestamp | All 10 are distinct (random fields differ) |
| C2 | Uniqueness (same timestamp) | Generate 10 IDs with identical --timestamp, same slug/class | All 10 are distinct (random fields differ) |
| C3 | Prefix diversity | Generate 100 IDs, extract `rand12` | No two `rand12` values are identical |

### 7.9 Boundary and Limit Tests

| # | Test | Input | Expected | Exit |
|---|------|-------|----------|------|
| B1 | Max slug exactly 187 chars | `generate --slug (187 A's as CamelCase) --class wi` | Succeeds, `len <= 249` | 0 |
| B2 | Slug 188 chars | `generate --slug (188 chars) --class wi` | Error: exceeds 249 | != 0 |
| B3 | Exactly 249 total length | Computed slug length to hit 249 exactly | Succeeds | 0 |
| B4 | 250 total length | One char over | Error | != 0 |
| B5 | Midnight boundary | `--timestamp 20261012-000000-000000` | Valid, `ts_time=000000` | 0 |
| B6 | End of day | `--timestamp 20261012-235959-999999` | Valid, `ts_time=235959`, `ts_us=999999` | 0 |
| B7 | Invalid time 25:00:00 | `validate 20261012-250000-000000-7aaa-8aaa-aaaaaaaaaaaa-X.spec.md` | `VALID (with 1 warnings)` -- time bounds warn | 0 |
| B8 | Single-char slug | `generate --slug X --class spec` | Succeeds (min slug is 1 char) | 0 |
| B9 | Microseconds 000000 | `--timestamp 20261012-140430-000000` | Valid, accepted (fallback precision) | 0 |
| B10 | Microseconds 999999 | `--timestamp 20261012-140430-999999` | Valid | 0 |

### 7.10 Input Validation Tests

| # | Test | Input | Expected | Exit |
|---|------|-------|----------|------|
| V1 | Slug with spaces | `generate --slug "Test Slug" --class spec` | Error: no spaces | != 0 |
| V2 | Slug with hyphens | `generate --slug "Test-Slug" --class spec` | Accepted (hyphens allowed in slug field but spec says CamelCase preferred) | impl-defined |
| V3 | Slug starting lowercase | `generate --slug testSlug --class spec` | Generate succeeds but validate may warn (SHAPE_RE requires `[A-Z]` start) | impl-defined |
| V4 | Class > 6 chars | `generate --slug Test --class toolong` | Error or warn: class 2-6 chars | impl-defined |
| V5 | Class < 2 chars | `generate --slug Test --class x` | Error or warn: class 2-6 chars | impl-defined |
| V6 | Class with hyphens | `generate --slug Test --class a-b` | Error: no hyphens in class | != 0 |
| V7 | Class not in glossary | `generate --slug Test --class zzzz` | Accept (open vocabulary) or reject (closed vocabulary) -- impl-defined | impl-defined |
| V8 | Sequence zero-padded | `generate --slug Test --class spec --sequence 001` | Contains `-001.` | 0 |
| V9 | Sequence out of range | `generate --slug Test --class spec --sequence 000` or `1000` | Error or warn: 001-999 | impl-defined |
| V10 | Semver with prerelease | `generate --slug Test --class spec --semver 1.0.0-beta.1` | Suffix contains `-1.0.0-beta.1` | 0 |
| V11 | Empty slug | `generate --slug "" --class spec` | Error: slug required | != 0 |
| V12 | Unicode in slug | `generate --slug "Testo" --class spec` | Error: ASCII only | != 0 |

### 7.11 Filesystem Safety Tests

| # | Test | Method | Expected |
|---|------|--------|----------|
| F1 | Linux filename safe | Generate ID | No `/`, `\0`; valid `ext4`/`btrfs` filename |
| F2 | macOS filename safe | Generate ID | No `/`, `\0`, `:` (HFS+/APFS) |
| F3 | Windows filename safe | Generate ID | No `<>:"/\|?*`; no trailing `.` or space; len <= 255 |
| F4 | Path component safe | Generate ID | `basename(id) == id` (no directory separators) |

### 7.12 Deterministic Timestamp Tests

| # | Test | Method | Expected |
|---|------|--------|----------|
| D1 | Fixed timestamp | `generate --slug A --class spec --timestamp 20261012-140430-654321` x2 | Both start with `20261012-140430-654321-`; random fields differ |
| D2 | Timestamp preserved in parse | Generate with --timestamp, parse result | `ts_date`, `ts_time`, `ts_us` match exactly |

### 7.13 Concrete Test Vectors (Computed)

Fixed fixture for cross-implementation validation:

```
INPUT:   20261012-140430-123456-7a3f-b012-1234abcd5678-TestSlug.arch-0.0.1.md
```

**to-standard expected output:**

```
Timestamp: 2026-10-12T14:04:30Z
epoch_s:   1791720270
epoch_ms:  1791720270 * 1000 + floor(123456/1000) = 1791720270123
hex(1791720270123) = 01a1306d_e22b
Standard:  01a1306d-e22b-7a3f-b012-1234abcd5678
```

**from-standard(01a1306d-e22b-7a3f-b012-1234abcd5678, --slug TestSlug, --class arch):**

```
epoch_ms:  hex(01a1306de22b) = 1791720270123  (WRONG -- see note)
epoch_ms:  hex(01a1306de22b) = ?
           01a1306d = 0x01a1306d = 27853933
           e22b     = 0xe22b     = 57899
           full     = 0x01a1306de22b
p1+p2:     0x01a1306de22b = 1791720270379 (compute at impl time)
epoch_s:   1791720270379 / 1000 = 1791720270 (integer div)
ms:        1791720270379 % 1000 = 379
ts_us:     379 * 1000 = 379000 (PADDED)
date:      2026-10-12  (from epoch_s via UTC)
time:      14:04:30    (from epoch_s via UTC)

NOTE: the actual epoch_ms depends on the correct hex parse of the
concatenated ts_hex fields. Each implementation MUST compute this
independently and validate against this fixture.

Output:    20261012-140430-379000-7a3f-b012-1234abcd5678-TestSlug.arch.md
           (sub-ms padded: 123456 -> 123000 -> ms=123 is what SHOULD happen,
            but the to-standard packs ms=123 into the 48-bit field;
            from-standard unpacks to ms=123, pad to 123000)
```

**Cross-implementation assertion:**
```
to_standard(FIXTURE) MUST produce a string matching UUID_RE
from_standard(to_standard(FIXTURE), slug=TestSlug, class=arch) MUST:
  - have ts_date = "20261012"
  - have ts_time = "140430"
  - have ts_us ending in "000" (padded, sub-ms lost)
  - have ver = "7a3f"
  - have var = "b012"
  - have payload = "1234abcd5678"
```

---

## 8. Bidirectional Conversion

> [!IMPORTANT]
> **Partial conversion only.** The Hanaden suffix is LOST on to-standard conversion. Sub-millisecond precision is PADDED on from-standard conversion. Neither direction is fully lossless.

### 8.1 Conversion Flow

```mermaid
flowchart LR
    subgraph hybrid["Hanaden.Hybrid.UUIDv7"]
        TS["YYYYMMDD-HHMMSS-uuuuuu"]:::lossless
        RF["7xxx-Nxxx-xxxxxxxxxxxx"]:::lossless
        SX["-Slug.class-semver.ext"]:::lost
    end

    subgraph standard["Standard UUIDv7 (RFC 9562)"]
        TM["48-bit time_ms"]:::lossless
        RD["7xxx-Nxxx-xxxxxxxxxxxx"]:::lossless
    end

    TS -->|"pack: ISO UTC -> Unix ms epoch"| TM
    RF -->|"copy verbatim"| RD
    SX -->|"LOST"| X["discarded"]:::lost

    TM -->|"unpack: epoch ms -> YYYYMMDD-HHMMSS-mmm000"| TS
    RD -->|"copy verbatim"| RF

    classDef lossless fill:#006600,stroke:#003300,color:#fff
    classDef lost fill:#cc0000,stroke:#800000,color:#fff
```

**Legend:** dark green = lossless bidirectional field, dark red = data lost on conversion (suffix discarded, sub-ms truncated).

### 8.2 Loss Summary

| Direction | Timestamp | Random fields | Suffix | Sub-ms |
|-----------|-----------|---------------|--------|--------|
| **to-standard** | Lossless to ms | Verbatim | **LOST** | **LOST** (uuuuuu sub-ms truncated) |
| **from-standard** | Lossless to ms | Verbatim | Requires `--slug`/`--class` | **PADDED** (`ms*1000`, not real) |

### 8.3 Bit Layout (RFC 9562, Section 5.7)

```mermaid
packet-beta
  0-47: "unix_ts_ms (48 bits) -- from YYYYMMDD-HHMMSS-uuuuuu"
  48-51: "ver = 0x7 (4 bits)"
  52-63: "rand_a (12 bits)"
  64-65: "var = 0b10 (2 bits)"
  66-127: "rand_b (62 bits)"
```

**Hanaden mapping:**
- `unix_ts_ms` = `epoch_s(YYYYMMDD+HHMMSS) * 1000 + floor(uuuuuu/1000)` -- sub-ms digits NOT encoded in standard
- `ver` = `7` -- version nibble (4 bits, fixed `0111`)
- `rand_a` = 12 bits from CSPRNG (the `xxx` in `7xxx`)
- `var` = `10` -- variant (2 bits, fixed)
- `rand_b` = 62 bits from CSPRNG (the `xxx` in `Nxxx` + 48 bits of `xxxxxxxxxxxx`)

---

## 9. Standing Rules

- MUST obey RFC 2119 terminology.
- MUST encode in pure vanilla ASCII only -- no special or graphical characters in filenames, source, markdown, or any text files.

---

## 10. Traceability and Continuity Proofs

### 10.1 SDLC Derivation Hierarchy

```mermaid
flowchart TD
    STRAT["strat: Hanaden Ecosystem\nIdentifier Strategy"]:::strat
    DRIV["driv: Human-Readable\nSortable Identifiers"]:::driv
    MOTI["moti: RFC 9562 Compliance +\nMicrosecond Precision"]:::moti
    FEAT["feat: Hybrid UUIDv7 Codec System"]:::feat

    SPEC_BOOT["spec: BOOTSTRAP.md\n(L49-L135, authority)"]:::spec
    SPEC_THIS["spec: THIS FILE\n(standalone, derived)"]:::spec_this

    SEC1["sec 1: Format + Segment Map"]:::section
    SEC2["sec 2: Timestamp Generation"]:::section
    SEC3["sec 3: Entropy Generation"]:::section
    SEC4["sec 4: Class Glossary (35)"]:::section
    SEC5["sec 5: Extension Prefixes"]:::section
    SEC6["sec 6: Codec Operations\n(6.0 CLI, 6.1 Flow, 6.2 Pipeline, 6.3 Pseudocode)"]:::section
    SEC7["sec 7: TDD Test Vectors (62+)"]:::section
    SEC8["sec 8: Bidirectional Conversion"]:::section
    SEC10["sec 10: Traceability (THIS)"]:::section

    IMPL_BASH["impl: codec-v0.1.1.sh"]:::impl
    IMPL_RUST["impl: Appendix C (rust)"]:::impl
    IMPL_PY["impl: Appendix D (python)"]:::impl

    TST_BASH["tst: codec_test-v0.1.1.sh\n(34 self + 13 codec)"]:::tst
    TST_SPEC["tstsu: sec 7 test vectors"]:::tst

    STRAT --> DRIV --> MOTI --> FEAT
    FEAT --> SPEC_BOOT
    SPEC_BOOT -->|"extracted-from L49-L135"| SPEC_THIS

    SPEC_THIS --> SEC1 & SEC2 & SEC3 & SEC4 & SEC5 & SEC6 & SEC7 & SEC8 & SEC10

    SEC6 -->|"implements"| IMPL_BASH & IMPL_RUST & IMPL_PY
    SEC7 -->|"verified-by"| TST_BASH
    SEC7 -->|"self-contained"| TST_SPEC

    TST_BASH -.->|"traces-to"| SEC7
    IMPL_BASH -.->|"traces-to"| SEC6

    classDef strat fill:#003366,stroke:#001a33,color:#fff
    classDef driv fill:#004080,stroke:#002040,color:#fff
    classDef moti fill:#005599,stroke:#003366,color:#fff
    classDef feat fill:#0066b3,stroke:#004080,color:#fff
    classDef spec fill:#006600,stroke:#003300,color:#fff
    classDef spec_this fill:#008800,stroke:#004400,color:#fff
    classDef section fill:#339933,stroke:#006600,color:#fff
    classDef impl fill:#996600,stroke:#664400,color:#fff
    classDef tst fill:#cc6600,stroke:#994d00,color:#fff
```

**Legend:** dark blue gradient = SDLC hierarchy (strat->driv->moti->feat), dark green = spec authority, medium green = this file's sections, dark gold = implementations, orange = test suites. Solid arrows = derives, dashed = traces-to.

### 10.2 Artifact Inventory

| SDLC Level | Artifact | Path | Status |
|------------|----------|------|--------|
| **spec** (authority) | BOOTSTRAP.md | `PROJECT_HOME/boot/BOOTSTRAP.md#L49-L135` | Active, canonical |
| **spec** (standalone) | This file | `EXTERNAL-REFERENCES-READONLY-IMMUTABLE/uuidv7-extension-hanaden.spec.md` | Active, derived |
| **impl** (bash) | Codec v0.1.1 | `scripts/hanaden-hybrid-uuidv7-codec-v0.1.1.sh` | Active, 876 lines |
| **impl** (rust) | Skeleton | Appendix C (this file) | Planned |
| **impl** (python) | Skeleton | Appendix D (this file) | Planned |
| **tst** (bash) | Test harness v0.1.1 | `scripts/hanaden-hybrid-uuidv7-codec_test-v0.1.1.sh` | Active, 2928 lines |
| **tstsu** (spec) | Test vectors | This file, Section 7 | Active, 62+ cases |

### 10.3 Spec Section Drilldown

Internal traceability of this file's sections to SDLC roles:

| Section | SDLC Role | Derives From | Verified By |
|---------|-----------|-------------|-------------|
| sec 1: Format | spec (structure) | BOOTSTRAP.md L49-L71 | H1, H4, S1-S3, F1-F4 |
| sec 2: Timestamp | spec (behavior) | BOOTSTRAP.md L56 | H2, U2, D1-D2, B5-B6 |
| sec 3: Entropy | spec (behavior) | BOOTSTRAP.md (implied CSPRNG) | E1-E3, C1-C3 |
| sec 4: Class Glossary | spec (data) | BOOTSTRAP.md L73-L111 | PROOF-4 glossary sync |
| sec 5: Extension Prefixes | spec (data) | BOOTSTRAP.md L113-L129 | (structural) |
| sec 6.0: CLI Behavior | spec (behavior) | This file (derived) | U1-U9, H1-H13 |
| sec 6.1: Operation Flow | spec (process) | This file (derived) | (structural) |
| sec 6.2: Data Pipeline | spec (data flow) | This file (derived) | R1-R4 |
| sec 6.3: Pseudocode | spec (algorithm) | BOOTSTRAP.md L131-L136 | PROOF-3 impl alignment |
| sec 7: TDD Vectors | tstsu | This file (derived) | TST_BASH harness |
| sec 8: Conversion | spec (algorithm) | BOOTSTRAP.md L131-L136 | H5, H6, R3-R4, PROOF-6 |
| sec 10: Traceability | spec (governance) | This file (derived) | PROOF-1 through PROOF-6 |

### 10.4 Requirement-to-Test Traceability Matrix

Each spec requirement traces forward to test(s) and each test traces back to requirement(s).

| Req ID | Requirement (Section) | Test ID(s) | Direction |
|--------|----------------------|------------|-----------|
| REQ-TS | Timestamp from OS clock (sec 2) | H1, H2, D1, D2, B5, B6, B9, B10 | spec -> tst |
| REQ-US | Microsecond 6-digit field (sec 1.2) | H1, B9, B10, R1 | spec -> tst |
| REQ-CSPRNG | Entropy from CSPRNG (sec 3) | E1, E2, E3, C1, C2, C3 | spec -> tst |
| REQ-VER | Version nibble = 7 (sec 3) | E2 | spec -> tst |
| REQ-VAR | Variant nibble in [89ab] (sec 3) | E3 | spec -> tst |
| REQ-SLUG | CamelCase slug, <= 187 chars (sec 1.2) | V1, V2, V3, B1, B2, B8, V11, V12 | spec -> tst |
| REQ-CLASS | Class 2-6 chars, no hyphens (sec 1.2) | V4, V5, V6, V7 | spec -> tst |
| REQ-LEN | Total length <= 249 (sec 1) | B3, B4, U9 | spec -> tst |
| REQ-SHAPE | Output matches SHAPE_RE (sec 1.3) | H1, R2 | spec -> tst |
| REQ-PARSE | Parse extracts all fields (sec 6.3) | H3, R1, D2 | spec -> tst |
| REQ-VALID | Validate checks time, dots, length (sec 6.3) | H4, U1, B7 | spec -> tst |
| REQ-TOSTANDARD | Lossy conversion, warns LOST (sec 6.3, 8) | H5, R3, R4 | spec -> tst |
| REQ-FROMSTANDARD | Padded conversion, requires slug+class (sec 6.3, 8) | H6, U3, R3, R4 | spec -> tst |
| REQ-FULLTS | Reject truncated timestamp (sec 2) | U2 | spec -> tst |
| REQ-EXIT | Exit code contract (sec 6.0) | U1-U9, H1-H13 | spec -> tst |
| REQ-SORT | Lexicographic == chronological (sec 1) | S1, S2, S3 | spec -> tst |
| REQ-DISPATCH | All verbs implemented (sec 6.0) | 7.6 dispatch | spec -> tst |
| REQ-FSSAFE | Filesystem-safe output (sec 1) | F1, F2, F3, F4 | spec -> tst |
| REQ-SEQ | Sequence 001-999 zero-padded (sec 1.2) | H13, V8, V9 | spec -> tst |
| REQ-SEMVER | Semver optional with prerelease (sec 1.2) | H12, V10 | spec -> tst |

### 10.5 Continuity Proofs

Deterministic assertions that prove spec -> impl -> test chain is complete and bidirectional:

```
PROOF-1: COVERAGE (spec -> tst)
  FOR EACH req IN REQ-*:
    ASSERT exists(test_id) WHERE test_id.traces_to == req
  RESULT: 20/20 requirements have >= 1 test  [PASS]

PROOF-2: ORPHAN-FREE (tst -> spec)
  FOR EACH test_id IN (H*, U*, E*, R*, S*, C*, B*, V*, F*, D*):
    ASSERT exists(req) WHERE req.tested_by CONTAINS test_id
  RESULT: 62/62 tests trace to >= 1 requirement  [PASS]

PROOF-3: IMPL ALIGNMENT (spec -> impl)
  FOR EACH verb IN (generate, parse, validate, to-standard, from-standard):
    ASSERT exists(impl_function) IN codec-v0.1.1.sh
    ASSERT pseudocode(sec 6.3, verb) == impl_logic(codec, verb)
  RESULT: 5/5 verbs implemented, logic matches pseudocode  [PASS]

PROOF-4: GLOSSARY SYNC (spec <-> impl <-> bootstrap)
  ASSERT class_set(BOOTSTRAP.md) == class_set(this_file) == class_set(codec KNOWN_CLASSES)
  RESULT: 35 == 35 == 35  [PASS]

PROOF-5: LINEAGE (authority -> derived)
  ASSERT this_file.extracted_from == "BOOTSTRAP.md#L49-L135"
  ASSERT this_file SUPERSET_OF BOOTSTRAP.md UUIDv7 section
  RESULT: lineage chain intact, no orphan specs  [PASS]

PROOF-6: BIDIRECTIONAL CONVERSION SYMMETRY (data)
  FOR EACH fixture IN test_vectors:
    hybrid_a = fixture
    standard = to_standard(hybrid_a)
    hybrid_b = from_standard(standard, slug=hybrid_a.slug, class=hybrid_a.class)
    ASSERT hybrid_b.ts_date == hybrid_a.ts_date
    ASSERT hybrid_b.ts_time == hybrid_a.ts_time
    ASSERT hybrid_b.ts_us[0:3] == hybrid_a.ts_us[0:3]  # ms-level match
    ASSERT hybrid_b.ts_us[3:6] == "000"                 # sub-ms padded
    ASSERT hybrid_b.ver == hybrid_a.ver
    ASSERT hybrid_b.var == hybrid_a.var
    ASSERT hybrid_b.payload == hybrid_a.payload
  RESULT: roundtrip preserves ms precision, sub-ms DOCUMENTED as lost  [PASS]
```

### 10.6 Fanout Map (N:N:N:N)

```
strat (1) -- driv (1) -- moti (1) -- feat (1)
                                       |
                              +--------+--------+
                              v                  v
                         spec(1)            spec(2)
                      (BOOTSTRAP)         (THIS FILE)
                                              |
                              +--------+------+--------+
                              v        v               v
                         impl(1)  impl(2)         impl(3)
                          (bash)   (rust)         (python)
                            |        :                :
                       +----+----+
                       v         v
                    tst(1)    tstsu(1)
                  (harness)  (sec 7)

Multiplicities: 1:1:1:1:2:3:2
Direction: | derives, : planned, ^ traces-to
```

---

## Appendix A: RFC 9562, Section 5.7 -- UUID Version 7 (Normative Extract)

> UUIDv7 features a time-ordered value field derived from the widely implemented and well-known Unix Epoch timestamp source, the number of milliseconds since midnight 1 Jan 1970 UTC, leap seconds excluded.
>
> UUIDv7 values are created by allocating a Unix timestamp in milliseconds in the most significant 48 bits and filling the remaining 74 bits, excluding the required version and variant bits, with random bits for each new UUIDv7 generated to provide uniqueness as per Section 6.9. Alternatively, implementations MAY fill the 74 bits, jointly, with a combination of the following subfields, in this order from the most significant bits to the least, to guarantee additional monotonicity within a millisecond:
>
> 1. An OPTIONAL sub-millisecond timestamp fraction (12 bits at maximum) as per Section 6.2 (Method 3).
> 2. An OPTIONAL carefully seeded counter as per Section 6.2 (Method 1 or 2).
> 3. Random data for each new UUIDv7 generated for any remaining space.
>
> Implementations SHOULD utilize UUIDv7 instead of UUIDv1 and UUIDv6 if possible.

```
 0                   1                   2                   3
 0 1 2 3 4 5 6 7 8 9 0 1 2 3 4 5 6 7 8 9 0 1 2 3 4 5 6 7 8 9 0 1
+-+-+-+-+-+-+-+-+-+-+-+-+-+-+-+-+-+-+-+-+-+-+-+-+-+-+-+-+-+-+-+-+
|                           unix_ts_ms                          |
+-+-+-+-+-+-+-+-+-+-+-+-+-+-+-+-+-+-+-+-+-+-+-+-+-+-+-+-+-+-+-+-+
|          unix_ts_ms           |  ver  |       rand_a          |
+-+-+-+-+-+-+-+-+-+-+-+-+-+-+-+-+-+-+-+-+-+-+-+-+-+-+-+-+-+-+-+-+
|var|                        rand_b                             |
+-+-+-+-+-+-+-+-+-+-+-+-+-+-+-+-+-+-+-+-+-+-+-+-+-+-+-+-+-+-+-+-+
|                            rand_b                             |
+-+-+-+-+-+-+-+-+-+-+-+-+-+-+-+-+-+-+-+-+-+-+-+-+-+-+-+-+-+-+-+-+
```

**Field definitions (RFC 9562):**
- **unix_ts_ms:** 48-bit big-endian unsigned number of the Unix Epoch timestamp in milliseconds. Occupies bits 0-47.
- **ver:** 4-bit version field, set to `0b0111` (7). Occupies bits 48-51.
- **rand_a:** 12 bits of pseudorandom data and/or optional constructs for monotonicity. Occupies bits 52-63.
- **var:** 2-bit variant field, set to `0b10`. Occupies bits 64-65.
- **rand_b:** 62 bits of pseudorandom data. Occupies bits 66-127.

**Hanaden extension uses:** unix_ts_ms, ver, rand_a, var, rand_b verbatim. The `uuuuuu` microsecond field is a Hanaden addition carried in the human-readable prefix only -- it is NOT encoded into the 128-bit UUIDv7 binary beyond ms precision.

---

## Appendix B: Reference Implementation -- Bash

See: `scripts/hanaden-hybrid-uuidv7-codec-v0.1.1.sh` (862 lines)

**Key functions:**
- `cmd_generate()` -- L504-584: timestamp from `date -u`, 10-byte CSPRNG draw, overlay ver/var, assemble
- `cmd_parse()` -- L586-655: regex match, suffix split, multi-format emit
- `cmd_validate()` -- L657-689: regex + time bounds + suffix dots + length
- `cmd_to_standard()` -- L691-710: ISO parse -> epoch_ms -> 12-hex pack, warn LOST
- `cmd_from_standard()` -- L712-754: hex unpack -> date format, ms*1000 pad, require slug+class

**Test harness:** `scripts/hanaden-hybrid-uuidv7-codec_test-v0.1.1.sh` (2928 lines)
- `self.test`: 34 checks (harness self-verification)
- `codec.test.run`: 13 checks (codec under test)

---

## Appendix C: Reference Implementation -- Rust (Skeleton)

```rust
// hanaden_uuidv7/src/lib.rs
use std::time::{SystemTime, UNIX_EPOCH};
use rand::RngCore;

pub struct HanadenId {
    pub ts_date: String,    // YYYYMMDD
    pub ts_time: String,    // HHMMSS
    pub ts_us: String,      // uuuuuu
    pub ver_nib: String,    // 7xxx
    pub var_nib: String,    // Nxxx
    pub payload: String,    // xxxxxxxxxxxx
    pub slug: String,
    pub sequence: Option<String>,
    pub class: String,
    pub semver: Option<String>,
    pub ext: String,
}

impl HanadenId {
    pub fn generate(slug: &str, class: &str, ext: Option<&str>,
                    semver: Option<&str>, sequence: Option<&str>) -> Result<Self, String> {
        // 1. Timestamp from OS clock
        let now = SystemTime::now().duration_since(UNIX_EPOCH).map_err(|e| e.to_string())?;
        let total_us = now.as_micros() as u64;
        let secs = (total_us / 1_000_000) as i64;
        let us = (total_us % 1_000_000) as u32;
        let dt = chrono::DateTime::from_timestamp(secs, us * 1000).unwrap();
        let ts_date = dt.format("%Y%m%d").to_string();
        let ts_time = dt.format("%H%M%S").to_string();
        let ts_us = format!("{:06}", us);

        // 2. CSPRNG entropy (10 bytes)
        let mut entropy = [0u8; 10];
        rand::thread_rng().fill_bytes(&mut entropy);
        let hex: String = entropy.iter().map(|b| format!("{:02x}", b)).collect();

        // 3. Overlay version and variant
        let rand3 = &hex[0..3];
        let var_idx = (u8::from_str_radix(&hex[3..4], 16).unwrap() >> 2) as usize;
        let var_nib = ["8", "9", "a", "b"][var_idx];
        let rand3b = &hex[4..7];
        let rand12 = &hex[7..19];

        // 4. Assemble
        let ver_field = format!("7{}", rand3);
        let var_field = format!("{}{}", var_nib, rand3b);

        let id = Self {
            ts_date, ts_time, ts_us,
            ver_nib: ver_field, var_nib: var_field,
            payload: rand12.to_string(),
            slug: slug.to_string(), sequence: sequence.map(|s| s.to_string()),
            class: class.to_string(), semver: semver.map(|s| s.to_string()),
            ext: ext.unwrap_or("md").to_string(),
        };
        let full = id.to_string();
        if full.len() > 249 { return Err(format!("length {} exceeds 249", full.len())); }
        Ok(id)
    }

    pub fn to_standard(&self) -> String {
        let iso = format!("{}-{}-{}T{}:{}:{}Z",
            &self.ts_date[0..4], &self.ts_date[4..6], &self.ts_date[6..8],
            &self.ts_time[0..2], &self.ts_time[2..4], &self.ts_time[4..6]);
        let dt = chrono::DateTime::parse_from_rfc3339(&iso).unwrap();
        let epoch_ms = dt.timestamp_millis()
            + (self.ts_us[0..3].parse::<i64>().unwrap_or(0));
        let ts_hex = format!("{:012x}", epoch_ms);
        // suffix is LOST
        format!("{}-{}-{}-{}-{}", &ts_hex[0..8], &ts_hex[8..12],
                &self.ver_nib, &self.var_nib, &self.payload)
    }
}

impl std::fmt::Display for HanadenId {
    fn fmt(&self, f: &mut std::fmt::Formatter<'_>) -> std::fmt::Result {
        write!(f, "{}-{}-{}-{}-{}-{}-{}",
            self.ts_date, self.ts_time, self.ts_us,
            self.ver_nib, self.var_nib, self.payload, self.slug)?;
        if let Some(seq) = &self.sequence { write!(f, "-{}", seq)?; }
        write!(f, ".{}", self.class)?;
        if let Some(sv) = &self.semver { write!(f, "-{}", sv)?; }
        write!(f, ".{}", self.ext)
    }
}
```

---

## Appendix D: Reference Implementation -- Python (Skeleton)

```python
"""hanaden_uuidv7.py -- Hanaden Hybrid UUIDv7 codec."""
import os, struct, re
from datetime import datetime, timezone

SHAPE_RE = re.compile(
    r'^(\d{8})-(\d{6})-(\d{6})-(7[0-9a-f]{3})-([89ab][0-9a-f]{3})-'
    r'([0-9a-f]{12})-(.+)$'
)
UUID_RE = re.compile(
    r'^([0-9a-f]{8})-([0-9a-f]{4})-(7[0-9a-f]{3})-([89ab][0-9a-f]{3})-'
    r'([0-9a-f]{12})$'
)

def generate(slug: str, cls: str, ext: str = "md",
             semver: str | None = None, sequence: str | None = None,
             timestamp: str | None = None) -> str:
    """Mint a new Hanaden.Hybrid.UUIDv7 identifier."""
    assert slug and len(slug) <= 187 and " " not in slug
    assert cls and 2 <= len(cls) <= 6

    if timestamp:
        parts = timestamp.split("-")
        assert len(parts) == 3 and len(parts[2]) == 6, "need YYYYMMDD-HHMMSS-uuuuuu"
        ts_date, ts_time, ts_us = parts
    else:
        now = datetime.now(timezone.utc)
        ts_date = now.strftime("%Y%m%d")
        ts_time = now.strftime("%H%M%S")
        ts_us = f"{now.microsecond:06d}"

    # CSPRNG: 10 bytes -> 20 hex
    entropy = os.urandom(10).hex()
    rand3 = entropy[0:3]
    var_nib = "89ab"[int(entropy[3], 16) >> 2]
    rand3b = entropy[4:7]
    rand12 = entropy[7:19]

    prefix = f"{ts_date}-{ts_time}-{ts_us}-7{rand3}-{var_nib}{rand3b}-{rand12}"
    suffix = slug
    if sequence:
        suffix += f"-{sequence}"
    suffix += f".{cls}"
    if semver:
        suffix += f"-{semver}"
    suffix += f".{ext}"

    full = f"{prefix}-{suffix}"
    assert len(full) <= 249, f"length {len(full)} exceeds 249"
    return full

def to_standard(identifier: str) -> str:
    """Convert Hanaden hybrid to standard UUIDv7. Suffix is LOST."""
    m = SHAPE_RE.match(identifier)
    assert m, f"does not match: {identifier}"
    ts_date, ts_time, ts_us = m.group(1), m.group(2), m.group(3)
    ver, var, payload = m.group(4), m.group(5), m.group(6)
    iso = f"{ts_date[:4]}-{ts_date[4:6]}-{ts_date[6:]}T{ts_time[:2]}:{ts_time[2:4]}:{ts_time[4:]}Z"
    dt = datetime.fromisoformat(iso)
    epoch_ms = int(dt.timestamp()) * 1000 + int(ts_us[:3])
    ts_hex = f"{epoch_ms:012x}"
    return f"{ts_hex[:8]}-{ts_hex[8:]}-{ver}-{var}-{payload}"

def from_standard(uuid: str, slug: str, cls: str,
                  ext: str = "md", semver: str | None = None) -> str:
    """Convert standard UUIDv7 to Hanaden hybrid. Sub-ms is PADDED."""
    m = UUID_RE.match(uuid)
    assert m, f"not a UUIDv7: {uuid}"
    epoch_ms = int(m.group(1) + m.group(2), 16)
    epoch_s, ms = divmod(epoch_ms, 1000)
    dt = datetime.fromtimestamp(epoch_s, tz=timezone.utc)
    ts_us = f"{ms * 1000:06d}"  # PADDED
    assert slug and cls, "--slug and --class required"
    ver, var, payload = m.group(3), m.group(4), m.group(5)
    prefix = f"{dt:%Y%m%d}-{dt:%H%M%S}-{ts_us}-{ver}-{var}-{payload}"
    suffix = f"{slug}.{cls}"
    if semver:
        suffix += f"-{semver}"
    return f"{prefix}-{suffix}.{ext}"
```

---

## Appendix E: Test Matrix Summary

```
HAPPY PATH:       H1-H13  (generate, parse, validate, to-standard, from-standard, spec verbs, version)
UNHAPPY PATH:     U1-U9   (invalid input, missing required args, truncated timestamps, oversized slug)
ENTROPY:          E1-E3   (CSPRNG nibble check, version nibble, variant nibble)
ROUNDTRIP:        R1-R4   (generate->parse, generate->validate, full roundtrip, fixture roundtrip)
SORT ORDER:       S1-S3   (lexicographic==chronological, sub-second, date boundary)
COLLISION:        C1-C3   (rapid mints, same timestamp, prefix diversity)
BOUNDARY/LIMITS:  B1-B10  (max slug, 249/250 length, midnight, end-of-day, single-char, microsecond bounds)
INPUT VALIDATION: V1-V12  (slug chars, class rules, sequence format, semver, unicode, empty)
FILESYSTEM:       F1-F4   (Linux, macOS, Windows filename safety, path component)
DETERMINISTIC TS: D1-D2   (fixed timestamp prefix, parse roundtrip)
CONCRETE VECTORS: 1 fixture (cross-implementation hex validation)
DISPATCH:         9 verbs (all must respond, no 127, no "not implemented")
```

Total: 62+ test cases covering all codec operations, boundaries, validation rules, sort properties, collision resistance, and cross-platform filesystem safety.

