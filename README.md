# Personal Developer OS (DevOS)

A private, local-first developer workspace built using Next.js App Router, React, TypeScript, Tailwind CSS and Lucide icons. Its goal is to provide one organized place to research, plan, build, troubleshoot, verify, deploy and maintain applications.

## Quick start

Requirements: Node.js 20.9+ (a current LTS is recommended), npm, and a modern browser.

```bash
npm ci
npm run dev
```

Open **http://localhost:3000**. No API keys, account, external database, or environment variables are required for the local application. If port 3000 is occupied, Next.js may choose another port; use the URL shown in the terminal.

Production locally:

```bash
npm run build
npm run start
```

Quality checks:

```bash
npm run typecheck
npm run lint
npm test
npm run build
npm run test:smoke
npx playwright install chromium
npm run test:e2e
```

The Playwright suite runs against the production build on port 3100. If Chromium is already installed, set `CHROMIUM_PATH` to its executable path (optional).

## What's included

- Overview dashboard, responsive sidebar, mobile navigation and persisted light/dark theme
- Frontend, backend, full-stack, deployment and post-deployment reference libraries
- Vibe coding workflow, reusable project planning template and persistent application verification checklist
- AI tools directory, side-by-side comparisons and free alternative reference
- Local JSON, JWT decoding, Base64, URL and regex utilities; browser-based API tester and command reference
- Editable prompt library, projects, error solutions, personal notes and saved tech stacks
- Learning topic tracker, bookmarks and global fuzzy search (Ctrl/Cmd + K)
- Local-first persistence, validated JSON export and import
- Unit tests and Playwright smoke/functional tests

Seeded entries are starting references, not exhaustive documentation. Current AI pricing and free-plan allowances are not live-fetched: follow supplied official pricing links and verify commercial-use terms. Exact limits may vary and change. You can add custom AI tools from the directory itself. You can also add new built-in resources and tools by extending the `src/data` files.

## Project structure

```text
developer-os/
├── src/
│   ├── app/                       Next.js routes, global styles, layout, errors
│   │   ├── [section]/page.tsx      Shared reference route (statically generated)
│   │   ├── ai-tools/               Explicit feature route
│   │   ├── alternatives/
│   │   ├── bookmarks/
│   │   ├── errors/
│   │   ├── learning/
│   │   ├── notes/
│   │   ├── projects/
│   │   ├── prompts/
│   │   ├── settings/
│   │   ├── stack-builder/
│   │   ├── utilities/
│   │   ├── vibe-coding/
│   │   ├── layout.tsx
│   │   └── page.tsx
│   ├── components/
│   │   ├── layout/                Sidebar and responsive app shell
│   │   ├── search/                On-demand fuzzy search
│   │   └── ui/                    Shared buttons, headings, forms, cards
│   ├── features/                  Separate domain-specific views and logic
│   │   ├── dashboard/
│   │   ├── errors/
│   │   ├── learning/
│   │   ├── library/
│   │   ├── projects/
│   │   ├── prompts/
│   │   ├── settings/
│   │   ├── stack/
│   │   ├── tools/
│   │   ├── utilities/
│   │   └── workflows/
│   ├── data/                      Reference content, tools and prompt templates
│   └── lib/                       Types, storage, validation, reusable helpers
├── docs/                          Architecture, extension and debugging guides
├── scripts/                       HTTP smoke-test runner
├── tests/                         Pure logic and data integrity tests
├── e2e/                           Browser regression tests
├── package.json
├── package-lock.json
├── next.config.ts
├── tailwind.config.ts
└── tsconfig.json
```

## Performance decisions

- App Router splits JavaScript by route.
- Static reference routes are generated at build time; static content resides outside feature UI.
- Search uses a dynamically imported dialog, so Fuse.js and the search index load only when called.
- Regex and API-testing modules load only when their utility is selected.
- Regex execution uses a worker with a timeout and result limits; API requests have a timeout and output limit.
- No remote font requests, third-party analytics, large decorative images, or initial backend network requests.
- Global layout is small and shared. Interactive code is limited to client components; route wrappers are server components.
- Use the production build report and DevTools for actual bundle/load measurements on your devices. No fixed speed guarantee is claimed.

## Privacy, deployment and storage

This starter does not implement login or backend/database infrastructure. Personal changes are stored in browser **localStorage**; they are not encrypted, synced, or backed up automatically. A browser reset, different origin, or device change can remove or isolate data. Export JSON backups regularly. Do not save secrets or sensitive customer data in this app.

Run locally for private personal use. For remote deployment, keep it behind authenticated/private access (a private VPN, authenticated gateway, or hosting access protection). A private GitHub repository does not itself make a deployed website private. The app uses no-index metadata, which is not security.

The repository includes a GitHub Pages workflow at `.github/workflows/deploy.yml`; it builds a static export when changes are pushed to `main`. In **Settings → Pages**, set the source to **GitHub Actions**. The resulting Pages site is publicly accessible, so do not deploy sensitive information. For Vercel, use the Next.js framework preset and normal package scripts. For Cloudflare, check its current Next.js runtime/adapter compatibility before deploying. The local npm scripts bind to 127.0.0.1; a container or VPS deployment may need an explicitly configured listener behind private access protection.

See [architecture](docs/ARCHITECTURE.md), [adding pages and resources](docs/ADDING_PAGES.md), and [debugging](docs/DEBUGGING.md).
