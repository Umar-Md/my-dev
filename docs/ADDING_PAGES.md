# Add pages without changing core functionality

## Option A: new reference hub

1. Open `src/data/sections.ts`.
2. Add a new section with a unique slug and resources whose IDs are globally unique.
3. Add a navigation entry in `src/lib/navigation.ts`.
4. The dynamic `src/app/[section]/page.tsx` automatically builds that route; global search and bookmarking include the resources automatically.

## Option B: a custom functional page

For example, add a "System Design" feature with its own route.

Create `src/features/system-design/system-design-view.tsx`:

```tsx
import { PageHeader } from "@/components/ui/page-header";

export default function SystemDesignView() {
  return (
    <>
      <PageHeader
        icon="Boxes"
        title="System design"
        description="Explore architecture patterns."
      />
      <section className="panel">
        <h2 className="font-semibold">Design patterns</h2>
      </section>
    </>
  );
}
```

Create `src/app/system-design/page.tsx`:

```tsx
import View from "@/features/system-design/system-design-view";

export const metadata = { title: "System Design" };
export default function Page() {
  return <View />;
}
```

Add the entry in `src/lib/navigation.ts`:

```ts
{ label: "System design", href: "/system-design", icon: "Boxes" }
```

For new icons, import and register a Lucide React component in `src/components/ui/icon.tsx`. For feature search results, extend the on-demand search index in `src/components/search/search-dialog.tsx`.

## Add an AI tool

Use the Add tool button for personal entries, or extend the `tools` array in `src/data/tools.ts`. Keep its ID unique. Set category, description, official URLs, known plan/limitation information, purpose, alternatives, pros, cons and license notes. Use the existing entries as examples. Do not assume a tool's plan or commercial-use permission without checking its current terms.

Add corresponding alternative comparisons to `alternativePairs`. If you add a persistent personal-data field, update `Workspace`, initial state and backup parsing, then write a migration or bump the schema version.

## Feature checklist

- Keep route, view, reusable logic, data/types and tests in their designated files.
- Add loading, error, empty and keyboard-accessible states.
- Verify mobile and desktop.
- Run typecheck, lint, tests and build.
