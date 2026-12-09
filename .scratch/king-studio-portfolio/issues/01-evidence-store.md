# 01: Implement Evidence Store deep module via TDD

**What to build:** Create the `evidenceStore` module backed by an injectable `Storage` interface so uploaded screenshots, notes, and `public/evidence/` static fallback paths are resolved uniformly across `SmartEmbedStage` and `EvidenceVault`.

**Blocked by:** None (can start immediately)

**Status:** ready-for-agent

- [ ] Write failing unit tests at the `createEvidenceStore(storage)` seam covering save, getAll, remove, corrupted JSON resilience, and `resolveSrc` fallback
- [ ] Implement minimal `evidenceStore` module passing all tests
- [ ] Verify Vitest passes for `evidenceStore.test.ts`
