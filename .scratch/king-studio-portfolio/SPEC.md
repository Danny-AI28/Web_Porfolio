# Spec: King Studio Data Platform Portfolio (Variant A — Arcade Portal)

## Problem Statement

Data Analyst & Data Platform Builder Nguyen Doan Hai Duong (`Danny-AI28`) needs a public portfolio website showcasing the **King Studio Data Platform** (`KING-STUDIO-PROJECT`) alongside his full CV profile, styled after `https://www.king.com/game/`. External dashboards (Apache Superset Marketing & Behavior, Apache Airflow 3, Grafana, and FastAPI Swagger) live on Azure VMs that enforce `X-Frame-Options` / `SameSite=Lax` cookies and will eventually be shut down to save cloud costs. Without a resilient **Smart Embed** strategy and an **Evidence Vault**, visitors encounter broken iframes or dead endpoints.

## Solution

Deliver a responsive bilingual (`VI` / `EN`) React + TypeScript single-page portfolio using the **Variant A (Arcade Portal)** layout promoted from `prototype/ui-theme`:

1. **King.com Visual Identity**: Tactile 3D espresso shadows (`#462c17`), warm cream canvas (`#f7f4ef`, `#fffaeb`), King orange (`#ff6a00`), candy pink (`#fa4092`), emerald (`#00b67d`), and deep berry (`#6d1233`) accents.
2. **Hero & Ecosystem**: Flagship project summary paired with Author mini-card (real GitHub avatar), 10-game King ecosystem ribbon, and 4-stage **Medallion Stage** overview plus the real repository architecture blueprint (`public/images/king-studio-architecture.png`).
3. **Dashboard Hub (`SmartEmbedStage`)**: Five **Dashboard Surface** tabs (`Superset Marketing`, `Superset Behavior`, `Airflow 3`, `Grafana`, `FastAPI Swagger`), each supporting:
   - `Interactive Preview` (charts/funnels/DAGs/API explorer derived from real Gold Mart SQL schemas),
   - `Live Iframe` (direct embedding once VM2 allow-embedding is configured via Cách 1, plus inline VM2 config checklist and **Demo Credentials** copy pills),
   - `Evidence Snapshot` (archived screenshots for post-VM shutdown viewing), and
   - **Open Direct** external link.
4. **Evidence Vault (`EvidenceVault`)**: Browser-persisted screenshot upload + notes per surface/Discord SLA alert, paired with static `public/evidence/*.png` paths for permanent deployment.
5. **Author Profile**: Full CV section for Nguyen Doan Hai Duong (experience, VNUHCM & UEH education, awards, technical skills, and additional data projects).

## User Stories

1. As a recruiter, I want to switch seamlessly between Vietnamese and English so that I can read the portfolio in my preferred language.
2. As a technical reviewer, I want to inspect the 4-tier Multi-Cloud Medallion architecture and the 10-game scope so that I understand the data engineering depth immediately.
3. As a reviewer, I want to explore all 5 **Dashboard Surface** tabs (`Superset Marketing`, `Superset Behavior`, `Airflow 3`, `Grafana`, `FastAPI Docs`) with interactive Gold Mart charts even when VMs are offline.
4. As the portfolio owner with VM2 active, I want a `Live Iframe` mode with copyable **Demo Credentials** and exact VM2 allow-embedding instructions so I can embed Superset and Grafana directly inside my portfolio app.
5. As a developer evaluating the **FastAPI** serving layer, I want to test live `/api/v1/*` endpoints with an optional `x-api-key` and `game_name` filter, or inspect schema-accurate sample JSON payloads when VM1 is sleeping.
6. As the portfolio owner planning to shut down Azure VMs later, I want an **Evidence Vault** where I can upload/preview screenshots and map permanent `public/evidence/*.png` files so proof remains visible forever.
7. As a hiring manager, I want to review Hai Duong's real GitHub avatar, work experience, education, research awards, and technical skills in one place.

## Implementation Decisions

- **Promoted Layout**: Fold `VariantA` from `prototype/ui-theme` into modular production components (`Navbar`, `HeroSection`, `MedallionSection`, `DashboardHub`, `SmartEmbedStage`, `EvidenceVault`, `AuthorProfileSection`); remove `VariantB`, `VariantC`, and `PrototypeSwitcher` from `master` while keeping `prototype/ui-theme` branch as primary source.
- **Deep Modules (`codebase-design`)**:
  - `evidenceStore`: Inject `Storage` adapter behind a 4-method interface (`getAll`, `save`, `remove`, `resolveSrc`) hiding JSON serialization, quota safety, and static path fallback.
  - `liveApiClient`: Inject `fetch` adapter behind `queryEndpoint(path, options)` hiding URL query building, `x-api-key` header injection, abort timeout, and FinOps offline error formatting.
  - `surfaceEmbed`: Pure domain policy functions (`getEmbedHint`, `formatCopyValue`) governing **Embed Mode** behavior uniformly across all 5 **Dashboard Surface** definitions.
- **Bilingual Copy**: Centralized `locale: 'vi' | 'en'` toggle across all sections, defaulting to `'vi'`.

## Testing Decisions

- Use Vitest + Testing Library (`jsdom`), testing strictly at public seams without mocking internal modules:
  - **Seam 1 (`evidenceStore`)**: Test against an in-memory `Storage` fake for save/load/remove, malformed JSON recovery, and uploaded-vs-static `resolveSrc` precedence.
  - **Seam 2 (`liveApiClient`)**: Test against a fake `fetch` boundary for query param construction (`limit`, `offset`, `game_name`), `x-api-key` header passing, HTTP error reporting, and network failure fallback messages.
  - **Seam 3 (`App` UI integration)**: Test rendered user flows via DOM queries and `userEvent` / `fireEvent` (locale toggle `VI`/`EN`, switching between the 5 **Dashboard Surface** tabs, switching **Embed Mode**, filtering FastAPI endpoints, and rendering CV sections).

## Out of Scope

- Automated SSH provisioning or modifying remote Azure VM1/VM2 containers from the browser.
- Bypassing `X-Frame-Options` or `SameSite=Lax` browser protections via unauthorized proxies.
- Multi-page routing or backend persistence server for uploaded screenshots.
