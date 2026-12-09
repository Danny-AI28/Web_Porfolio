# 02: Implement Gold Live API Client & Surface Embed policy via TDD

**What to build:** Create `liveApiClient` (injectable `fetch` boundary for the 5 FastAPI Gold Mart endpoints) and `surfaceEmbed` helpers (uniform embed mode defaults & VM2 allow-embedding hints).

**Blocked by:** None (can start immediately)

**Status:** ready-for-agent

- [ ] Write failing unit tests for `createGoldApiClient` covering query construction, `x-api-key` header, HTTP non-2xx errors, and FinOps offline error formatting
- [ ] Write unit tests for `surfaceEmbed` helpers (`resolveEvidenceImage`, `getVm2EmbedConfigSnippet`)
- [ ] Implement `liveApiClient` and `surfaceEmbed` to pass all tests
