# 04: Add UI integration tests, verify build, and run two-axis code review

**What to build:** Write user-facing integration tests for `App` (bilingual toggle, 5 Dashboard Surface tabs, Embed Mode switching, FastAPI endpoint selection, Author CV visibility), run full test/typecheck/build suite, and execute two-axis `/code-review`.

**Blocked by:** 03-promote-variant-a

**Status:** ready-for-agent

- [ ] Write failing integration tests in `src/App.test.tsx` and confirm green pass
- [ ] Run `npm test`, `npx tsc --noEmit`, and `npm run build` with zero errors
- [ ] Run parallel Standards + Spec code review subagents and address any findings
