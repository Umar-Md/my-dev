# Architecture and separation of responsibilities

## Route layer

Route files under `src/app` define URLs, metadata and page-level loading/error handling. Keep them small: import and render the relevant feature view. Existing content-only reference pages use the shared `[section]` route and `src/data/sections.ts`.

## Feature layer

Each area in `src/features` owns its UI and workflow. Put feature-specific components, hooks, validation, and service functions in that folder as it grows. Avoid importing internals from unrelated features. Shared components are in `src/components/ui`.

## Data layer

Static reference content is stored as typed data modules in `src/data`. It is independent of UI code. Add or correct tool entries in `tools.ts`, prompts in `prompts.ts`, resources in `sections.ts`, learning tracks and verification checklists in `workflows.ts`, and terminal references in `commands.ts`.

Personal state is separate. `src/lib/types.ts` defines the schema. `storage.ts` defines the versioned backup/storage format and validation. `workspace-provider.tsx` centralizes state and persistence. All feature writes go through `setData`; no feature manipulates localStorage directly.

## Future backend upgrade

Only implement this if you need multi-device sync or remote access:

1. Introduce repository interfaces for editable records.
2. Add SQLite for single-user local storage or PostgreSQL for hosted multi-device access.
3. Put database queries in server-only modules; validate inputs at the boundary.
4. Add authentication and server-side ownership/authorization.
5. Design migrations from workspace version 1 and test backup recovery.
6. Keep feature UI contracts stable.

Do not expose personal local storage or secrets by embedding them in static reference files. Never put private credentials in client-side environment variables.

## Choosing Server vs Client Components

Server Components: route wrappers, static content and data fetching that does not require browser APIs.
Client Components: state, form interaction, local storage, browser APIs and copy buttons. Heavy client features should use `next/dynamic` when suitable. Avoid making the complete application client-only.
