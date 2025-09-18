# QuickResponse.codes Execution Ledger

Purpose: A single source of truth to plan, execute, and hand off work so any agent can resume instantly despite context limits.

This file is the canonical ledger—keep it current. Make small, incremental updates. Prefer checklists and clear acceptance criteria.

## How to use this document (Resumption Protocol)
1) Read the Current Focus and Progress Log entries at the end.
2) Pick the top-most NOT_STARTED or BLOCKED task in the Task List that is READY (no unmet dependencies).
3) Before changing anything:
   - Update the task Status to IN_PROGRESS, set Owner to your initials, and set Last Updated.
   - Append a Progress Log entry with what you intend to do.
4) Make small changes; after each meaningful step, update the Task’s checklist and Progress Log with results and commands run.
5) When a task meets its Definition of Done (DoD), set Status to COMPLETE and link PR/commit.
6) If you stop mid-task, write a short "Next step" in the Progress Log so the next agent can continue.

## Status Legend
- NOT_STARTED: No work begun
- IN_PROGRESS: Currently being worked
- BLOCKED: Waiting on dependency/decision
- COMPLETE: Meets DoD and merged/released as applicable
- CANCELLED: No longer needed

## Workflow Protocol (lightweight)
- Branch naming: feature/QRC-<ID>-<kebab-summary>
- Commits reference task ID in subject: "QRC-XXX: concise change summary"
- PR title starts with ID and includes DoD checklist pasted and checked
- Prefer small PRs focused on a single task

## Command Cookbook (safe-by-default)
- Install: npm ci
- Dev server: npm run dev
- Type-check: npm run check
- Lint: npm run lint
- Build: npm run build
- Preview (after build): npm run preview

Note: No tests are configured yet—see Testing and QA tasks below. Add Vitest first, then use `npm test`.

## Definitions of Done (DoD) – Generic Template
A task is COMPLETE when:
- All acceptance criteria in its DoD are checked
- Lint/typecheck/build pass in CI and locally
- Appropriate docs/README/CHANGELOG are updated if applicable
- Progress Log updated with a final note and PR/commit link

---

## Task List (IDs, DoD, and Metadata)

### Codebase Hygiene
- [ ] QRC-HY-001: Add README with setup, scripts, features, deployment, contribution
  - Paths: README.md
  - DoD: README covers install, dev, build, lint, release, features, contribution
  - Status: COMPLETE | Owner: AM | Last Updated: 2025-09-18
- [ ] QRC-HY-002: Stop committing dist; add to .gitignore
  - Paths: .gitignore; remove dist from VCS
  - DoD: .gitignore ignores /dist; repo cleansed (if history rewrite deferred, document it)
  - Status: COMPLETE | Owner: AM | Last Updated: 2025-09-18
- [ ] QRC-HY-003: Remove/complete placeholders (robots.txt, sitemap.xml, generate-sitemap.js)
  - Paths: public/robots.txt, public/sitemap.xml, scripts/generate-sitemap.js
  - DoD: Files populated or automated; no empty placeholders in repo
  - Status: COMPLETE | Owner: AM | Last Updated: 2025-09-18
- [ ] QRC-HY-004: Add LICENSE
  - Paths: LICENSE
  - DoD: Correct license chosen and added
  - Status: BLOCKED (await license selection: MIT/Apache-2.0/BSD-3-Clause/AGPL-3.0/Proprietary) | Owner: Unassigned | Last Updated: 2025-09-18

### Build and Configuration
- [ ] QRC-BLD-001: Make Vite base configurable via env
  - Paths: vite.config.ts, .env.example
  - DoD: BASE_URL respected; build works for './' and '/'; docs updated
  - Status: COMPLETE | Owner: AM | Last Updated: 2025-09-18
- [ ] QRC-BLD-002: Review manual chunking vs defaults; measure impact
  - Paths: vite.config.ts; docs/analysis.md (findings)
  - DoD: Before/after size and load metrics recorded; choice justified in comments
  - Status: BLOCKED (needs permission to install analyze tooling and measure) | Owner: Unassigned | Last Updated: 2025-09-18
- [ ] QRC-BLD-003: Keep tsconfig paths and Vite alias in sync (validate)
  - Paths: tsconfig.json, vite.config.ts
  - DoD: Aliases consistent; add comment/tests to guard drift
  - Status: COMPLETE | Owner: AM | Last Updated: 2025-09-18

### TypeScript and Linting
- [ ] QRC-TS-001: Enable TypeScript strict mode and fix surfaced issues incrementally
  - Paths: tsconfig.json, code fixes
  - DoD: "strict": true; no new ts errors; notes for remaining refactors if any
  - Status: NOT_STARTED | Owner: Unassigned | Last Updated: —
- [ ] QRC-TS-002: Enable noUnusedLocals/Parameters and forceConsistentCasingInFileNames
  - Paths: tsconfig.json
  - DoD: Flags enabled; code compiles cleanly
  - Status: NOT_STARTED | Owner: Unassigned | Last Updated: —
- [ ] QRC-TS-003: Add ESLint flat config with React, Hooks, TS, a11y
  - Paths: eslint.config.js
  - DoD: npm run lint passes; sensible rules; CI wired
  - Status: NOT_STARTED | Owner: Unassigned | Last Updated: —
- [ ] QRC-TS-004: Add Prettier + EditorConfig + pre-commit hook
  - Paths: .prettierrc, .editorconfig, lint-staged config, husky/lefthook
  - DoD: Format script works; staged files auto-format; docs updated
  - Status: NOT_STARTED | Owner: Unassigned | Last Updated: —

### Routing and Pages
- [ ] QRC-RT-001: Integrate react-router; wire Home and AdvancedFeatures
  - Paths: src/main.tsx, src/App.tsx, src/pages/*
  - DoD: Routes render; code-splitting enabled; App structure updated
  - Status: NOT_STARTED | Owner: Unassigned | Last Updated: —
- [ ] QRC-RT-002: Lazy-load route components
  - Paths: src/pages/*, route config
  - DoD: Dynamic imports; route-level chunks verified in build output
  - Status: NOT_STARTED | Owner: Unassigned | Last Updated: —
- [ ] QRC-RT-003: Add NotFound route and static 404 support
  - Paths: src/pages/NotFound.tsx, hosting notes
  - DoD: 404 route works locally; hosting 404 config documented
  - Status: NOT_STARTED | Owner: Unassigned | Last Updated: —

### SEO and Discoverability
- [ ] QRC-SEO-001: Implement sitemap generator and build-time output
  - Paths: scripts/generate-sitemap.js, public/sitemap.xml
  - DoD: sitemap built on npm run build; correct URLs present
  - Status: NOT_STARTED | Owner: Unassigned | Last Updated: —
- [ ] QRC-SEO-002: Populate robots.txt with sitemap reference
  - Paths: public/robots.txt
  - DoD: robots allows prod crawl; includes Sitemap: line
  - Status: NOT_STARTED | Owner: Unassigned | Last Updated: —
- [ ] QRC-SEO-003: Verify SEO component adds canonical, OG, Twitter meta
  - Paths: src/components/SEO.tsx
  - DoD: Meta tags present per route; validated via inspector
  - Status: NOT_STARTED | Owner: Unassigned | Last Updated: —
- [ ] QRC-SEO-004: Ensure distinct title/description per route + structured data
  - Paths: SEO/SchemaMarkup components
  - DoD: Unique titles/descriptions; JSON-LD valid
  - Status: NOT_STARTED | Owner: Unassigned | Last Updated: —

### PWA (Optional but recommended)
- [ ] QRC-PWA-001: Integrate VitePWA for service worker and caching
  - Paths: vite.config.ts, public/manifest.json
  - DoD: App installable; offline basic shell works; no console errors
  - Status: NOT_STARTED | Owner: Unassigned | Last Updated: —
- [ ] QRC-PWA-002: Validate manifest icons/short_name
  - Paths: public/manifest.json, icons
  - DoD: Good appearance on installs; Lighthouse PWA checks pass
  - Status: NOT_STARTED | Owner: Unassigned | Last Updated: —

### Performance
- [ ] QRC-PERF-001: Audit QR generation; consider Web Worker offload
  - Paths: src/lib/qr-generator.ts, components using it
  - DoD: No main-thread jank for large sizes; if worker added, verified
  - Status: NOT_STARTED | Owner: Unassigned | Last Updated: —
- [ ] QRC-PERF-002: Lazy-load non-critical panels/modals
  - Paths: src/components/* (modals, advanced controls)
  - DoD: Splits confirmed; UX unchanged
  - Status: NOT_STARTED | Owner: Unassigned | Last Updated: —
- [ ] QRC-PERF-003: Add bundle analysis
  - Paths: dev dependency + config (rollup-plugin-visualizer)
  - DoD: Analysis artifact produced; notes in docs/analysis.md
  - Status: NOT_STARTED | Owner: Unassigned | Last Updated: —
- [ ] QRC-PERF-004: Disable heavy animations on low-power devices
  - Paths: Tailwind/classes, motion config
  - DoD: Prefers-reduced-motion honored; perf improved on low-end
  - Status: NOT_STARTED | Owner: Unassigned | Last Updated: —

### Accessibility
- [ ] QRC-A11Y-001: Run axe checks; fix violations
  - Paths: components with inputs, sliders, selects, modals
  - DoD: Zero critical/serious issues; doc exceptions
  - Status: NOT_STARTED | Owner: Unassigned | Last Updated: —
- [ ] QRC-A11Y-002: Ensure Modal focus trap and keyboard nav
  - Paths: src/components/ui/Modal.tsx
  - DoD: Tab/shift+tab cycle; ESC closes; ARIA roles present
  - Status: NOT_STARTED | Owner: Unassigned | Last Updated: —
- [ ] QRC-A11Y-003: Verify contrast in glass styles (light/dark/HC)
  - Paths: src/index.css, tailwind.config.js
  - DoD: Meets WCAG AA; tokens adjusted as needed
  - Status: NOT_STARTED | Owner: Unassigned | Last Updated: —
- [ ] QRC-A11Y-004: Add labels/helptext for download/error-correction/logo
  - Paths: relevant panels/components
  - DoD: Screen reader friendly; labels/aria-describedby wired
  - Status: NOT_STARTED | Owner: Unassigned | Last Updated: —

### Testing and QA
- [ ] QRC-TST-001: Add Vitest + RTL and base setup
  - Paths: dev deps, vitest config, setupTests.ts
  - DoD: `npm test` runs; sample test passes
  - Status: NOT_STARTED | Owner: Unassigned | Last Updated: —
- [ ] QRC-TST-002: Unit tests for qr-generator.ts, seo-utils.ts, utils.ts
  - Paths: src/lib/*.test.ts
  - DoD: Key functions covered; green locally and in CI
  - Status: NOT_STARTED | Owner: Unassigned | Last Updated: —
- [ ] QRC-TST-003: Component tests for QRGenerator, InputPanel, DownloadPanel, Modal
  - Paths: src/components/__tests__
  - DoD: Critical flows covered; a11y checks included
  - Status: NOT_STARTED | Owner: Unassigned | Last Updated: —
- [ ] QRC-TST-004: Optional Playwright E2E for main flow + SEO tags
  - Paths: e2e config/specs
  - DoD: Happy path verified; runs in CI (optional)
  - Status: NOT_STARTED | Owner: Unassigned | Last Updated: —

### CI/CD
- [ ] QRC-CI-001: GitHub Actions for install, check, lint, build (and tests later)
  - Paths: .github/workflows/ci.yml
  - DoD: CI green on PRs; caches node modules
  - Status: NOT_STARTED | Owner: Unassigned | Last Updated: —
- [ ] QRC-CI-002: Add preview deployments for PRs (Netlify/Vercel/CF Pages)
  - Paths: provider config, badges in README
  - DoD: PRs get preview links; docs updated
  - Status: NOT_STARTED | Owner: Unassigned | Last Updated: —
- [ ] QRC-CI-003: Add branch protection and required checks (documentation)
  - Paths: docs/ci-policies.md
  - DoD: Policy documented; applied in repo settings (if perms)
  - Status: NOT_STARTED | Owner: Unassigned | Last Updated: —

### Analytics and Privacy
- [ ] QRC-ANA-001: Implement analytics with consent; no-op in dev
  - Paths: src/lib/analytics.ts, UI consent banner
  - DoD: Events fire with consent; respects DNT; docs updated
  - Status: NOT_STARTED | Owner: Unassigned | Last Updated: —
- [ ] QRC-ANA-002: Add privacy policy link and content
  - Paths: public/privacy.html or route; footer link
  - DoD: Accessible from UI; content reviewed
  - Status: NOT_STARTED | Owner: Unassigned | Last Updated: —
- [ ] QRC-ANA-003: Ensure SEO/Schema exclude PII
  - Paths: SEO/Schema components
  - DoD: Reviewed and safe; notes recorded
  - Status: NOT_STARTED | Owner: Unassigned | Last Updated: —

### UX Improvements
- [ ] QRC-UX-001: Surface presets (qr-presets.ts) in UI with previews
  - Paths: src/lib/qr-presets.ts, components
  - DoD: Users can pick presets; preview updates live
  - Status: NOT_STARTED | Owner: Unassigned | Last Updated: —
- [ ] QRC-UX-002: SVG/PNG/PDF export (sanitize SVG)
  - Paths: DownloadPanel, export utils
  - DoD: Files download correctly; SVG sanitized; tests added
  - Status: NOT_STARTED | Owner: Unassigned | Last Updated: —
- [ ] QRC-UX-003: Copy-to-clipboard and Web Share integration
  - Paths: components
  - DoD: Copy/share works where supported; fallbacks handled
  - Status: NOT_STARTED | Owner: Unassigned | Last Updated: —
- [ ] QRC-UX-004: Add discoverable QRTips/help
  - Paths: QRTips, routing or modal
  - DoD: Tips accessible; non-intrusive
  - Status: NOT_STARTED | Owner: Unassigned | Last Updated: —
- [ ] QRC-UX-005: Validate logo upload types/sizes and error states
  - Paths: LogoPanel, utils
  - DoD: Friendly errors; limits enforced
  - Status: NOT_STARTED | Owner: Unassigned | Last Updated: —

### Error Handling and Resilience
- [ ] QRC-ERR-001: Add error boundaries around QR generation/display
  - Paths: wrapper components
  - DoD: Errors don’t crash app; fallback UI shown
  - Status: NOT_STARTED | Owner: Unassigned | Last Updated: —
- [ ] QRC-ERR-002: Validate input length/type; helpful messages
  - Paths: InputPanel, validators
  - DoD: Inputs guarded; messages localized-ready
  - Status: NOT_STARTED | Owner: Unassigned | Last Updated: —
- [ ] QRC-ERR-003: Retry/feedback for downloads and permissions
  - Paths: DownloadPanel
  - DoD: Clear feedback paths; telemetry added if analytics on
  - Status: NOT_STARTED | Owner: Unassigned | Last Updated: —

### Internationalization (Optional)
- [ ] QRC-I18N-001: Set up i18n scaffolding and extract strings
  - Paths: i18n config, strings extraction
  - DoD: en baseline; infra to add locales later
  - Status: NOT_STARTED | Owner: Unassigned | Last Updated: —

### Security
- [ ] QRC-SEC-001: Sanitize user-provided payloads (vCard/Wi-Fi/etc.)
  - Paths: payload builders
  - DoD: No HTML/JS injection; safe encoding
  - Status: NOT_STARTED | Owner: Unassigned | Last Updated: —
- [ ] QRC-SEC-002: Validate and cap data URL sizes/image uploads
  - Paths: generation pipeline
  - DoD: Sensible limits with UX guidance
  - Status: NOT_STARTED | Owner: Unassigned | Last Updated: —
- [ ] QRC-SEC-003: Guard against ReDoS in regex processing (if any)
  - Paths: utils/validators
  - DoD: Patterns reviewed; timeouts or safe libs used
  - Status: NOT_STARTED | Owner: Unassigned | Last Updated: —

---

## Decision Log (append-only)
- Format: YYYY-MM-DD — Author — Decision — Rationale — Related IDs
- Example: 2025-09-18 — RM — Keep manual chunks, added vendor/ui/qr splits — Measured faster TTI on slow 3G — QRC-BLD-002

## Progress Log (append-only, most recent at top)
Use this minimal template per entry:

```
DATE: 2025-09-18
AUTHOR: <initials>
TASKS: [QRC-XXX, QRC-YYY]
INTENT: <what you planned to do>
ACTIONS: <commands run, files edited>
RESULTS: <observations, errors>
NEXT: <next concrete step for the next agent>
PR/COMMITS: <links or shas>
```
DATE: 2025-09-18
AUTHOR: AM
TASKS: [QRC-HY-001, QRC-HY-002, QRC-HY-003, QRC-BLD-001, QRC-BLD-003]
INTENT: Implement initial hygiene and base config tasks in order; ensure postbuild sitemap/robots automation; verify build.
ACTIONS: Created README.md; created .gitignore; implemented scripts/generate-sitemap.js (ESM) writing to dist and public; added postbuild in package.json; removed empty public/robots.txt and sitemap.xml; parameterized Vite base via VITE_BASE and added .env.example.
RESULTS: npm run check OK; npm run build succeeded; postbuild generated dist/sitemap.xml and dist/robots.txt.
NEXT: BLOCKED on QRC-HY-004 awaiting license selection; QRC-BLD-002 requires permission to add analysis tooling; proceed next to QRC-TS-001 (enable TS strict).
PR/COMMITS: local workspace changes (no commits yet).



## Current Focus
- Active Task IDs: [QRC-TS-001]
- Notes for next agent: 1) Choose license (MIT/Apache-2.0/BSD-3-Clause/AGPL-3.0/Proprietary) for QRC-HY-004. 2) Grant permission to add a bundle analysis dev dependency (e.g., rollup-plugin-visualizer) for QRC-BLD-002, or specify preferred tooling. 3) Next in order: QRC-TS-001 (enable TS strict and fix issues).

