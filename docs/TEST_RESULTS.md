# Release verification

## Verified in the build environment

- Dependency installation succeeded with the included npm lockfile.
- TypeScript strict type checking: passed.
- ESLint: passed (no errors or warnings).
- Unit tests: 11 passed (encoding, JWT decoding, backup validation, custom tools, safe links, upsert, unique reference IDs).
- Next.js optimized production build: passed. 21 generated pages are reported by Next.js, including framework-generated entries and all 18 application routes.
- HTTP smoke test: all 18 application routes rendered successfully; unknown route returned 404.
- Build-reported first-load JavaScript for the application routes: approximately 111–124 kB; shared initial JS approximately 103 kB. Actual load speed depends on hardware, network and browser.

## Browser validation limitation

Playwright tests are included for route navigation, project editing and persistence, search, bookmarks, tool comparison, custom tool creation, stack presets, learning progress, themes, utilities, responsive navigation and backup/restore. The browser suite could not execute successfully in this environment because the installed Chromium launcher had no browser binary and the official Playwright browser download was denied (HTTP 403). The tests are therefore **not confirmed as passing**. This is distinct from the successful build, type, unit and HTTP smoke checks.

On the development PC, run:

```bash
npm ci
npm run build
npx playwright install chromium
npm run test:e2e
```

Also manually review visual layout, keyboard interactions, dark/light themes, mobile/tablet layouts and persistence before a personal remote deployment. No deployment, formal accessibility audit or security audit is claimed.

The tested Next.js version logs an internal `NoFallbackError` when an unknown static reference URL is requested; the browser response is correctly HTTP 404. Valid application routes are unaffected.
