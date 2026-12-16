import type { DataProjectSlug } from './dataProjects'

type EvidenceLink = { label: string; href: string }
type Dossier = {
  repo: string; revision: string; updated: string; public: boolean; reviewed?: string; execution?: EvidenceLink
  problemTitle: string; problem: string; stakes: string; constraints: string[]
  definitions: { name: string; meaning: string; consequence: string }[]
  tools: { name: string; job: string; artifact: string }[]
  decisions: { title: string; alternative: string; rationale: string; cost: string }[]
  walkthrough: { title: string; context: string; steps: [string, string][]; conclusion: string }
  interfaceTitle: string; interfaceRationale: string
  analysis?: { question: string; method: string; finding: string; interpretation: string; source: EvidenceLink }
  checks: { name: string; expected: string; observed: string; kind: string; source?: EvidenceLink }[]
  metrics: { value: string; label: string; context: string }[]
  iterations: { status: string; title: string; finding: string; response: string }[]
  lessons: [string, string][]
  evidence: EvidenceLink[]
}

// Reviewed against these GitHub snapshots on December 14, 2026.
// Local execution reports remain attributed reports, not fresh portfolio test runs.
const revisions = {
  marketpulse: 'e6b4e8c9806938e9593c691d128dc0c9257d7057',
  atlasiq: 'b3dc75a09acf8a36475042dfe30bc4ae1632d359',
  signalflow: 'b034a261cfaf175a89c7fdd14fc993008a239368',
  patient: '03f1a64573e9a688bdb12aac1b3523c3d09db170',
  diabetes: 'dd7289e1a1274aabb6587ae24d8a50b3f2b70aaa',
}
const source = (repo: string, revision: string, path: string, label: string): EvidenceLink => ({ label, href: `https://github.com/anusharama100/${repo}/blob/${revision}/${path}` })
const mp = (path: string, label: string) => source('marketpulse', revisions.marketpulse, path, label)
const at = (path: string, label: string) => source('atlasiq', revisions.atlasiq, path, label)
const sf = (path: string, label: string) => source('signalflow', revisions.signalflow, path, label)

export const dataProjectDossiers: Record<DataProjectSlug, Dossier> = {
  marketpulse: {
    repo: 'marketpulse', revision: revisions.marketpulse, updated: 'November 8, 2026', public: true,
    problemTitle: 'A correct-looking chart can hide an incorrect pipeline.',
    problem: 'When a market message repeats, a naïve aggregate can count the same volume twice. When an old observation arrives late, the stored facts and a closed streaming window can disagree. When a worker fails after committing a batch, retrying can duplicate a result. A polished price chart alone makes none of these failure modes visible.',
    stakes: 'I built a historical replay lab in which a reviewer can follow one source identity through delivery, acceptance, aggregation, and recovery. The central requirement was explainability under failure: preserve the source facts, expose each processing decision, and make repeated experiments comparable.',
    constraints: ['Use attributable historical data without a paid market-data account.', 'Run the complete demonstration locally with bounded state and one worker.', 'Separate a source observation, a delivery attempt, and a window aggregate.'],
    definitions: [
      { name: 'Source bar', meaning: 'One symbol’s price and volume for one minute, quoted in USDT.', consequence: 'The default source has 4,320 bars across three symbols on January 6, 2025. These are historical observations, not live trades.' },
      { name: 'Delivery attempt', meaning: 'A Kafka topic, partition, and offset identify a delivered envelope.', consequence: 'A repeated source event receives another audit decision without becoming another accepted market fact.' },
      { name: 'Window result', meaning: 'Open, high, low, close, and volume calculated for an event-time interval.', consequence: 'A watermark can exclude a late observation from a closed window even though the fact store retains it.' },
    ],
    tools: [
      { name: 'Python + event contracts', job: 'Verify archive checksums, normalize timestamps and decimals, and assign versioned event identities.', artifact: 'Source manifests, validated envelopes, deterministic replay configuration.' },
      { name: 'Kafka + Spark Structured Streaming', job: 'Deliver messages and exercise real event-time windows, watermarks, checkpoints, and callback retries.', artifact: 'Raw delivery decisions, curated messages, progress records, window output.' },
      { name: 'PostgreSQL + SQL', job: 'Commit facts, audit records, and an outbox together; use a batch ledger for retry-safe sink writes.', artifact: 'Unique source facts, delivery audit, window tables, independent SQL reconciliation.' },
      { name: 'FastAPI + Next.js / TypeScript', job: 'Connect the warehouse to market exploration and operational investigation.', artifact: 'Six product views, bounded API queries, keyboard chart inspection, CSV export.' },
    ],
    decisions: [
      { title: 'Two identities, two honest counts', alternative: 'Use one event count everywhere, or discard duplicates before leaving an audit record.', rationale: 'Delivery identity answers what the transport did; source identity answers what happened in the market. Keeping both makes duplicate behavior measurable without inflating accepted volume.', cost: 'The interface must explain why delivery and fact counts differ. Additional audit storage is intentional, rather than a discrepancy to hide.' },
      { title: 'Retain late facts; explain closed windows', alternative: 'Drop late observations everywhere, or force a synthetic future bar to advance the final watermark.', rationale: 'The source fact remains valid even when it misses a window’s lateness policy. Real Spark state and explicit provisional windows expose that boundary instead of manufacturing completion.', cost: 'Facts and aggregates need separate completeness explanations. The bounded event collection is suitable for this lab, not an unlimited tick stream.' },
      { title: 'Guarantee the database boundary precisely', alternative: 'Describe the entire broker-to-database pipeline as exactly once.', rationale: 'A transactional batch ledger prevents the same committed sink batch from being written twice after callback retry. The outbox can resend after a crash between broker acknowledgement and marking a row sent.', cost: 'Publication remains at least once. Checkpoint loss, multi-broker failover, and distributed recovery require separate experiments.' },
    ],
    walkthrough: {
      title: 'What happens when the worker fails after a commit?',
      context: 'Documented restart experiment. This walkthrough explains the recorded failure boundary; it does not run a new streaming job in your browser.',
      steps: [['Write', 'The window batch and its ledger entry commit in one PostgreSQL transaction.'], ['Interrupt', 'A durable fault marker triggers a failure before Spark receives successful acknowledgement.'], ['Retry', 'Restarting from the same checkpoint repeats the callback for that batch.'], ['Reconcile', 'The ledger suppresses the second warehouse write; recorded window values are not doubled.']],
      conclusion: 'The useful result is a named, reproducible recovery boundary. It supports idempotent database writes after this retry, rather than a blanket availability guarantee.',
    },
    interfaceTitle: 'Connect the market view to the operational explanation.',
    interfaceRationale: 'The six views separate “what did the market data show?” from “what did the pipeline do?” Overview and symbol exploration establish date, symbol, units, and interval. Streaming operations and replay experiments explain audit decisions and window membership. Catalog and architecture make the source and implementation available when a number needs investigation.',
    analysis: { question: 'Should a missing minute create a return?', method: 'The analytical SQL calculates a log return only when the previous observation is exactly one minute earlier. Moving averages and volatility require a contiguous 20-bar span; the anomaly baseline excludes the current return.', finding: 'The gap and synthetic-spike fixtures exercise these rules, and the recorded suite checks them independently of how convincing the price chart looks.', interpretation: 'A gap remains a gap. Interpolating it would change the meaning of volatility and could make an anomaly appear to be an observed market event. The flag is exploratory, not a trading recommendation.', source: mp('tests/test_loaders_api.py', 'Gap and anomaly checks') },
    checks: [
      { name: 'Duplicate delivery', expected: 'Repeated deliveries increase audit counts, not unique facts.', observed: '44 duplicates were audited while all 4,320 source identities remained unique.', kind: 'Recorded Kafka / Spark experiment', source: mp('docs/verification.md', 'Scenario results') },
      { name: 'Late arrival', expected: 'Retain valid facts and expose watermark exclusions separately.', observed: 'Three actual Spark watermark drops; all 4,320 source facts retained.', kind: 'Recorded Kafka / Spark experiment', source: mp('docs/evidence/streaming-verification.json', 'Machine-readable runs') },
      { name: 'Window arithmetic', expected: 'Streaming OHLCV agrees with an independent aggregation for matching membership.', observed: 'Nine scenario/window configurations had zero exact-value mismatches. Deliberately late runs were checked separately.', kind: 'Recorded SQL reconciliation', source: mp('docs/evidence/window-reference.json', 'Independent reference') },
      { name: 'Clean setup', expected: 'New source cache, checkpoints, and volumes reproduce the baseline.', observed: '4,320 facts and 864 five-minute windows in the isolated clean stack.', kind: 'Recorded clean-checkout run', source: mp('docs/evidence/clean-checkout.json', 'Clean-checkout evidence') },
    ],
    metrics: [
      { value: '4,320', label: 'unique source bars', context: 'Fixed historical replay; the same event fingerprint across recorded scenarios.' },
      { value: '44', label: 'duplicates explained', context: 'Recorded duplicate scenario; no additional accepted market facts.' },
      { value: '0', label: 'OHLCV mismatches', context: 'Nine recorded reference configurations with matching window membership.' },
    ],
    iterations: [
      { status: 'Implemented fix', title: 'A successful run still failed in telemetry', finding: 'Spark 4 returned offsets as both JSON-compatible values and Python-literal mappings, including null initial offsets. The first parser rejected some progress records after processing had already occurred.', response: 'A safe mapping parser and focused regression checks now handle those forms. Failed development attempts remain in the ledger, while final successful runs are identified explicitly.' },
      { status: 'Implemented fix', title: 'Changing chart ranges broke inspection', finding: 'Switching from a 24-hour series to a one-hour series retained an out-of-range active index.', response: 'The active bar is clamped and loading state synchronized. Browser coverage includes keyboard inspection of the smaller series.' },
    ],
    lessons: [['A recovery claim needs a location', '“Retry safe” became useful only after identifying the transaction, acknowledgement, and checkpoint involved. I would apply the same discipline to any workflow with background jobs or external side effects.'], ['Operational state belongs in the product', 'Exposing the audit changed the dashboard from an attractive endpoint into a tool for reasoning about correctness. A disagreement between facts and windows can be expected behavior, but it must be explainable.']],
    evidence: [mp('portfolio/case-study.md', 'Implementation narrative'), mp('services/warehouse_loader/postgres.py', 'Transactional sink'), mp('docs/verification.md', 'Verification record')],
  },
  atlasiq: {
    repo: 'atlasiq', revision: revisions.atlasiq, updated: 'November 8, 2026', public: true,
    problemTitle: 'A demand chart is only as trustworthy as its publication path.',
    problem: 'NYC Yellow taxi files are large, imperfect, and subject to revision. They also lack a stable trip identifier. Appending every refresh can duplicate activity; silently dropping invalid rows obscures the population; serving new raw data before transformations finish can expose an incomplete analytical month.',
    stakes: 'I built AtlasIQ to connect urban-mobility questions to a reproducible warehouse. A reviewer should be able to explore observed trips by date or zone, inspect exclusions, and trace the chart to a checked publication. The engineering problem was controlled refresh and reliable interpretation, rather than making another dashboard from a CSV.',
    constraints: ['Match the monthly source cadence with batch processing.', 'Use a deterministic 100,000-record cap per month for reviewable local runs.', 'Keep sample totals, source coverage, and weather granularity explicit.'],
    definitions: [
      { name: 'Selected population', meaning: '100,000 fingerprint-ordered records per source month, before validation.', consequence: 'Equal caps do not estimate changes in city-wide demand. Deterministic selection is reproducible, but is not claimed to be an unbiased probability sample.' },
      { name: 'Accepted trip', meaning: 'A selected row that passes the documented trip and positive-fare rules.', consequence: 'Refunds and invalid rows are excluded from these KPIs. Rejection reasons remain inspectable rather than disappearing.' },
      { name: 'Time and weather', meaning: 'NYC wall-clock demand with a unique UTC reporting-day weather join.', consequence: 'One LaGuardia daily station is a city-level proxy. It does not support neighborhood weather, hourly weather, or causal claims.' },
    ],
    tools: [
      { name: 'Python + DuckDB', job: 'Land immutable checksummed Parquet files and select a bounded sample without decoding millions of rows in Python.', artifact: 'Source manifests, selected rows, validation outcomes, quarantined records.' },
      { name: 'PostgreSQL + dbt', job: 'Replace monthly partitions transactionally and model dates, hours, zone roles, trips, and analytical marts.', artifact: 'Trip fact, dimensions, 15 models, quality checks, active publication metadata.' },
      { name: 'Airflow + Docker', job: 'Sequence bootstrap, ingestion, transformation, validation, and publication in an isolated local stack.', artifact: 'A five-task DAG execution record and reproducible service configuration.' },
      { name: 'FastAPI + TypeScript + SQL', job: 'Serve typed analytical endpoints and seven interactive views; answer specific questions with saved SQL outputs.', artifact: 'Demand and zone exploration, quality/run views, 12 analytical query files, CSV export.' },
    ],
    decisions: [
      { title: 'Batch at the source’s pace', alternative: 'Route ingestion through a streaming broker before warehousing.', rationale: 'The source publishes monthly with a delay. Explicit backfills and a low-frequency DAG match the information actually available, while PostgreSQL transactions provide a clear refresh boundary.', cost: 'The product answers historical exploration questions. Live dispatch questions would need a different source and freshness contract.' },
      { title: 'Replace a month instead of guessing a trip ID', alternative: 'Construct an assumed business key from timestamps and fare, then append or upsert individual trips.', rationale: 'A payload fingerprint plus atomic monthly replacement handles revised and deleted source rows without inventing a stable identifier. An advisory lock serializes replacement; failed partial loads roll back.', cost: 'A changed partition must be rewritten. Indistinguishable legitimate duplicates and hash collisions remain documented identity limitations.' },
      { title: 'Gate analytical publication', alternative: 'Serve each raw refresh as soon as ingestion finishes.', rationale: 'Loaded does not mean ready. The API waits until dbt transformations and checks cover all active partitions; operational endpoints remain inspectable during recovery.', cost: 'The gate can briefly pause analytics. A versioned serving-schema swap is the next availability improvement, not an already implemented guarantee.' },
    ],
    walkthrough: {
      title: 'Replaying February must leave January and March alone.',
      context: 'Recorded January–March backfill and middle-partition replay. Counts describe bounded samples, not the entire NYC taxi population.',
      steps: [['Before', 'Three active months contain 284,899 accepted trips. Their counts, run IDs, and sorted trip fingerprints are recorded.'], ['Replace', 'February’s raw partition is replaced, then its changed active run triggers the corresponding dbt fact refresh.'], ['Validate', 'The combined model passes all 17 dbt tests and publication checks before analytics are served.'], ['Compare', 'All three counts and fingerprints remain identical; only February’s active run changes. January and March keep their run IDs.']],
      conclusion: 'Replay correctness means more than getting the same grand total. The check verifies unchanged neighboring partitions and the actual identity set in each month.',
    },
    interfaceTitle: 'Let an analyst move from a pattern to its provenance.',
    interfaceRationale: 'Overview establishes coverage; Demand Explorer and Zone Comparison support focused questions; Weather & Demand keeps context descriptive. Data Quality and Pipeline Runs expose acceptance and freshness, while Methodology explains sampling and calculations. The dashboard treats these operational views as part of interpreting a chart, rather than hiding them in a separate engineering report.',
    analysis: { question: 'Where do the most observed journeys begin?', method: 'The zone-ranking query groups accepted trips by pickup zone, joins the official zone names, and applies dense ranking. Its input is the checked January–March warehouse publication.', finding: 'The saved SQL report ranks Midtown Center highest with 13,260 observed trips in the accepted sample.', interpretation: 'This gives an analyst a starting point for zone drilldown. The conclusion is conditional on deterministic sampling and exclusions; it does not establish all-city demand, profitability, or where a fleet should be deployed.', source: at('docs/INSIGHTS.md', 'Executed query findings') },
    checks: [
      { name: 'Population reconciliation', expected: 'Selected = accepted + rejected, with reasons retained.', observed: '300,000 selected = 284,899 accepted + 15,101 rejected across January–March.', kind: 'Recorded three-month backfill', source: at('docs/evidence/multi-month-backfill.json', 'Backfill evidence') },
      { name: 'Middle-partition replay', expected: 'Same trip sets and counts; neighboring active runs unchanged.', observed: 'February replay preserved all three fingerprints and counts, plus January/March run IDs.', kind: 'Recorded replay', source: at('docs/VERIFICATION.md', 'Replay verification') },
      { name: 'Refresh failure', expected: 'A partial load cannot leave half of a replacement month.', observed: 'Disposable-database tests cover partial-load rollback and removal of deleted source rows.', kind: 'Repository test evidence', source: at('tests/test_warehouse.py', 'Warehouse tests') },
      { name: 'Interface consistency', expected: 'Filtered chart, API total, keyboard readout, and CSV describe the same population.', observed: 'The multi-month report records 12 desktop/mobile checks, including boundary dates and coverage-relative exports.', kind: 'Recorded browser regression', source: at('docs/VERIFICATION.md', 'Interface verification') },
    ],
    metrics: [
      { value: '300,000', label: 'records selected', context: '100,000 per month, January–March 2025; deterministic bounded samples.' },
      { value: '284,899', label: 'trips accepted', context: '15,101 rejections retained for inspection; totals reconcile to selection.' },
      { value: '17', label: 'dbt checks passed', context: 'Recorded combined build and February replay; not a production SLA.' },
    ],
    iterations: [
      { status: 'Implemented refinement', title: 'A filter must change every representation', finding: 'The interface refinement needed to keep shortcut dates, cumulative chart totals, keyboard inspection, and downloaded records in agreement.', response: 'Browser checks compare the coverage-relative seven-day selection and CSV sum with the filtered API total. The final report extends coverage across a month boundary.' },
      { status: 'Next design iteration', title: 'Correct publication can still interrupt access', finding: 'The current barrier favors correctness by withholding analytical metrics while active partitions are not fully published.', response: 'A versioned serving snapshot would let the last checked publication remain available during a failed refresh. This remains a proposed availability improvement to verify with failure injection.' },
    ],
    lessons: [['Sampling changes the product question', 'A reproducible sample is valuable for checking the pipeline, but its totals cannot automatically answer population-level demand questions. Coverage and exclusions belong beside the chart.'], ['Publication is an explicit state', 'I learned to separate source arrival, successful loading, checked transformations, and served results. Treating those as one “success” hides the most consequential refresh failures.']],
    evidence: [at('portfolio/case-study.md', 'Implementation narrative'), at('docs/ADRS.md', 'Architecture decisions'), at('analyses/README.md', '12 analytical questions'), at('docs/VERIFICATION.md', 'Verification record')],
  },
  signalflow: {
    repo: 'signalflow', revision: revisions.signalflow, updated: 'December 14, 2026', public: true,
    problemTitle: 'A low number is not useful if its meaning is uncertain.',
    problem: 'Grid-carbon data arrives as forecasts, delayed actuals, and revised payloads. A dashboard that substitutes a forecast for a missing actual can produce a plausible but misleading comparison. A replay can also duplicate source events, and a recent fetch can make stale observations appear fresh.',
    stakes: 'I built a complete ingestion-to-interface path that preserves those distinctions. The product lets a reviewer inspect national grid intensity and compare the historical timing of a hypothetical compute workload. Correct interval coverage and understandable assumptions matter more than a dramatic “carbon saved” headline.',
    constraints: ['Use the public NESO source with its attribution and half-hour intervals.', 'Make the default local path work without a broker or cloud account.', 'Separate observed data, source forecast accuracy, and hypothetical workload estimates.'],
    definitions: [
      { name: 'Intensity interval', meaning: 'A timezone-aware 30-minute interval in gCO₂/kWh, with forecast and nullable actual.', consequence: 'Missing actuals stay unknown. Forecast error only uses rows where an actual exists.' },
      { name: 'Revision', meaning: 'A changed canonical source payload for an interval already seen.', consequence: 'Exact repeats are no-ops, but changed payloads remain auditable. A delayed forecast-only payload cannot erase a known actual.' },
      { name: 'Workload estimate', meaning: 'IT kW × duration × PUE × mean observed intensity ÷ 1,000.', consequence: 'The result is kgCO₂ for a complete historical window, excluding embodied emissions. It is neither future scheduling advice nor measured operating savings.' },
    ],
    tools: [
      { name: 'Python + HTTP client', job: 'Fetch bounded daily source windows, validate interval contracts, retry transient failures, and record failed runs.', artifact: 'Canonical payload hashes, accepted/rejected raw records, interval observations.' },
      { name: 'SQLite / PostgreSQL + SQLAlchemy', job: 'Use one transaction for raw-event claims and analytical projections in both execution paths.', artifact: 'Revision-aware observations, atomic generation-mix replacement, durable run history.' },
      { name: 'Kafka + dbt + Airflow', job: 'Exercise retained broker replay and build a separate daily analytical mart with orchestration.', artifact: 'Offset-replay evidence, two dbt models and 12 data checks, three-task DAG records.' },
      { name: 'FastAPI + JavaScript / SVG', job: 'Explain freshness and missingness through time-series inspection and a bounded scenario form.', artifact: 'Operational dashboard, validated API, CSV export, historical workload comparison.' },
    ],
    decisions: [
      { title: 'Default to direct polling; justify Kafka separately', alternative: 'Require the full broker stack for every local demonstration.', rationale: 'Direct Python/SQLite ingestion establishes a usable product with fewer services. Kafka adds value when testing retained-event replay or independent consumption. Both paths share validation and persistence, so transport does not define correctness.', cost: 'The direct path revisits saved payloads or the upstream API. Broker-managed backlog and independent consumers require the separate Kafka profile. The trade study does not claim measured cost or speed superiority.' },
      { title: 'Make missingness survive the whole stack', alternative: 'Fill missing actuals with zero or the forecast to keep charts and comparisons populated.', rationale: 'Unknown is not clean energy. Null actuals are excluded from MAE, and scenario candidates require observed values with exact 30-minute adjacency.', cost: 'Some comparisons are unavailable. Explaining that state is preferable to returning an estimate whose coverage is false.' },
      { title: 'Acknowledge only after durable processing', alternative: 'Commit the consumer offset before writing the database, or imply one transaction spans Kafka and SQL.', rationale: 'The raw claim and projections commit together. Offsets are acknowledged afterward. Redelivery after a database commit is harmless because the canonical event identity is already present.', cost: 'This is idempotent at-least-once processing. Dead-letter publication can repeat around a crash, and outage recovery time still needs a controlled benchmark.' },
    ],
    walkthrough: {
      title: 'Why can a stored forecast stay out of a historical comparison?',
      context: 'Schematic of the implemented revision and eligibility rules. This explains source handling, rather than fabricating a new live observation.',
      steps: [['Forecast', 'An interval arrives with a forecast and no actual. Its raw payload is retained; the actual stays null.'], ['Observe', 'A later payload adds the actual. The revision becomes auditable and the interval can contribute to observed calculations.'], ['Protect', 'A delayed forecast-only delivery cannot overwrite that known actual. Exact repeats add no new raw event.'], ['Compare', 'A workload window is eligible only when every required actual exists and adjacent starts are exactly 30 minutes apart.']],
      conclusion: 'The interface’s unavailable state follows the data model. It makes the reason for withholding a calculation inspectable, instead of disguising a gap as a precise result.',
    },
    interfaceTitle: 'Show the assumption before the estimate.',
    interfaceRationale: 'The observatory separates forecast and actual series, provides source context, and measures freshness from the interval end rather than the fetch time. The workload form exposes IT power, duration, and PUE. Editing an input invalidates the previous result, so a number cannot silently refer to stale assumptions.',
    analysis: { question: 'What changes when the same workload runs at another time?', method: 'For the recorded example, 100 kW of IT power × 2 hours × PUE 1.2 gives 240 kWh. The explorer checks complete, contiguous observed windows, then compares their mean intensity.', finding: 'In the captured seven-day sample, the lowest window averaged 51 gCO₂/kWh and the highest 192.75. The same 240 kWh therefore gives 12.24 versus 46.26 kgCO₂.', interpretation: 'The 34.02 kgCO₂ difference demonstrates historical timing sensitivity. A deployable scheduler would also need future forecast evaluation, workload constraints, and an operational trial; this estimate is not measured savings.', source: sf('docs/case-study.md', 'Recorded workload example') },
    checks: [
      { name: 'Default-path replay', expected: 'An identical payload creates no new raw event or interval.', observed: '672 recorded events replayed with zero additions; 336 intensity intervals preserved.', kind: 'Recorded SQLite / real-source run', source: sf('docs/verification-data.json', 'Direct-path record') },
      { name: 'Broker-path replay', expected: 'Retained messages drain without duplicating durable observations.', observed: 'A separate 674-payload snapshot replay reached zero lag on all three partitions without changing event/observation counts.', kind: 'Recorded PostgreSQL / Kafka run', source: sf('docs/integration-evidence.json', 'Broker integration record') },
      { name: 'Commit ordering and source failure', expected: 'A visible database write precedes acknowledgement; failed processing leaves the offset unacknowledged.', observed: 'December 14 documentation records 12 tagged acceptance cases and all 37 tests passing on SQLite. Offset tests use a simulated consumer.', kind: 'Reported local tests, reviewed in source', source: sf('docs/verification.md', 'Acceptance requirements') },
      { name: 'Analytical integration', expected: 'Daily models and orchestration execute against the container warehouse.', observed: 'Two models, 12 dbt checks, and all three Airflow tasks completed in the recorded local integration.', kind: 'Recorded container integration', source: sf('docs/integration-evidence.json', 'Integration evidence') },
    ],
    metrics: [
      { value: '336', label: 'intensity intervals', context: 'Seven-day direct-path capture, accompanied by 336 generation intervals.' },
      { value: '0', label: 'events added on exact replay', context: '672 direct-path payloads; the separate broker snapshot contained 674.' },
      { value: '37', label: 'tests reported passing', context: 'December 14 SQLite run; 12 tagged cases map requirements to acceptance checks.' },
    ],
    iterations: [
      { status: 'Implemented fix', title: 'Database drivers disagreed about conflict claims', finding: 'PostgreSQL integration exposed a row-count assumption that had not appeared on the SQLite path.', response: 'Conflict claims use RETURNING instead of relying on driver row counts. The integration report records the PostgreSQL suite and the still-passing SQLite suite separately.' },
      { status: 'Documented December 14', title: 'Infrastructure choice needed an explicit decision', finding: 'Two ingestion paths were implemented, but a reviewer needed to know which one to start with and when the added services were justified.', response: 'The updated trade study compares setup, replay, and recovery; the acceptance sequence starts with shared contracts, then verifies each path and the operational handoff.' },
    ],
    lessons: [['A simpler default makes the architecture easier to evaluate', 'A small working path establishes product value. Adding a broker is meaningful when it tests an actual replay or consumer requirement; a longer technology list is not a result.'], ['Uncertainty is a designed state', 'Null values, stale intervals, and incomplete windows need language and behavior in the interface. Preserving them in storage made it possible to explain them honestly in the product.']],
    evidence: [sf('docs/architecture.md', 'Trade study and integration plan'), sf('docs/verification.md', 'Acceptance checks'), sf('signalflow/analytics.py', 'Calculation and coverage rules')],
  },
  'patient-journey': {
  "repo": "Patient-Journey-Insights",
  "revision": "f0bf1bab9a7ed0758df9eeb34b6b544c8e85da51",
  "updated": "December 16, 2026",
  "public": false,
  "problemTitle": "Related records need a shared analytical meaning.",
  "problem": "Claims, patients, providers, and prescriptions describe different units. The original dashboard rendered, but its warehouse loader wrote without an explicit schema, its SQL and file views disagreed on readmission units, and its date/state controls did not change the analysis. A rendered chart was not enough to establish a working analytical product.",
  "stakes": "I completed the extraction-to-interface workflow, preserving primary and foreign keys, publishing the warehouse atomically, and using one analytical definition for both input paths. The acceptance goal was concrete: regenerate the synthetic records, load them, reconcile the outputs, and keep the last valid publication if a replacement fails.",
  "constraints": [
    "Keep the demonstration synthetic and reproducible with seed 42.",
    "Support a complete Docker setup and a lightweight native file-based review.",
    "Separate patients, claims, proportions, percentages, and generated financial values."
  ],
  "definitions": [
    {
      "name": "Entity and grain",
      "meaning": "Patient, provider, claim, and prescription have separate identifiers.",
      "consequence": "A count of claims is not a count of patients. Joins and summary labels must state which entity is being counted."
    },
    {
      "name": "Accepted claim",
      "meaning": "A cleaned claim has a unique ID, valid references, positive cent-rounded cost, and a valid admission/discharge sequence.",
      "consequence": "The completed run retains 10,000 claims. Invalid relationships fail validation before publication, rather than producing an unexplained join loss."
    },
    {
      "name": "Shared measure",
      "meaning": "Readmission is a recorded return 1–30 days after discharge. Cost per day uses max(length of stay, 1).",
      "consequence": "Same-day stays use one billable day. SQL percentages multiply the claim proportion by 100. File and database views now use the same denominators and cohort filters."
    }
  ],
  "tools": [
    {
      "name": "Python + pandas",
      "job": "Extract demonstration records, deduplicate entity IDs, coerce types, and derive analytical fields.",
      "artifact": "Separate extraction/transformation modules and per-entity cleaned datasets."
    },
    {
      "name": "Parquet",
      "job": "Persist bronze source outputs and silver cleaned outputs without requiring the warehouse to inspect each stage.",
      "artifact": "Reviewable intermediate files, including the dashboard’s file-based input path."
    },
    {
      "name": "PostgreSQL + SQL",
      "job": "Publish a constrained snapshot under an advisory lock in the explicit healthcare schema. Roll back failed replacements and retain analytical views.",
      "artifact": "Primary/foreign keys, reference dimensions, transactional loader, provider and diagnosis views."
    },
    {
      "name": "Streamlit + Plotly / Airflow",
      "job": "Expose working date/state controls and data-source selection; orchestrate the same extraction, transformation and publication stages in an isolated runtime.",
      "artifact": "Four analytical views, filtered CSV export, three successfully executed Airflow tasks."
    }
  ],
  "decisions": [
    {
      "title": "Publish a transaction, not independent table replacements",
      "alternative": "Use to_sql(replace) independently for each entity and infer success from row counts.",
      "rationale": "The loader validates relationships first, targets one schema, and replaces the snapshot in a single transaction while preserving constraints and views. An injected failure after partial writing leaves the prior publication intact.",
      "cost": "This is a bounded full-snapshot loader. Larger sources would need versioned or incremental publication and migration tooling, rather than an unsupported scale claim."
    },
    {
      "title": "One definition across both input paths",
      "alternative": "Maintain separate SQL and file calculations and round proportions independently inside each chart.",
      "rationale": "A shared analytical module applies dates, provider states, unique-patient counts and measure definitions to either source. Integration checks compare the results and validate provider SQL percentage units.",
      "cost": "The database path currently reads the bounded demonstration into pandas. Pushing large cohort queries into SQL would need the same contracts and parity tests."
    },
    {
      "title": "Make orchestration a real executable path",
      "alternative": "Keep a placeholder file sensor and a broad dependency installation without executing the DAG.",
      "rationale": "The completed three-task DAG calls the same project stages using a dedicated Python environment, separate from Airflow dependencies. The recorded isolated DAG test executed every task successfully.",
      "cost": "A local DAG test establishes task execution. Production schedules, alert delivery, access controls and availability remain different operational requirements."
    }
  ],
  "walkthrough": {
    "title": "Can a failed refresh replace a valid publication?",
    "context": "Executed rollback scenario against a separate PostgreSQL test database, using the completed synthetic dataset.",
    "steps": [
      [
        "Establish",
        "Publish the four entities and record the existing analytical totals."
      ],
      [
        "Interrupt",
        "Inject a failure after truncation and a partial replacement write inside the transaction."
      ],
      [
        "Roll back",
        "The transaction aborts; the previously committed snapshot remains queryable with its constraints and views."
      ],
      [
        "Compare",
        "The integration suite confirms the original counts and analytical measures remain unchanged."
      ]
    ],
    "conclusion": "The failure check tests the actual publication boundary. A successful interface is supported by a verified database recovery behavior."
  },
  "interfaceTitle": "Organize analysis around a question and a denominator.",
  "interfaceRationale": "The finished dashboard has Overview, Providers, Medication supply, and Data quality & method views. Date and provider-state controls now change the selected population and exported records. Explicit source selection makes it possible to compare the same question using Parquet or PostgreSQL, without silently replacing a failed database with files.",
  "checks": [
    {
      "name": "Full pipeline",
      "expected": "Generate, transform, validate, load, and reconcile all four entities.",
      "observed": "5,000 patients, 100 providers, 10,000 claims and 15,000 prescriptions; file/database counts and measures match.",
      "kind": "Executed native and Docker runs · December 16"
    },
    {
      "name": "Repeat and failed replacement",
      "expected": "A repeat preserves counts; a partial failure preserves the previous publication.",
      "observed": "Both checks pass against the isolated PostgreSQL test database, with primary/foreign keys and views retained.",
      "kind": "Executed integration checks"
    },
    {
      "name": "Analytical agreement",
      "expected": "SQL and file paths agree on counts, cost and readmission units.",
      "observed": "Provider SQL percentages and shared file measures reconcile; the existing analytical SQL file completes successfully.",
      "kind": "Executed queries and assertions"
    },
    {
      "name": "Working interface",
      "expected": "Filters affect the population consistently across analyses and sources.",
      "observed": "California selects 1,731 claims; California plus January 2020 selects 25 in both paths. Clearing states produces the zero-row state.",
      "kind": "Desktop/mobile browser review"
    },
    {
      "name": "Orchestration",
      "expected": "Extract, transform and publish run in sequence using the project runtime.",
      "observed": "All three Airflow tasks succeeded in the isolated DAG test.",
      "kind": "Executed local Airflow test"
    }
  ],
  "metrics": [
    {
      "value": "30,100",
      "label": "synthetic records processed",
      "context": "Four entities: 5,000 patients, 100 providers, 10,000 claims and 15,000 prescriptions."
    },
    {
      "value": "9",
      "label": "integration tests passed",
      "context": "Includes repeat load, rollback, relationships, SQL percentage units, filters and analytical parity."
    },
    {
      "value": "3 / 3",
      "label": "Airflow tasks completed",
      "context": "Isolated extract → transform → publish execution; no production scheduler claim."
    }
  ],
  "iterations": [
    {
      "status": "Implemented and verified",
      "title": "Keep constraints when replacing data",
      "finding": "Implicit schema selection and independent table replacement made the warehouse result ambiguous.",
      "response": "The explicit-schema transaction now preserves reference relationships, views and the prior snapshot on failure. Replay and rollback are executed tests."
    },
    {
      "status": "Implemented and reviewed",
      "title": "Make controls and units mean the same thing",
      "finding": "Date/state controls were placeholders, and proportions could be presented as percentages inconsistently.",
      "response": "Both sources now use the shared cohort logic, real controls, stable filter state, and explicit denominator labels. Browser review confirmed filtered population parity."
    }
  ],
  "lessons": [
    [
      "The publication boundary defines success",
      "The useful check was not whether every table existed. It was whether a failed replacement could change a previously valid analysis. That changed both the loader and the verification strategy."
    ],
    [
      "Analytical definitions belong in shared code",
      "Fixing the warehouse exposed interface-level inconsistencies. A source selector becomes useful evidence only when both paths apply the same filters, grain and units."
    ]
  ],
  "evidence": [],
  "reviewed": "December 16, 2026",
  "execution": {
    "label": "Executed pipeline and verification record",
    "href": "/data-projects/evidence/patient-journey-verification.json"
  }
},
  'diabetes-readmission': {
  "repo": "Diabetes-Readmission-Project",
  "revision": "d7771ae2dec263a5e526aa1b4c5b7feb1fcc688f",
  "updated": "December 16, 2026",
  "public": false,
  "problemTitle": "A model score needs an evaluation story.",
  "problem": "The original application mixed encounter counts with patient counts, fitted models during server startup, mislabeled average precision, and assigned unvalidated clinical risk categories. A comparison could look convincing without identifying the evaluated population or the model version that produced it.",
  "stakes": "I completed a reproducible training and serving workflow. Training now saves fitted pipelines and evaluation artifacts; the interface loads those models, exposes the grouped split and exact metric names, validates inputs, and shows the two outputs separately. I then executed the full dataset in native and clean-container environments.",
  "constraints": [
    "Use historical encounter data for educational analysis.",
    "Compare both models on the same patient-grouped validation set.",
    "Do not treat the prediction form or prior scores as evidence of clinical readiness."
  ],
  "definitions": [
    {
      "name": "Target",
      "meaning": "The binary label is readmitted within 30 days, derived from the source readmitted field.",
      "consequence": "Other readmission timings are not the same outcome. The target definition must stay fixed across charts and model comparison."
    },
    {
      "name": "Evaluation unit",
      "meaning": "Rows are encounters; patient_nbr groups encounters belonging to one person.",
      "consequence": "GroupShuffleSplit reserves 20% of groups for validation with seed 42. This limits patient overlap; it does not establish temporal or external generalization."
    },
    {
      "name": "Prediction timing",
      "meaning": "The feature set includes length of stay and discharge disposition.",
      "consequence": "These attributes are not available at admission. A future evaluation must name the prediction moment and exclude information that would not yet exist at that moment."
    },
    {
      "name": "Evaluation metrics",
      "meaning": "ROC-AUC, average precision and Brier score describe different properties of the same held-out predictions.",
      "consequence": "The UI now labels average precision correctly and shows the prevalence baseline. Calibration bins and subgroup summaries are saved for inspection; no clinical threshold is assigned."
    }
  ],
  "tools": [
    {
      "name": "pandas + scikit-learn",
      "job": "Prepare encounter features, split by patient, encode categories, and fit a balanced logistic-regression baseline.",
      "artifact": "Eight numeric and ten categorical features, grouped validation, reusable preprocessing pipelines."
    },
    {
      "name": "XGBoost",
      "job": "Compare a nonlinear model with the balanced logistic baseline on the same patient-grouped holdout.",
      "artifact": "Saved classifier, evaluation metrics, calibration bins, and age/gender subgroup summaries."
    },
    {
      "name": "Flask + matplotlib / seaborn",
      "job": "Serve saved model artifacts, validated inference, historical exploration and analytical charts without fitting during requests.",
      "artifact": "Dataset-version guard, readiness response, schema endpoint, model comparison and validated prediction responses."
    },
    {
      "name": "JavaScript / CSS + Docker",
      "job": "Provide one responsive application with population, pattern, evaluation and example views; run training before Gunicorn in a clean setup.",
      "artifact": "Same-origin frontend, working example flow, container execution and optional repaired Express proxy."
    }
  ],
  "decisions": [
    {
      "title": "Separate people across the split",
      "alternative": "Randomly divide encounter rows, allowing the same patient on both sides.",
      "rationale": "GroupShuffleSplit uses patient_nbr so the held-out set does not contain another encounter from a training patient. This addresses a concrete leakage route before comparing algorithms.",
      "cost": "A single grouped holdout still leaves variability and time-shift questions open. Repeated grouped evaluation and a temporal check would strengthen the evidence."
    },
    {
      "title": "Keep a baseline beside the more complex model",
      "alternative": "Show only XGBoost and select the more sophisticated model by name.",
      "rationale": "Balanced logistic regression provides a comparison point. Both models use categorical encoding and numeric encounter attributes, and are evaluated on the same held-out patients.",
      "cost": "A small discrimination difference does not establish a better product. Calibration, subgroup behavior, and threshold utility need separate analysis."
    },
    {
      "title": "Separate fitting, serving and interpretation",
      "alternative": "Train at startup, average the outputs, and label that average as a clinical risk level.",
      "rationale": "An explicit training command writes versioned artifacts and a dataset/environment fingerprint. Serving loads those pipelines and rejects mismatched data or invalid inputs. The interface presents the two outputs separately without an invented intervention threshold.",
      "cost": "The outputs remain educational and uncalibrated for care decisions. Changing data or training configuration requires an explicit new artifact and evaluation."
    }
  ],
  "walkthrough": {
    "title": "What connects a displayed probability to an evaluated model?",
    "context": "Executed full-data training, clean-container startup and tested inference path.",
    "steps": [
      [
        "Fit",
        "Split by patient and fit preprocessing on training encounters only."
      ],
      [
        "Save",
        "Persist fitted pipelines, data/environment identity, split counts and evaluation details."
      ],
      [
        "Serve",
        "Load the saved bundle; no request refits a model. Missing artifacts or changed data fail visibly."
      ],
      [
        "Inspect",
        "Validate all example inputs and show separate model outputs with the recorded version and limits."
      ]
    ],
    "conclusion": "The interaction is backed by an inspectable artifact, not an implicit fit hidden behind an API request."
  },
  "interfaceTitle": "Make a comparison inspectable before making it persuasive.",
  "interfaceRationale": "The completed application has Population, Patterns, Evaluation, and Try an example views. It distinguishes 101,766 encounters from 71,518 patients, explains the discharge-time feature boundary, and makes the grouped evaluation visible before the example form. Unsupported medical filtering, averaged risk categories and stale results after input changes were removed.",
  "checks": [
    {
      "name": "Patient separation",
      "expected": "A patient cannot appear in both training and validation.",
      "observed": "57,214 training patients and 14,304 validation patients; zero overlap. The held-out set contains 20,153 encounters.",
      "kind": "Executed full-data grouped split"
    },
    {
      "name": "Score reproduction",
      "expected": "A second fit in the same environment reproduces the saved comparison.",
      "observed": "ROC-AUC, average precision and Brier score matched exactly in a second full-data container fit. Native macOS results are retained separately.",
      "kind": "Executed same-image reproduction"
    },
    {
      "name": "Service contract",
      "expected": "Requests load existing artifacts, use accurate labels and reject malformed or unsupported inputs.",
      "observed": "All 14 application tests pass in the container, including missing-artifact readiness and changed-dataset guards.",
      "kind": "Executed application tests"
    },
    {
      "name": "Product workflow",
      "expected": "A reviewer can inspect evaluation, load an example and compare validated outputs.",
      "observed": "Desktop and 390-pixel review verified the example flow and responsive layout. Separate outputs are shown without clinical risk categories.",
      "kind": "Browser verification"
    }
  ],
  "metrics": [
    {
      "value": "71,518",
      "label": "unique patients",
      "context": "101,766 historical encounters; unique people and rows are counted separately."
    },
    {
      "value": "0",
      "label": "patients shared across the split",
      "context": "Seed-42 grouped holdout; 14,304 validation patients and 20,153 encounters."
    },
    {
      "value": "0.2111",
      "label": "XGBoost average precision",
      "context": "Executed Linux holdout; prevalence 0.1067. One historical evaluation, not clinical validation."
    }
  ],
  "iterations": [
    {
      "status": "Implemented and tested",
      "title": "Correct the analytical unit and metric names",
      "finding": "The overview used encounter rows for both population labels, and average precision was labeled PR-AUC.",
      "response": "Unique patients now use distinct identifiers, metric names match their calculations, and tests verify both contracts."
    },
    {
      "status": "Implemented and reproduced",
      "title": "Make startup independent of model fitting",
      "finding": "Training during startup obscured readiness and versioning; the UI attached unvalidated medical interpretation.",
      "response": "Training writes explicit artifacts. Gunicorn loads them, validates requests and checks data identity. The interface removes invented medical filters and risk categories, and both models were refitted and evaluated for this update."
    }
  ],
  "lessons": [
    [
      "A baseline needs more than one score",
      "The balanced logistic model makes the distinction between discrimination and calibration concrete. Reading average precision and Brier alongside ROC-AUC changed the interpretation of the comparison."
    ],
    [
      "Reproducibility is a product requirement",
      "The displayed result should point to a saved model, a defined population and a recorded evaluation. Making those artifacts visible improved both the engineering boundary and the interface story."
    ]
  ],
  "evidence": [],
  "reviewed": "December 16, 2026",
  "execution": {
    "label": "Executed evaluation and reproduction record",
    "href": "/data-projects/evidence/diabetes-readmission-evaluation.json"
  },
  "analysis": {
    "question": "Does the more complex model justify a stronger claim?",
    "method": "Compare both fitted pipelines on 20,153 encounters from 14,304 held-out patients. The Linux reference uses the fixed seed-42 split and records calibration and subgroup summaries.",
    "finding": "Logistic regression: ROC-AUC 0.6626, average precision 0.2002, Brier 0.2251. XGBoost: 0.6703, 0.2111 and 0.0911 respectively. Validation prevalence is 0.1067; the constant-prevalence Brier baseline is 0.0953.",
    "interpretation": "XGBoost performs better on this holdout, but the discrimination difference is modest. The balanced logistic baseline has a substantially worse probability error. This supports careful model comparison, not a claim of clinical utility or readiness.",
    "source": {
      "label": "Recorded evaluation JSON",
      "href": "/data-projects/evidence/diabetes-readmission-evaluation.json"
    }
  }
},
}
