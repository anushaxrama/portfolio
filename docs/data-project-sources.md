# Data projects in All work

Added November 18, 2026. The homepage keeps the selected projects above a scrollable collection of every case study.

## Source material

- MarketPulse: `anusharama100/marketpulse`, `README.md`, `portfolio/case-study.md`, and `docs/screenshots/overview.png`.
- AtlasIQ: `anusharama100/atlasiq`, `README.md`, `portfolio/case-study.md`, and `portfolio/screenshots/overview.png`.
- SignalFlow: `anusharama100/signalflow`, `README.md`, `docs/case-study.md`, and `docs/screenshots/dashboard.png`.
- Patient Journey Insights: project README in the user's private repository. Public text summarizes synthetic-data scope and implementation limits; no source code or records are copied.
- Diabetes Readmission Explorer: project README in the user's private repository. Public text summarizes the exploratory methodology; previously reported model scores are omitted rather than presented as freshly verified results.

The three dashboard captures are original project screenshots, saved with `.jpg` extensions to match their actual JPEG encoding. The two healthcare previews are newly authored SVG pipeline schematics, labeled as schematics rather than application captures.

Metrics describe checked-in local run evidence. None are presented as production-service performance or measured user/business improvements. The data applications do not currently have verified public hosted demos, so their pages link public source and verification where available, without localhost demo links. Private repository visibility is unchanged.

Underlying data attribution remains with Binance Vision (historical bars; source data terms apply), NYC TLC and NOAA (AtlasIQ), and NESO Carbon Intensity API under CC BY 4.0 (SignalFlow). Review each project's source and license notes before redistributing data.


## December 14, 2026 refinement and source audit

All five data studies were checked through the connected `anusharama100` GitHub account, including the two private healthcare repositories. The portfolio now explains each problem, data grain, tool responsibilities, alternatives/tradeoffs, implementation walkthrough, interface reading path, acceptance evidence, iteration, and lessons. The walkthroughs explain documented behavior; they do not simulate fresh execution or research participants.

### Reviewed snapshots

| Project | Reviewed head | Repository update | Key files inspected |
| --- | --- | --- | --- |
| MarketPulse | `e6b4e8c9806938e9593c691d128dc0c9257d7057` | November 8 | README, portfolio/case-study.md, docs/verification.md, services/warehouse_loader/postgres.py, services/stream_processor/processor.py, tests/test_loaders_api.py |
| AtlasIQ | `b3dc75a09acf8a36475042dfe30bc4ae1632d359` | November 8 | README, portfolio/case-study.md, docs/VERIFICATION.md, docs/ADRS.md, analyses/README.md, docs/INSIGHTS.md |
| SignalFlow | `b034a261cfaf175a89c7fdd14fc993008a239368` | December 14 | README, docs/case-study.md, docs/architecture.md, docs/verification.md, signalflow/pipeline.py, signalflow/analytics.py, tests/test_stream.py |
| Patient Journey Insights (private) | `03f1a64573e9a688bdb12aac1b3523c3d09db170` | November 3, Pacific | README, src/transform.py, src/load.py, streamlit_app/dashboard.py |
| Diabetes Readmission Explorer (private) | `dd7289e1a1274aabb6587ae24d8a50b3f2b70aaa` | November 3, Pacific | README, backend/app.py |

Public evidence links are pinned to these reviewed heads, so later edits cannot silently change the support for a portfolio claim. Private implementation details are summarized as methodology and findings; source code, data records, and repository links are not published. Repository visibility and project code were not changed as part of this portfolio refinement.

### Material changes to the narrative

- MarketPulse: distinguish deliveries, accepted bars, and event-time windows; explain the real post-commit retry boundary, outbox semantics, offset-parser fix, chart-index fix, and recorded duplicate/late/reference checks. Retain the 4,320/44/zero-mismatch evidence with its local-run conditions; omit throughput as a headline.
- AtlasIQ: explain why monthly batch fits TLC, deterministic sampling limits, missing stable trip IDs, atomic partition replacement, the publication gate, weather grain, and the middle-partition replay. Show the selected/accepted/rejected reconciliation visually. Avoid presenting fixed sample caps as city-wide demand or profit.
- SignalFlow: include today's ingestion trade study and requirement-to-acceptance checks. The existing container path is locally verified; it is no longer described as wholly optional/unverified. Keep the 672-event direct capture separate from the 674-payload broker snapshot. The documentation reports 37 tests and 12 tagged acceptance cases for December 14; this portfolio review did not rerun that project suite.
- Patient Journey: explain entity grain, intermediate artifacts, transformation rules, file/SQL parity, and the loader schema mismatch. Proposed integration work remains labeled pending. No clinical or financial outcome metric is asserted.
- Diabetes: explain the patient-grouped holdout, feature availability at prediction time, baseline comparison, average-precision terminology, unique-patient label bug, and startup-fitting boundary. Prior scores remain omitted pending reproduction. Review findings are explicitly not completed fixes in the private project.

The refreshed portfolio tests verify rendering, interaction, evidence separation, snapshot-pinned links, and original preview destinations. They do not substitute for executing the five underlying project stacks.

Public analytical examples now follow a question through calculation and interpretation: gap-safe returns in MarketPulse, the recorded 13,260-trip Midtown Center ranking in AtlasIQ, and SignalFlow’s 240 kWh historical workload comparison. These remain conditional findings, not new field outcomes.


## December 16, 2026 — completed healthcare implementations

The two previously open project boundaries were repaired and executed, then published to the existing private `anusharama100` repositories without changing visibility:

- Patient Journey Insights: `f0bf1bab9a7ed0758df9eeb34b6b544c8e85da51`. Explicit-schema constrained transactional publication; shared file/database cohort definitions; real controls; clean Docker path; isolated Airflow runtime. Native and container execution processed 30,100 synthetic records. Nine PostgreSQL integration tests passed, analytical SQL ran, and all three DAG tasks succeeded.
- Diabetes Readmission Explorer: `d7771ae2dec263a5e526aa1b4c5b7feb1fcc688f`. Explicit training, saved data/environment-versioned artifacts, validated serving, corrected counts/metric labels, and a rebuilt example interface without invented clinical filtering or risk categories. The canonical Linux evaluation uses 101,766 encounters from 71,518 patients, with zero patient overlap and 20,153 held-out encounters. Fourteen application tests passed. A second fit in the same image matched ROC-AUC, average precision and Brier exactly.

The public pages replace their earlier schematics with actual app captures. Downloadable JSON contains aggregate execution evidence and calibration/subgroup summaries, not individual records or private code. Docker-reference XGBoost ROC-AUC is 0.670285 and average precision 0.211066; the native macOS report is retained separately rather than silently mixing platform results. Clinical readiness, external validity, hosted deployment and measured patient/business improvements are not claimed.

Old pending findings in the December 14 notes above are historical. The current case-study narrative identifies their implemented fixes, executed checks and the next research/operational steps.
