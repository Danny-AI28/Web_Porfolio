# Spec: King Studio Data Platform Portfolio v2 (Tabbed & Streamlined)

## Problem Statement

The v1 portfolio suffered from three UX issues highlighted in user feedback:
1. All sections were stacked vertically on a single scrolling page, forcing visitors to scroll past unrelated personal CV content before inspecting architecture, dashboards, pipeline code, or evidence.
2. The color palette used too many competing saturated hues (`#fa4092`, `#6d1233`, `#f5d346`, `#4bc1ef`, `#ff6a00`, `#00b67d`) with heavy 3D shadows.
3. The Engineering Code Library (`dag_function_lib` covering 13 Python modules in `dags/`) and the Big Project 2 Super Hard evidence checklist (separating already-collected proofs from missing proofs) were not structured into paginated in-frame views.

## Solution

Rebuild the portfolio around **4 switchable top-level Portfolio Sections** (no vertical page sprawl, no personal CV section) with a streamlined **Warm King Cream** palette (`#f7f4ef` canvas, `#fffcf9` cards, `#ff6a00` primary accent, `#00b67d` success/live accent, `#d97706` missing-evidence indicator, subtle `1.5px` espresso borders):

1. **Tổng thể & Kiến trúc (`overview`, default)**: Project context (10 King mobile games), two core business goals (data ready before 08:00/08:30 SLA via FastAPI + direct Manager dashboards), three real engineering challenges, and the Multi-Cloud architecture blueprint (`king-studio-architecture.png`).
2. **Dashboard + Airflow + API + Grafana (`dashboards`)**: Preserves all 5 **Dashboard Surface** sub-tabs (`Superset Marketing`, `Superset Behavior`, `Airflow 3`, `Grafana`, `FastAPI Docs`), including `@superset-ui/embedded-sdk` Guest Token embedding, Demo Credentials, Interactive Previews, and Evidence Snapshots.
3. **Tâm đắc Pipeline (`pipeline` — `dag_function_lib`)**: Displays the overall 3-DAG Asset-Triggered ETL Call Graph at the top, followed by an in-frame **numbered pagination viewer (`1..13`)** plus quick `def` function filter covering all 13 modules and functions in `dags/`.
4. **Minh chứng vận hành (`evidence`)**: Separates **Evidence Slot** items by **Evidence Status** (`all` | `collected` | `missing` per the Big Project 2 Super Hard rubric), rendered inside a numbered pagination frame (`1..N`) with screenshot upload, note persistence, and exact missing-requirement guidance.

## Implementation Decisions

- **Removed**: `AuthorProfileSection` and personal CV data from the rendered portfolio.
- **Navigation State**: Top `Navbar` switches active `PortfolioSection` (`'overview' | 'dashboards' | 'pipeline' | 'evidence'`), defaulting to `'overview'`.
- **Deep Modules**:
  - Retain `evidenceStore` and `liveApiClient` seams unchanged.
  - Add pure filter/pagination helpers in `src/domain/dagLibrary.ts` (`filterModulesByQuery`, `paginateItems`) and `evidenceStatus` filtering in `EvidenceVault`.
- **Palette**: Replace multi-color candy rainbow badges and thick `5px` shadows with Warm King Cream (`#ff6a00` primary, `#00b67d` success, `#d97706` amber warning, subtle `1.5px` border).

## Testing Decisions

- Test `dagLibrary` filtering & pagination at the pure module seam.
- Test `App` tab switching across all 4 **Portfolio Section** tabs (`overview`, `dashboards`, `pipeline`, `evidence`), numbered `1..13` pagination + `def` search inside `dag_function_lib`, and `collected` vs `missing` filtering inside `EvidenceVault`.
- Preserve all existing `evidenceStore`, `liveApiClient`, and `surfaceEmbed` tests.

## Out of Scope

- Cropping low-res images out of the user's feedback PDF (slots are prepared for crisp original PNG uploads).
- Changing backend FastAPI or VM2 Superset Guest Token endpoints.
