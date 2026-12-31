# Arcade Machine Chronicle
Read line one for the DRAFT-1 envelope and local payload schemas. For each subsequent complete line validate the envelope and bound message, then verify increasing sequence, predecessor digest and embedded text against objects/<text_sha256>. Event hashes cover canonical JSON omitting archive.sha256. This capture records selected visible turns in dialogue order. Observation time is import time; original source time, token counts and model receipts were unavailable. Never infer those fields. Append corrections. Close only on explicit decision.

```mermaid
flowchart LR
 H[Read header] --> V[Validate event and message]
 V --> D[Check digest and sequence]
 D --> R[Replay visible dialogue]
```
