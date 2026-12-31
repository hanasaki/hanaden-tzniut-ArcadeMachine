# Least-cost swarm routing

Select the least expensive eligible model at each swarm claim using an explicit, replayable quotation set. No provider or model family has priority.

## Required behavior

**ROUTING-01**  Require a nonempty unique provider-qualified model name, availability, a quote valid beyond the catalog evaluation time, sufficient context for estimated input plus output, every explicit capability and known rates. Reject duplicate names. Missing price never means free. The caller supplies fresh time, availability and rates.

**ROUTING-02**  Use integer micro-USD per million tokens, integer fixed micro-USD and a budget in micro-USD. Compute pico-USD as input × input_rate + output × output_rate + fixed_micro_usd × 1000000 using checked wide arithmetic. Reject over-budget candidates. Minimize cost, breaking ties by lexicographic model ID.

**ROUTING-03**  Return the model, decimal cost string and a cost or exclusion reason per candidate. No eligible model means stop. Re-evaluate before each new delegated assignment. The orchestrator persists the input and selection. Retries of the same command ID must not silently reprice.

**ROUTING-04**  Astra, Sol, Luna and Terra are user examples, not evidence of availability or pricing. Support arbitrary identifiers and explicitly priced local models. Live catalog discovery, API billing and inference are outside this release.

## Acceptance vectors

| Case | Input and preconditions | Required observation |
|---|---|---|
| ROUTING-T01 | Input 100, output 300, both rates 5, fixed 0 | 2000 pico-USD |
| ROUTING-T02 | Equal rates and totals for B then A | Choose A |
| ROUTING-T03 | Unavailable zero-cost model with priced eligible model | Select priced model |
| ROUTING-T04 | Missing input rate, expired quote and inadequate context only | NO_ELIGIBLE_MODEL |
| ROUTING-T05 | Use examples/swarm.ndjson | fixture-local, cost 10000000 pico-USD |

## Construction order

Read the published boundary and dependency list. Compile a consumer against an interface double before linking the provider. Run the cases above independently, then rerun them through the composed application wherever the port is externally observable. Capture inputs, observed outputs, process status and failure evidence for each case.
