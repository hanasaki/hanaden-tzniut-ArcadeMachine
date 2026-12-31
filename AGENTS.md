# Arcade Machine working contract

Read README.md, specs/engineering.md, the architecture document and engineering/recovery-gaps.md before changing the design. The active product target is the browser application.

Edit an owned requirement under specs/strategies and retain its HAM identifier, parent/child links, acceptance inputs, expected output, verification and validation. Every individual node owns its tests. Record unavailable execution evidence as NOT RUN or the explicit measured failure. Count a physical test execution once when rolling up suites.

Regenerate and verify documentation after requirement changes:

```sh
python3 specs/assemble.py
python3 tests/verify_requirements.py
```

Use ASCII for newly authored engineering prose and schema metadata. Preserve exact original bytes of recovered standards and recorded dialogue. Keep unrelated project implementation outside this game repository. Historical native/editor clauses remain deferred until the product scope expands explicitly.

Work within the assigned files and report changed paths, checks run and unresolved issues. Maintain game-local Chronicle records with exact available public source text, known source/capture time and explicit capture gaps. Never invent dialogue, token accounting, identities or test outcomes.

Consult .gitmessage before an authorized commit. Mint required commit metadata from live system data. Resolve the GitHub author from the authenticated repository owner through the GitHub API and preserve the returned attribution. Record recorded-by using the actual Git configuration name and email. Never fabricate an identity, substitute an unverified address or impersonate another contributor. Attribution identifies who the system records as author or recorder. Human approval requires separate explicit authorization evidence and cannot be inferred from an author, signer or recorded-by field. Only the parent integration worker owns Git publication and branch operations.
