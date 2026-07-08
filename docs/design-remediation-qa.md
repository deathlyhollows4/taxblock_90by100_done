# Taxblock Design Remediation QA

## Fixed Problem Classes

- Low-contrast grey cards and text are replaced with shared high-contrast surfaces.
- Mobile form controls stay contained at 360, 390, 430, 768, and 1024 widths.
- Mobile menu closes on link click, backdrop click, Escape, and route change.
- Cookie, chat, and sticky CTA overlays no longer cover service forms or plan comparison.
- Service pages expose one primary enquiry path and a mobile scrolled identity cue.
- Legal pages show effective date, last updated date, owner, contact/grievance path, and quick nav.
- Auth/dashboard/tools preview surfaces show clear boundaries and real next actions.
- FAQ, blog, homepage, and services hub reduce scan load and expose decision criteria.
- Chat intent links use canonical `/contact?...` paths.

## Commands

```bash
npm run lint
npm run typecheck
npm run test
npm run test:e2e
npm run test:design
npm run build
node local/capture-mobile.mjs
```

## Verification Result

- `npm run lint`: pass
- `npm run typecheck`: pass
- `npm run test`: pass
- `npm run test:e2e`: pass
- `npm run test:design`: pass
- `npm run build`: pass
- `node local/capture-mobile.mjs`: pass
- Direct evidence log index: `docs/design-remediation-verification-log.md`

## Visual Capture

- Baseline screenshots: `/private/tmp/taxblock-visual-audit-20260708`
- Final screenshots: `local/`
- Final capture manifest: `local/mobile-capture-manifest.json`
- Required viewport matrix captured: `mobile-360`, `mobile-390`, `mobile-430`, `tablet-768`, `tablet-1024`, `desktop-1366`
- Route coverage: all 21 routes exported from `src/lib/content.ts` were seeded into capture, with crawl expansion producing 38 final canonical URLs and 228 successful screenshots total
- Malformed HTML-entity URLs such as `...self-itr-filing&amp;plan=ITR-1` are no longer present in the manifest; canonical query coverage now records `...self-itr-filing&plan=ITR-1`

## Debug Widget Result

- `npm run test:design -- --project=mobile-chrome --grep "debug launcher"` passed.
- No visible `N` launcher was found on `/`, `/services/bookkeeping-accounting`, `/contact`, `/blogs`, or `/tools`.
- Task 9 found no app-owned debug widget in static-facing output, so no production code change was required for this audit.

## Observations

- During dev-server Playwright and capture runs, Next emitted a non-blocking hydration mismatch warning for `/login` and `/register` and an LCP advisory for `/blog-covers/foreign-assets-foreign-income.svg`.
- These warnings did not fail `npm run test:e2e`, `npm run test:design`, or `npm run build`, but they remain worth follow-up outside Task 9.
- The review-fix verification pass also raised one real UI regression during rerun: a mobile checkbox control measured just under the `36px` contract in Playwright. The shared checkbox minimum was increased so the rerun suites and final evidence now pass cleanly.
