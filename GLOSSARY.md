# King Studio Portfolio

Domain vocabulary for the King Studio Data Platform portfolio and embedded BI hub.

## Language

**Dashboard Surface**:
An external observability or BI destination embedded in the portfolio (`Superset Marketing`, `Superset Behavior`, `Grafana`, `Apache Airflow`, or `FastAPI Docs`).
_Avoid_: Iframe page, external tab, widget

**Embed Mode**:
The rendering state of a **Dashboard Surface**, switching between `Live Iframe` (direct URL embed), `Interactive Preview` (local visualization built from **Gold Mart** schemas), and `Evidence Snapshot` (archived screenshot proof when VMs are off).
_Avoid_: Fallback view, mock mode, demo toggle

**Evidence Snapshot**:
A permanent screenshot or visual proof item stored in `public/evidence/` (or previewed in browser storage) documenting a **Dashboard Surface** or SLA run after Azure VMs are shut down.
_Avoid_: Screenshot backup, archive image

**Demo Credentials**:
Read-only display and copy-helper metadata (`admin`/`admin` for Superset, `airflow`/`airflow` for Airflow) shown on a **Dashboard Surface** so reviewers can sign in manually when opening the direct URL.
_Avoid_: Hardcoded login, auto-auth script

**Gold Mart**:
One of the five curated analytical tables in AWS Redshift (`ua_roas_daily`, `user_daily`, `cohort_roas_d7`, `game_revenue_reconciliation_daily`, `cost_monitoring`) served by **FastAPI** and visualized in **Dashboard Surface** tabs.
_Avoid_: Output table, report dataset, analytics table

**Medallion Stage**:
A data transformation tier in the King Studio pipeline (`Bronze` raw Parquet on S3, `Silver` flattened GA4 and unified Ads on Redshift, `Gold` asset-triggered data marts).
_Avoid_: ETL step, pipeline phase, layer

**FinOps Window**:
The scheduled active hours for the Azure VMs (`jde-project` 05:30 to 11:00 VN, `monitor-project` 07:00 to 23:00 VN) that determine whether a **Live Endpoint** responds immediately.
_Avoid_: Server schedule, uptime window

**Live Endpoint**:
A REST route on the King Studio **FastAPI** service (`/health`, `/api/v1/ua-roas`, `/api/v1/user-daily`, `/api/v1/cohort-roas`, `/api/v1/revenue`, `/api/v1/cost-monitoring`).
_Avoid_: API route, backend URL

**Author Profile**:
The portfolio owner section showcasing Nguyen Doan Hai Duong (`Danny-AI28`), including CV experience, education, skills, achievements, and contact links.
_Avoid_: About section, bio card
