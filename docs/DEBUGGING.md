# Debugging guide

## Debug in this order

1. Reproduce the problem and note the route, action, browser and error message.
2. Check the development terminal for build or server errors.
3. Check browser DevTools Console and Network for client errors.
4. Inspect `src/app/<route>/page.tsx` to identify the feature view.
5. Follow the feature module into its data or storage helpers. Keep the fix within the responsible module.
6. Add a regression test and run typecheck, lint, unit tests and production build.

## Common issues

| Issue                   | Check                                                                              |
| ----------------------- | ---------------------------------------------------------------------------------- |
| Route not found         | Route folder name, `page.tsx`, navigation href, or section slug                    |
| UI doesn't update       | Feature state and `setData` updates; don't mutate arrays in place                  |
| Records missing         | Browser origin/port, local storage, backup file; don't clear data before exporting |
| Tailwind styles missing | Tailwind content paths and `globals.css`; use complete utility class names         |
| API tester fails        | Target URL, browser CORS, permissions, network or timeout                          |
| Invalid backup          | Backup schema version and field types; avoid manually altering it                  |
| Regex timeout           | Simplify nested quantifiers or reduce input size                                   |
| Build fails             | TypeScript and lint output; confirm Node version and run `npm ci`                  |

## Storage debug

The workspace is stored under `developer-os.workspace.v1` in localStorage. Inspect it through DevTools > Application > Local Storage. Make a backup through Settings before editing or clearing browser storage. Local storage is specific to browser origin.

## Performance debug

Run `npm run build`, inspect route sizes and compare before/after changes. Use the browser Network and Performance panels under realistic mobile throttling. Look for unexpectedly large dynamic chunks, unnecessary rerenders, long main-thread tasks, and repeated requests.
