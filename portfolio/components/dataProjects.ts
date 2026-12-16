export const dataProjects = {
  marketpulse: {
    name: 'MarketPulse', category: 'Data engineering · Historical market replay',
    headline: 'Make a price chart explain the pipeline behind it.',
    description: 'A replay lab for historical market data: recorded price and volume observations are sent through a streaming pipeline again. I built the pipeline and dashboard to inspect what happens when messages repeat, arrive late, or fail during processing.',
    image: '/data-projects/marketpulse.jpg', imageAlt: 'MarketPulse historical market dashboard', tone: 'blue',
    meta: [['Role', 'Independent designer & engineer'], ['Stack', 'Python, Kafka, Spark, PostgreSQL'], ['Interface', 'Next.js, TypeScript, FastAPI'], ['Status', 'Recorded local execution']],
    summary: [['Problem', 'A convincing chart can conceal duplicate delivery, late events, or a failed retry.'], ['Built', 'Separated delivery audit records from accepted market facts, then exposed replay behavior through the dashboard.'], ['Evidence', 'Source code and recorded streaming experiments; no hosted application is claimed.']],
  },
  atlasiq: {
    name: 'AtlasIQ', category: 'Analytics engineering · Urban mobility',
    headline: 'Trace an analytical chart back to its source.',
    description: 'A batch pipeline and dashboard for NYC Yellow taxi records. I connected ingestion, data quality, warehouse transformations, and interface design so a reviewer can inspect both the analysis and the records behind it.',
    image: '/data-projects/atlasiq.jpg', imageAlt: 'AtlasIQ NYC taxi analytics dashboard', tone: 'purple',
    meta: [['Role', 'Independent designer & engineer'], ['Stack', 'Python, PostgreSQL, dbt, Airflow'], ['Interface', 'FastAPI, TypeScript'], ['Status', 'Recorded local execution']],
    summary: [['Problem', 'Large, imperfect source files need reproducible sampling and trustworthy publication.'], ['Built', 'Made rejected rows inspectable and gated analytical publication on checked warehouse transformations.'], ['Evidence', 'Recorded multi-month backfill, replay checks, and public source code.']],
  },
  signalflow: {
    name: 'SignalFlow', category: 'Data engineering · Grid carbon intelligence',
    headline: 'Keep forecasts, observations, and estimates distinct.',
    description: 'A pipeline and dashboard for the carbon associated with each unit of electricity on Great Britain’s grid. I built ingestion, revision handling, analytical queries, and an interface that distinguishes recorded observations from forecasts and missing data.',
    image: '/data-projects/signalflow.jpg', imageAlt: 'SignalFlow grid carbon intensity dashboard', tone: 'green',
    meta: [['Role', 'Independent designer & engineer'], ['Stack', 'Python, SQL, FastAPI, Kafka, dbt'], ['Source', 'NESO Carbon Intensity API'], ['Status', 'Local direct + container paths verified']],
    summary: [['Problem', 'Delayed actuals and revised forecasts can produce misleading comparisons.'], ['Built', 'Preserved revisions and missing actuals so the interface does not compare a forecast as if it were an observation.'], ['Evidence', 'Source code, recorded ingestion, exact replay, and quality checks.']],
  },
  'patient-journey': {
  "name": "Patient Journey Insights",
  "category": "Data engineering · Synthetic healthcare analytics",
  "headline": "Connect the pipeline to the questions a dashboard answers.",
  "description": "A complete synthetic-data pipeline and analytics application. I connected seeded extraction, cleaned Parquet layers, transactional PostgreSQL publication, and a working Streamlit interface, then verified the same measures through both data paths.",
  "image": "/data-projects/patient-journey-dashboard.jpg",
  "imageAlt": "Working Patient Journey dashboard with synthetic claim metrics, data-source selection, date/state controls and analytical charts",
  "tone": "blue",
  "meta": [
    [
      "Role",
      "Data analysis & engineering"
    ],
    [
      "Stack",
      "Python, Parquet, PostgreSQL, SQL"
    ],
    [
      "Interface",
      "Streamlit + Plotly"
    ],
    [
      "Status",
      "Native, Docker and Airflow execution verified"
    ]
  ],
  "summary": [
    [
      "Problem",
      "A rendered dashboard concealed an incomplete warehouse path, inconsistent units and inactive filters."
    ],
    [
      "Built",
      "Completed a constrained transaction-based publication and shared cohort logic across the file and SQL paths."
    ],
    [
      "Evidence",
      "30,100 synthetic records processed; nine integration tests and all three Airflow tasks passed."
    ]
  ]
},
  'diabetes-readmission': {
  "name": "Diabetes Readmission Explorer",
  "category": "Data analysis · Applied machine learning",
  "headline": "Make model comparison easier to inspect.",
  "description": "A working historical encounter explorer with explicit training, saved model artifacts, patient-grouped evaluation, and a validated example workflow. I corrected the population and metric labels, reproduced the full-data comparison, and made the model version and interpretation visible.",
  "image": "/data-projects/diabetes-readmission-evaluation.jpg",
  "imageAlt": "Working Diabetes Readmission Explorer showing the patient-grouped evaluation and reproduced logistic regression and XGBoost metrics",
  "tone": "rose",
  "meta": [
    [
      "Role",
      "Data analyst & application developer"
    ],
    [
      "Stack",
      "Python, pandas, scikit-learn, XGBoost"
    ],
    [
      "Interface",
      "Flask, JavaScript, optional Express"
    ],
    [
      "Status",
      "Full-data fit and clean-container application verified"
    ]
  ],
  "summary": [
    [
      "Problem",
      "Implicit training, inaccurate population labels and unvalidated risk categories obscured what the model comparison meant."
    ],
    [
      "Built",
      "Separated fitting from serving, saved versioned artifacts, and exposed accurate evaluation with validated inputs."
    ],
    [
      "Evidence",
      "101,766 encounters, 71,518 patients, zero split overlap; 14 application tests and exact same-image score reproduction."
    ]
  ]
},
} as const

export type DataProjectSlug = keyof typeof dataProjects
export const dataProjectSlugs = Object.keys(dataProjects) as DataProjectSlug[]

export const dataProjectStories: Record<DataProjectSlug, {
  question: string; source: string; pipeline: string[];
  decisions: { title: string; body: string }[];
  result: string; next: string; evidence?: { label: string; href: string }[];
}> = {
  marketpulse: {
    question: 'Can a reviewer follow the same market event through a normal replay, a duplicate, and a recovery?',
    source: 'Official Binance Vision one-minute spot bars for BTCUSDT, ETHUSDT, and SOLUSDT on January 6, 2025. This is historical replay, with source dates and units visible in the interface.',
    pipeline: ['Verified source archives', 'Versioned Python events', 'Kafka + Spark', 'PostgreSQL facts + audit', 'FastAPI + Next.js'],
    decisions: [
      { title: 'Separate delivery from market identity.', body: 'Every Kafka delivery receives an audit decision. Accepted market facts use a separate identity, so repeated messages can increase delivery counts without inflating market volume.' },
      { title: 'Keep late facts visible.', body: 'A valid late bar can remain in the fact table even when the watermark excludes it from a closed window. Separate audit and window views make that difference inspectable.' },
      { title: 'Name the recovery boundary.', body: 'A transactional batch ledger suppresses repeated warehouse writes after a callback retry. The outbox can still publish again; the system is described as at-least-once rather than end-to-end exactly-once.' },
    ],
    result: 'The checked-in verification record covers a 4,320-bar replay and recorded duplicate, late, and restart experiments. Those runs support the local delivery behavior; they do not establish production capacity or trading performance.',
    next: 'Exercise checkpoint loss and multi-broker recovery, then reconcile retained facts and window outputs. Document safe replay and operator-recovery boundaries before claiming availability or sustained throughput.',
    evidence: [{ label: 'Streaming verification', href: 'https://github.com/anusharama100/marketpulse/blob/main/docs/verification.md' }, { label: 'Architecture', href: 'https://github.com/anusharama100/marketpulse/blob/main/docs/architecture.md' }],
  },
  atlasiq: {
    question: 'Can someone inspect a demand chart and determine which source records were accepted, rejected, and published?',
    source: 'Official NYC TLC Yellow taxi records, a zone lookup, and NOAA daily weather. The recorded runs use deterministic, bounded monthly samples; their counts are not expanded to city-wide totals.',
    pipeline: ['TLC + NOAA sources', 'Checksums + validation', 'PostgreSQL partitions', 'dbt quality gate', 'Typed API + dashboard'],
    decisions: [
      { title: 'Make rejection part of the product.', body: 'Invalid rows are quarantined with reasons instead of silently disappearing. Data quality and load history are available alongside demand and zone comparisons.' },
      { title: 'Replace revised partitions atomically.', body: 'Monthly partition replacement and payload fingerprints avoid accumulating duplicate records on replay. A failed replacement rolls back rather than leaving a partial month.' },
      { title: 'Publish only checked transformations.', body: 'The analytical API waits for warehouse transformations and quality checks. This keeps newly loaded raw data from appearing as if it were ready for analysis.' },
    ],
    result: 'The recorded three-month backfill selected 300,000 records: 284,899 accepted trips and 15,101 rejections. Replaying February preserved the counts and trip fingerprints. This demonstrates bounded local replay, not full-month production throughput.',
    next: 'Fail a publication midway and verify that the last checked analytical snapshot remains usable. Test restoration and replay fingerprints before increasing the recorded sample size.',
    evidence: [{ label: 'Backfill evidence', href: 'https://github.com/anusharama100/atlasiq/blob/main/docs/evidence/multi-month-backfill.json' }, { label: 'Verification notes', href: 'https://github.com/anusharama100/atlasiq/blob/main/docs/VERIFICATION.md' }],
  },
  signalflow: {
    question: 'How can a dashboard compare historical carbon intensity without hiding missing actuals or source revisions?',
    source: 'Great Britain’s NESO Carbon Intensity API, covering half-hour intensity and generation intervals. Source data is attributed under CC BY 4.0.',
    pipeline: ['NESO source intervals', 'Validation + raw events', 'Revision-aware SQL', 'Analytical queries', 'FastAPI dashboard'],
    decisions: [
      { title: 'Preserve what the source changed.', body: 'Exact repeats add no new event, while changed payloads remain auditable. A delayed forecast cannot overwrite a known actual, and generation revisions replace fuel records together.' },
      { title: 'Keep missing values meaningful.', body: 'Unknown actuals stay null and are excluded from forecast-error calculations. The workload comparison rejects incomplete windows rather than quietly filling gaps.' },
      { title: 'Start with a complete, small data path.', body: 'SQLite and FastAPI provide a working vertical slice before optional PostgreSQL, Kafka, dbt, and Airflow services. Both ingestion paths share validation and materialization logic.' },
    ],
    result: 'The recorded direct-path backfill contains 672 source events and 336 intensity intervals; exact replay added no events. A separate PostgreSQL/Kafka snapshot replayed 674 payloads without changing counts and reached zero lag. The December 14 update connects requirements to acceptance checks and explains the ingestion trade study. Historical workload comparisons demonstrate timing sensitivity, not measured operational savings.',
    next: 'Extend the documented commit-order and replay checks into controlled broker/database outage recovery. Compare throughput and recovery time on the same snapshot and hardware, then verify freshness and alert delivery before making operating claims.',
    evidence: [{ label: 'Verification record', href: 'https://github.com/anusharama100/signalflow/blob/main/docs/verification.md' }, { label: 'Architecture', href: 'https://github.com/anusharama100/signalflow/blob/main/docs/architecture.md' }],
  },
  'patient-journey': {
  "question": "What needs to happen between raw synthetic records and a dashboard that can explain costs and readmissions?",
  "source": "The default extraction path generates demonstration records. These are synthetic examples, not a hospital EHR connection or evidence of clinical outcomes.",
  "pipeline": [
    "Synthetic records",
    "Bronze Parquet",
    "Cleaned silver layer",
    "PostgreSQL + SQL",
    "Streamlit analysis"
  ],
  "decisions": [
    {
      "title": "Keep intermediate layers inspectable.",
      "body": "Bronze and silver Parquet outputs separate extraction from cleaning, making it easier to inspect derived fields before warehouse loading."
    },
    {
      "title": "Give the dashboard a file-based path.",
      "body": "The Streamlit interface can read checked-in silver-layer files when PostgreSQL is unavailable. That makes the visual analysis reviewable independently of the full stack."
    },
    {
      "title": "Publish a verified snapshot.",
      "body": "An explicit-schema transaction preserves constraints and views. Repeat-load and injected-failure checks verify the replacement boundary."
    }
  ],
  "result": "The completed native and Docker runs processed 5,000 patients, 100 providers, 10,000 claims and 15,000 prescriptions. File and warehouse measures reconciled. Nine integration tests passed, the analytical SQL executed, and all three Airflow tasks succeeded. These are synthetic execution results, not patient or financial improvements.",
  "next": "Extend the bounded snapshot loader with explicit schema migrations, versioned serving snapshots and larger-volume measurements. Keep future operational and data-governance requirements separate from the completed synthetic demonstration."
},
  'diabetes-readmission': {
  "question": "How can a model comparison show what was evaluated without presenting exploratory scores as clinical readiness?",
  "source": "Historical hospital encounters involving diabetes, with readmission within 30 days as the target. Encounters and unique patients are different units and should not share one count label.",
  "pipeline": [
    "Encounter exploration",
    "Feature preparation",
    "Patient-grouped split",
    "Logistic regression + XGBoost",
    "Validation + charts"
  ],
  "decisions": [
    {
      "title": "Split by patient, not by encounter.",
      "body": "GroupShuffleSplit separates training and validation by patient identifier. This reduces leakage from encounters belonging to the same person appearing on both sides of the split."
    },
    {
      "title": "Compare discrimination and precision.",
      "body": "The application exposes ROC-AUC and average precision for logistic regression and XGBoost. A modest difference between models should not be presented as a large product outcome."
    },
    {
      "title": "Separate description from causation.",
      "body": "Age, medication, admission, and length-of-stay charts describe the dataset. They do not establish why a patient returns or establish useful clinical decision thresholds."
    }
  ],
  "result": "The full-data evaluation uses 101,766 encounters from 71,518 patients. A seed-42 grouped holdout has zero patient overlap and 20,153 validation encounters. In the recorded Linux run, XGBoost achieved ROC-AUC 0.6703 and average precision 0.2111. Fourteen application tests passed; a second fit in the same image reproduced all three comparison metrics exactly.",
  "next": "Add repeated grouped and temporal evaluations, investigate calibration, and assess external validity before considering decision thresholds. The current application is a complete educational workflow, with its private source and execution limits kept explicit."
},
}
