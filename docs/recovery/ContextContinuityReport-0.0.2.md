# Arcade Machine 0.0.2 — Context continuity and recovery evidence

Copyright 2026 Frederick Bloom

**OPEN initial observation, not root-cause analysis.** Independent continuity recorder. UTC date 2026-12-31; source times unavailable unless explicitly evidenced. Scope is documentation/evidence, not product qualification.

## Findings

- REC-CONT-01: Coordinator reports prior recipient-side local scratch/file links were unavailable. Recorder has no recipient-side trace, response code, client logs or platform storage telemetry. Access failure reported, mechanism and scope unproven.
- REC-CONT-02: Coordinator reports Library retained Draft002 Markdown and PDF. Recorder independently compared local delivery copy and locally prepared Library readback copy. Results below. No remote readback or recipient link retest by recorder.
- REC-CONT-03: Owner reports prior session progressively lost context, filesystem disappeared and later reappeared, using a cognitive-deterioration analogy. Earlier Chronicle capture lacked full transcript, original timestamps, usage receipts, comparison to live production bytes. These are reported symptoms, not diagnosis or established cause; no historical filesystem snapshots or controlled reproduction prove the sequence. Distinguish prior session deterioration from current link issue.
- REC-CONT-04: Independently observed staged primary AGENTS.md SHA-256 3e29d007d247082f8f29ad4f6e7cab53791e87178f706221d2cc5d28a6e30b42. Chronicle baseline OPEN 53 events; header 553df22756463ed767c9d177c9094a2118be6c6e61632c3eb7c92b43dab55c5b and tail af9d6010491498695753fb9566b8767616d0000827f33debb72207b6becb2e70. Local anchors, not platform-wide integrity certification.
- REC-CONT-05: Coordinator reports preflight confirmed private repository push access; develop ref 8b9229b90b40981f4623ce6e41ca65026e8c0ec01d75579aca1e940b14d3766f, tree ref 258abc5d98a8607e46851c76750451eeb658dbb988f45d0eaf7d1c8d2f4a1db4. rustc/cargo/mise absent on PATH; Bubblewrap v0.12.0 unshare-all test exit 1 with NETLINK_ROUTE loopback Operation not permitted. **Implementation BLOCKED**, no qualified isolation or product tests; documentation only. Coordinator reports owner informed and separate qualified Linux executor or approved alternate necessary. Recorder did not rerun preflight. Coordinator also reports shared-network probe exit 0; this omits network isolation and cannot qualify the jail. No installed Rust or mise candidates identified.
- REC-CONT-06: Coordinator reports authorized branch recovery/0.0.2-alpha created from exact develop ref above, independent Git ref GET returned exact same ref. No commit at time of report. Remote branch action is coordinator-reported, not performed by recorder.

## Draft002 independent comparison

| Artifact | Delivery bytes / SHA-256 | Readback bytes / SHA-256 |
|---|---|---|
| ArcadeMachine.arch.0.0.2-draft-002.md | 121256 / 78f9f21a859c63e4179099662e007127915fcd1509f367b5d459780cfee37ea7 | 121256 / 78f9f21a859c63e4179099662e007127915fcd1509f367b5d459780cfee37ea7 |
| ArcadeMachine.arch.0.0.2-draft-002.pdf | 5718704 / 8294816f286b2afa75fd12fd4590fec057b1b5cbbab85622d64b591af84a6460 | 5743718 / f0e7c87c55d85b5a1ff486bf86d093cc682c8eaf824d34000002266881724d64 |

- Markdown direct byte comparison PASS.
- PDF binary equality FAIL; cause of structural difference unverified.
- Both PDFs 45 pages; PyMuPDF extracted UTF-8 page text equal 45/45 and independent 72-dpi RGB pixel sample byte equality 45/45.
- Both ordered text digest fd938d4451197626dd193e8a830de8f40b923413a1bab24030d6168c80b9c716; ordered raster digest babef5aca1526a2872e412a8f7d1491ce6b8ab05a0f734bd72903d53cdd7e969. Each page payload prefixed with 8-byte big-endian length; raster payload ASCII Python tuple width, height, stride, NUL and RGB samples.
- No content loss detected by these measures. No claim of identical annotations, links, accessibility tags, embedded files, metadata, search or appearance at other resolutions/renderers.

## Controls

1. Preserve approved normative Markdown, assets, policy and Chronicle at authorized exact-ref checkpoint. Record stable artifact IDs and digests; ephemeral scratch paths not durable publication.
2. Deliver via durable access-controlled destination; verify readback and recipient access where observable. Record distinct encoding hashes; never equate rendered equivalence and binary equality.
3. At each resume re-read policy, exact ref/hash/authority and dependencies; freeze affected work when missing artifacts or stale receipts; preserve evidence, notify HITL with options, transitive impact and recommendation, requalify.
4. Append observed and reported events separately, exact available dialogue, observed/source times and missing usage; preserve immutable journal chain and CAS; OPEN until explicit closure.
5. No agent spawn claimed as actual isolation. Block product write/implementation when toolchain/isolation qualification fails; distinguish documentation review, test pass, release and production.
6. Chronicle contains owner discourse and private system references, for authorized private repository only, never generated public site or sample data. Exclude unrelated private job/personal records; do not silently edit immutable past payloads. If private payload requires exclusion, retain sealed original and prepare separately identified approved redacted view.

**Unresolved:** recipient-side access traces; original old-session transcripts/time; historical filesystem scope and cause; independent platform incident evidence; product/production parity; tools/isolation/release. Report remains OPEN; add sourced corrections, not unsubstantiated conclusions.

