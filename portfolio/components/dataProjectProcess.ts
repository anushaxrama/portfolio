import type { DataProjectSlug } from './dataProjects'

type Process = {
  audience: string; success: string;
  inspection: [string, string][];
  workflow: [string, string][];
  verification: [string, string, string][];
  reflection: string;
}

// Summaries of the implementation and existing verification records, not new runs.
export const dataProjectProcess: Record<DataProjectSlug, Process> = {
  marketpulse: {
    audience: 'A reviewer investigating whether a streaming dashboard still represents the source after delivery problems.',
    success: 'Trace a source bar through ingestion, the delivery audit, accepted facts, and time-window output. A repeated delivery must not silently become additional market activity.',
    inspection: [
      ['Identify the unit', 'The source is a one-minute price and volume bar for a symbol. A delivery attempt is a different unit; counting deliveries as trades or bars would overstate activity.'],
      ['Separate event time from arrival', 'A valid observation can arrive too late for a closed streaming window. The fact store and window output need separate explanations rather than an unexplained mismatch.'],
      ['Make the experiment reproducible', 'Verified historical archives and fixed source dates make normal, duplicate, and restart behavior comparable. This is replay, not a live trading feed.'],
    ],
    workflow: [
      ['Orient to the source', 'Read the symbol, source date, interval, and units before interpreting a chart. The historical date should not look like current market activity.'],
      ['Follow a delivery decision', 'Inspect whether an event was accepted, repeated, or outside a window. Audit counts explain pipeline behavior; accepted facts explain market observations.'],
      ['Reconcile the outputs', 'Compare retained facts and window aggregates when a late event appears. Different counts can be expected, but their reason needs to remain inspectable.'],
    ],
    verification: [
      ['Normal replay', 'The existing verification record covers 4,320 accepted bars and the corresponding window outputs.', 'Recorded local run'],
      ['Duplicate and late delivery', 'The checked-in experiments distinguish duplicate decisions and watermark exclusions from accepted facts.', 'Recorded experiments'],
      ['Recovery boundary', 'The recorded post-commit retry checks the batch ledger. Checkpoint loss and multi-broker recovery remain separate open scenarios.', 'Bounded recovery evidence'],
    ],
    reflection: 'The design and engineering meet at the same boundary: a number is only useful when its identity is clear. Making audit decisions visible is part of the product, not just an internal logging convenience.',
  },
  atlasiq: {
    audience: 'An analyst or reviewer tracing a demand or zone comparison back to the records that were selected and published.',
    success: 'Reproduce the same bounded sample, explain its rejected records, and avoid publishing a partial or unchecked analytical month.',
    inspection: [
      ['Define the sample', 'The recorded backfill uses bounded monthly samples. The selection must be deterministic, and its charts must not be labeled as all NYC taxi activity.'],
      ['Preserve rejection reasons', 'Malformed or invalid records need a quarantine path with reasons. Discarding them silently would make the analytical population difficult to explain.'],
      ['Distinguish loaded from ready', 'Raw partitions can exist before warehouse transformations and tests succeed. Publication is a separate readiness boundary.'],
    ],
    workflow: [
      ['Establish coverage', 'Read which months and samples the dashboard includes before comparing demand or weather context.'],
      ['Inspect data quality', 'Use accepted and rejected counts, rejection reasons, and load history to understand the population behind the analysis.'],
      ['Trace publication', 'Follow a chart back through the analytical model and its checked source partition. A replay should not create a second copy of the same month.'],
    ],
    verification: [
      ['Three-month backfill', 'The recorded sample selected 300,000 rows, with 284,899 accepted trips and 15,101 rejections.', 'Recorded local run'],
      ['Repeat a month', 'The February replay preserved record counts and trip fingerprints rather than appending another copy.', 'Recorded replay'],
      ['Interrupted publication', 'A fresh failure exercise should verify that the last checked analytical snapshot remains available.', 'Next integration check'],
    ],
    reflection: 'An analytical dashboard is a publication system. Its quality boundary includes what gets excluded, which version gets shown, and whether a failed refresh can change a previously trustworthy view.',
  },
  signalflow: {
    audience: 'A reviewer comparing historical grid-carbon observations, forecasts, and the timing of a hypothetical workload.',
    success: 'Retain source revisions and distinguish missing actuals from low intensity. Only compare windows with the coverage required for the calculation.',
    inspection: [
      ['Keep forecast and actual distinct', 'A forecast is information about an interval, not an observed measurement. A missing actual remains unknown rather than becoming zero or inheriting the forecast value.'],
      ['Expect revisions', 'Exact source repeats should be idempotent. Changed payloads need an audit trail, while a delayed forecast must not overwrite an actual already known.'],
      ['Check comparison coverage', 'A workload comparison needs complete intervals and explicit duration assumptions. Incomplete windows cannot silently produce a plausible estimate.'],
    ],
    workflow: [
      ['Read the interval context', 'Establish the source period and whether the figure is forecast, observed, or unavailable before comparing values.'],
      ['Inspect the discrepancy', 'Compare forecast error only where actuals exist. Revision-aware records explain why a previously shown number may change.'],
      ['Explore a bounded scenario', 'Use historical workload timing to inspect sensitivity. Label the result as a hypothetical comparison rather than measured operational savings.'],
    ],
    verification: [
      ['Seven-day backfill', 'The recorded run contains 672 source events and 336 intensity intervals.', 'Recorded local run'],
      ['Exact replay and domain rules', 'Exact replay added no events. Existing domain checks cover missing actuals, source revisions, and comparison eligibility.', 'Recorded replay and checks'],
      ['Container integration', 'A separate PostgreSQL/Kafka replay reached zero lag without changing counts. Two dbt models and 12 checks passed; outage recovery under load remains separate follow-up work.', 'Recorded local integration'],
    ],
    reflection: 'The most important interface state can be the absence of a number. Preserving missingness and source revisions made both the calculation and its explanation more honest.',
  },
  'patient-journey': {
    audience: 'A reviewer examining how synthetic records become cost and readmission views across a file-based analysis and warehouse design.',
    success: 'Explain a derived field from extraction through cleaning to the dashboard, while keeping the demonstrated file path separate from the unfinished warehouse integration.',
    inspection: [
      ['Name the data correctly', 'The default extraction generates synthetic demonstration records. The project does not demonstrate a hospital EHR integration or real patient outcomes.'],
      ['Keep layers reviewable', 'Raw bronze and cleaned silver Parquet layers expose what transformations do before warehouse loading. Derived fields should be traceable across both.'],
      ['Check readiness by path', 'The dashboard can read silver files independently. That does not establish that the PostgreSQL loader and analytical schema run together from a clean environment.'],
    ],
    workflow: [
      ['Inspect a source record', 'Begin with the synthetic record and the fields available for analysis. Avoid treating a generated example as evidence about a real clinical population.'],
      ['Follow cleaning and derivation', 'Compare the bronze and silver representations before interpreting the cost and readmission views.'],
      ['Choose the demonstrated path', 'Use the file-backed dashboard to review the analysis. Treat a complete warehouse execution as pending until the schema mismatch is resolved and outputs are reconciled.'],
    ],
    verification: [
      ['Available implementation', 'Extraction, transformation, analytical SQL, a Streamlit interface, and an Airflow definition are present.', 'Implementation evidence'],
      ['File-backed analysis', 'The dashboard has a silver-file path that is independent of PostgreSQL.', 'Bounded interface path'],
      ['Fresh warehouse execution', 'Schema selection and end-to-end row reconciliation still need integration work.', 'Not established'],
    ],
    reflection: 'Being explicit about an incomplete boundary makes the project easier to assess. A working interface and a complete data platform are different deliverables and should have separate evidence.',
  },
  'diabetes-readmission': {
    audience: 'A reviewer comparing historical encounter patterns and two predictive-model approaches in an educational application.',
    success: 'Make the evaluation population, patient-level split, and comparison metrics visible without presenting exploratory model output as a clinical decision tool.',
    inspection: [
      ['Separate encounters from people', 'One patient can have multiple hospital encounters. Counts and evaluation splits need to identify which unit they represent.'],
      ['Prevent patient overlap', 'Grouping the split by patient identifier avoids placing one person’s encounters in both training and validation sets.'],
      ['Define the evaluation question', 'Readmission within 30 days is the target. Descriptive subgroup patterns, predictive discrimination, probability calibration, and threshold decisions answer different questions.'],
    ],
    workflow: [
      ['Explore the historical population', 'Use subgroup charts to inspect the available encounter data. The charts describe patterns; they do not identify the cause of readmission.'],
      ['Compare models on the same split', 'Examine logistic regression and XGBoost using ROC-AUC and average precision. Keep the split and target definition consistent across the comparison.'],
      ['Interpret predictions cautiously', 'A form can demonstrate model interaction, but it does not establish useful thresholds, calibration, or clinical readiness. Those require separate evaluation.'],
    ],
    verification: [
      ['Leakage boundary', 'The implementation uses GroupShuffleSplit with patient identifiers.', 'Code-level evidence'],
      ['Score reproduction', 'Earlier scores have not been reproduced for the current portfolio review, so no performance score is used as a headline result.', 'Reproduction pending'],
      ['Generalization and thresholds', 'Calibration, subgroup performance, external validation, and threshold selection remain open.', 'Not established'],
    ],
    reflection: 'The model comparison only becomes meaningful when its unit of evaluation is clear. The interface should make methodological choices inspectable instead of giving a small score difference more authority than it deserves.',
  },
}
