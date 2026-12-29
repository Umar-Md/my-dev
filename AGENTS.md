# DevOS contributor guidance

- Keep routes thin; implement features within src/features.
- Keep static reference content in src/data and workspace schema/storage helpers in src/lib.
- Reuse shared components and Tailwind design tokens; test light/dark and responsive layouts.
- Prefer Server Components where browser APIs are unnecessary. Dynamically import costly, optional Client Components.
- No secrets in client code or localStorage. Do not add a database or auth without a clear requirement.
- Run npm run typecheck, npm run lint, npm test and npm run build after changes.
- Run browser regression tests for functionality, navigation and responsive behavior.
