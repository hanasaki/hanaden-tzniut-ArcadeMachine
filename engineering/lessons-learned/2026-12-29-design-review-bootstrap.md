# Design-review bootstrap — observed lessons, 2026-12-29

Scope: documentation and Git transfer package only. Product code and product tests did not run.

| Observation | Result | Correction / lesson |
|---|---|---|
| Specialist reviewed crate/tree boundaries and challenged the initial cartridge layout. | Effective | Match the existing JSON manifest and source/assets/docs package contract. Do not invent competing schemas. |
| Initial git staged whitespace gate failed on inherited Markdown hard breaks and an extra terminal blank line. | Failed, corrected | Normalize before committing and rerun git diff --cached --check. Do not count expected Markdown formatting as a code/test pass. |
| Initial bundle exported only refs/heads/main. A plain git clone did not find remote HEAD and left no working checkout. | Failed, corrected | Export both HEAD and main, repeat a fresh ordinary git clone; require clean checkout and exact commit. Do not treat bundle verify alone as sufficient. |
| Independent clone, git fsck, archived content comparison, exact Markdown comparison, section/fence/schema checks and gate checks passed after correction. | Effective | Keep independent restore as a mandatory delivery test, not only archive creation. |
| GitHub connector read access is verified; shell gh has no authenticated account. | Blocked for direct push | Create/authorize target and verify intended remote write permission. Never assume connector authentication equals shell authentication. |

The first successful restored commit was 1c4e473a08f0202b2b179a3837d630cdff0c9a3f. This record is a follow-up commit, so repeat restoration checks on the updated delivery. Mermaid source blocks and text wireframes are present, but graphical rendering remains unqualified.
