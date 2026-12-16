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
  "audience": "A reviewer examining how synthetic records become cost and readmission views across a file-based analysis and warehouse design.",
  "success": "Reconcile the same synthetic population through files and SQL, keep filter definitions consistent, and preserve a valid publication after an interrupted replacement.",
  "inspection": [
    [
      "Name the data correctly",
      "The default extraction generates synthetic demonstration records. The project does not demonstrate a hospital EHR integration or real patient outcomes."
    ],
    [
      "Keep layers reviewable",
      "Raw bronze and cleaned silver Parquet layers expose what transformations do before warehouse loading. Derived fields should be traceable across both."
    ],
    [
      "Check readiness by path",
      "The dashboard can read silver files independently. The completed native and container runs also exercise the PostgreSQL path and reconcile its output."
    ]
  ],
  "workflow": [
    [
      "Inspect a source record",
      "Begin with the synthetic record and the fields available for analysis. Avoid treating a generated example as evidence about a real clinical population."
    ],
    [
      "Follow cleaning and derivation",
      "Compare the bronze and silver representations before interpreting the cost and readmission views."
    ],
    [
      "Compare the two input paths",
      "Choose Parquet or PostgreSQL explicitly and inspect the same date/state cohort. The interface, analytical totals and exported claim rows follow the shared selection."
    ]
  ],
  "verification": [
    [
      "Full pipeline",
      "30,100 synthetic records across four entities reconcile between files and the warehouse.",
      "Executed"
    ],
    [
      "Recovery",
      "Repeat load, constraints and rollback pass in the isolated test database.",
      "Nine integration tests"
    ],
    [
      "Orchestration",
      "All three Airflow stages completed in the isolated DAG test.",
      "Executed"
    ]
  ],
  "reflection": "Completing the publication boundary required shared definitions, constraints and actual failure checks. The interface and warehouse now have separate, executed verification."
},
  'diabetes-readmission': {
  "audience": "A reviewer comparing historical encounter patterns and two predictive-model approaches in an educational application.",
  "success": "Make the evaluation population, patient-level split, and comparison metrics visible without presenting exploratory model output as a clinical decision tool.",
  "inspection": [
    [
      "Separate encounters from people",
      "One patient can have multiple hospital encounters. Counts and evaluation splits need to identify which unit they represent."
    ],
    [
      "Prevent patient overlap",
      "Grouping the split by patient identifier avoids placing one person’s encounters in both training and validation sets."
    ],
    [
      "Define the evaluation question",
      "Readmission within 30 days is the target. Descriptive subgroup patterns, predictive discrimination, probability calibration, and threshold decisions answer different questions."
    ]
  ],
  "workflow": [
    [
      "Explore the historical population",
      "Use subgroup charts to inspect the available encounter data. The charts describe patterns; they do not identify the cause of readmission."
    ],
    [
      "Compare models on the same split",
      "Examine logistic regression and XGBoost using ROC-AUC and average precision. Keep the split and target definition consistent across the comparison."
    ],
    [
      "Inspect a saved model output",
      "Load the documented example and compare the two validated outputs. The app displays the model version and assigns no unvalidated clinical risk category."
    ]
  ],
  "verification": [
    [
      "Grouped evaluation",
      "The full-data split has zero patient overlap.",
      "Executed"
    ],
    [
      "Reproduction",
      "A second same-image fit matched ROC-AUC, average precision and Brier score exactly.",
      "Executed"
    ],
    [
      "Application",
      "Saved-model serving, labels, validation and readiness pass the application suite.",
      "14 tests"
    ]
  ],
  "reflection": "The model comparison only becomes meaningful when its unit of evaluation is clear. The interface should make methodological choices inspectable instead of giving a small score difference more authority than it deserves."
},
}
