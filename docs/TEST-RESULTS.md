# DZ DISCOVER V3 — validation (29 December 2026)

## Automated checks
- TypeScript type checking: passed.
- Node test runner: 12/12 tests passed, including preset validation, calculator parity with the full trip planner, live estimate recalculation, existing route and budget validation.
- Production build: passed; 26 static routes, including all 15 destination pages.

## Browser coverage
- End-to-end Chromium smoke suite: passed.
The production export is tested in Chromium at 1440×1000 desktop and 390×844 mobile sizes using software WebGL; the script checks:
- Homepage has no search inputs or video; explicit landscape switching; active states.
- Categories including Mountains and the new Djurdjura guide.
- Add/remove trip destinations, expandable trip pocket, Escape handling, saved favorites and persistence.
- 3D renderer readiness, real coordinate markers, rotation, region selection, 2D fallback and 15 markers.
- Three route presets, time/group size controls, live budget, planner configuration handoff, day reordering, save and reload.
- Accent-insensitive search, grid/map switch, filter reset.
- French and Arabic RTL, responsive mobile menu, no horizontal overflow, 2D mobile and reduced-motion fallback.
- No uncaught JavaScript errors or failed HTTP resources during the test.

## Reproduce
```sh
npm ci
npm run typecheck
npm test
npm run build
npx playwright install chromium
npm run test:browser
```

## Limitations
Real Supabase email authentication, recovery and RLS require a provisioned project. No live GitHub or Vercel deployment is claimed. No measured terrain elevation, live navigation, travel booking or dynamic travel prices. Firefox, Safari, physical device performance and Lighthouse have not been measured. Some interior controls are not fully translated. Six catalogue destinations still need genuine photographs, and are labeled with placeholders.
