# 03: Fold Variant A into modular production UI and clean up prototype files

**What to build:** Promote `VariantA` (`Arcade Portal`) into clean production components (`Navbar`, `HeroSection`, `MedallionSection`, `DashboardHub`, `SmartEmbedStage`, `EvidenceVault`, `AuthorProfileSection`), wire `evidenceStore` + `liveApiClient` + `surfaceEmbed`, add inline VM2 Cách 1 config instructions in `Live Iframe`, and remove `VariantB`, `VariantC`, and `PrototypeSwitcher` from `master`.

**Blocked by:** 01-evidence-store, 02-live-api-and-embed-policy

**Status:** ready-for-agent

- [ ] Decompose `VariantA` into focused, shallow-nesting UI components using `GLOSSARY.md` terms
- [ ] Wire `SmartEmbedStage` and `EvidenceVault` to `evidenceStore` and `liveApiClient`
- [ ] Include VM2 allow-embedding config guide (`Grafana` & `Superset`) inside `Live Iframe` mode
- [ ] Remove prototype-only files (`src/variants/`, `src/components/PrototypeSwitcher.tsx`) from `master` while keeping `prototype/ui-theme` branch intact
