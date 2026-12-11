# King Studio Portfolio

Domain vocabulary for the King Studio Data Platform portfolio, interactive pipeline library, and evidence hub.

## Language

**Portfolio Section**:
One of the four top-level navigation tabs (`overview`, `dashboards`, `pipeline`, `evidence`) rendered one at a time without full-page vertical scrolling.
_Avoid_: Page route, scroll section

**Dashboard Surface**:
An external observability, orchestration, or BI destination in the `dashboards` tab (`Superset Marketing`, `Superset Behavior`, `Airflow 3`, `Grafana`, or `FastAPI Docs`).
_Avoid_: Iframe page, external tab, widget

**Embed Mode**:
The rendering state of a **Dashboard Surface**, switching between `Interactive Preview`, `Live Iframe` (including Superset Embedded SDK), and `Evidence Snapshot`.
_Avoid_: Fallback view, mock mode, demo toggle

**Code Library Module**:
One of the 13 Python modules documented in `dag_function_lib`, navigated via numbered pagination (`1..13`) or function search inside **Portfolio Section** `pipeline`.
_Avoid_: Doc card, code snippet, wiki page

**Evidence Slot**:
A tracked proof item in **Portfolio Section** `evidence`, classified by **Evidence Status** (`collected` or `missing`) against the Big Project 2 Super Hard checklist.
_Avoid_: Screenshot backup, archive image

**Evidence Status**:
Whether an **Evidence Slot** already has baseline proof captured (`collected`) or still needs additional artifacts per the Super Hard rubric (`missing`).
_Avoid_: Upload state, rubric flag

**Gold Mart**:
One of the five curated analytical tables in AWS Redshift (`ua_roas_daily`, `user_daily`, `cohort_roas_d7`, `game_revenue_reconciliation_daily`, `cost_monitoring`).
_Avoid_: Output table, report dataset, analytics table

**FinOps Window**:
The scheduled active hours for Azure VMs (`jde-project` 05:30 to 11:00 VN, `monitor-project` 07:00 to 23:00 VN).
_Avoid_: Server schedule, uptime window
