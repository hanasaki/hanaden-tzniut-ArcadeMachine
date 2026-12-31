# Acceptance

Each requirement owns its suite in [specs](../specs/engineering.md). Record run ID, exact build, inputs, expected and actual results, validation and verification evidence before marking any requirement passed.

## Running the contract checks

Run `python3 tests/verify_requirements.py` from the repository root. The checker uses the Python 3 standard library and needs no package installation. Scenario suites are acceptance contract fixtures with execution status `NOT RUN`. The checker validates their structure and rollup behavior. Game execution evidence is recorded separately when available.
