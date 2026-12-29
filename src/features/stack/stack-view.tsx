"use client";
import { PageHeader } from "@/components/ui/page-header";
import { RecordEditor, type FieldSpec } from "@/components/ui/record-editor";
import { CopyButton } from "@/components/ui/copy-button";
import { useWorkspace } from "@/lib/workspace-provider";
import { makeId } from "@/lib/storage";
import { upsert } from "@/lib/records";
import type { Stack } from "@/lib/types";
const empty: Stack = {
  id: "",
  name: "",
  frontend: "Next.js",
  backend: "Next.js Route Handlers",
  database: "SQLite",
  styling: "Tailwind CSS",
  deployment: "Vercel",
};
const fields: FieldSpec<Stack>[] = [
  { key: "name", label: "Stack name", required: true },
  {
    key: "frontend",
    label: "Frontend",
    type: "select",
    options: [
      "Next.js",
      "React + Vite",
      "Vue",
      "Angular",
      "SvelteKit",
      "HTML/CSS",
      "None",
    ],
  },
  {
    key: "backend",
    label: "Backend",
    type: "select",
    options: [
      "Next.js Route Handlers",
      "Express",
      "NestJS",
      "FastAPI",
      "Django",
      "Supabase",
      "None",
    ],
  },
  {
    key: "database",
    label: "Database",
    type: "select",
    options: [
      "SQLite",
      "PostgreSQL",
      "MongoDB",
      "MySQL",
      "Supabase Postgres",
      "Local storage",
      "None",
    ],
  },
  {
    key: "styling",
    label: "Styling",
    type: "select",
    options: [
      "Tailwind CSS",
      "CSS Modules",
      "Plain CSS",
      "shadcn/ui + Tailwind",
      "Material UI",
      "None",
    ],
  },
  {
    key: "deployment",
    label: "Deployment",
    type: "select",
    options: [
      "Vercel",
      "Netlify",
      "Cloudflare",
      "Render",
      "Railway",
      "Docker + VPS",
      "Local only",
    ],
  },
];
const presets: Omit<Stack, "id">[] = [
  {
    name: "Next.js local-first",
    frontend: "Next.js",
    backend: "None",
    database: "Local storage",
    styling: "Tailwind CSS",
    deployment: "Local only",
  },
  {
    name: "MERN",
    frontend: "React + Vite",
    backend: "Express",
    database: "MongoDB",
    styling: "Tailwind CSS",
    deployment: "Docker + VPS",
  },
  {
    name: "React + FastAPI",
    frontend: "React + Vite",
    backend: "FastAPI",
    database: "PostgreSQL",
    styling: "Tailwind CSS",
    deployment: "Docker + VPS",
  },
  {
    name: "Next.js + Supabase",
    frontend: "Next.js",
    backend: "Supabase",
    database: "Supabase Postgres",
    styling: "shadcn/ui + Tailwind",
    deployment: "Vercel",
  },
];
export default function StackView() {
  const { data, setData } = useWorkspace();
  return (
    <>
      <PageHeader
        title="Technology stack builder"
        icon="Layers3"
        description="Create and save preferred stack combinations, or start with a preset."
      />
      <section className="mb-6 grid gap-3 sm:grid-cols-2 xl:grid-cols-4">
        {presets.map((p) => (
          <div key={p.name} className="panel">
            <h2 className="font-semibold">{p.name}</h2>
            <p className="mt-2 text-xs text-muted">
              {p.frontend} · {p.backend} · {p.database}
            </p>
            <button
              className="btn mt-4"
              onClick={() =>
                setData((d) => ({
                  ...d,
                  stacks: [...d.stacks, { ...p, id: makeId() }],
                }))
              }
            >
              Save preset
            </button>
          </div>
        ))}
      </section>
      <RecordEditor
        items={data.stacks}
        empty={empty}
        fields={fields}
        label="Stack"
        searchText={(s) => Object.values(s).join(" ")}
        onSave={(s) => setData((d) => ({ ...d, stacks: upsert(d.stacks, s) }))}
        onDelete={(id) =>
          setData((d) => ({
            ...d,
            stacks: d.stacks.filter((s) => s.id !== id),
          }))
        }
        render={(s) => (
          <>
            <h2 className="break-words text-lg font-semibold">{s.name}</h2>
            <dl className="mt-3 space-y-2 text-sm">
              {[
                ["Frontend", s.frontend],
                ["Backend", s.backend],
                ["Database", s.database],
                ["Styling", s.styling],
                ["Deployment", s.deployment],
              ].map(([k, v]) => (
                <div
                  key={k}
                  className="flex flex-wrap justify-between gap-2 border-b border-line py-1.5"
                >
                  <dt className="text-muted">{k}</dt>
                  <dd className="font-medium">{v}</dd>
                </div>
              ))}
            </dl>
            <p className="my-3 text-xs text-muted">
              Verify runtime and hosting compatibility before deployment.
            </p>
            <CopyButton text={JSON.stringify(s, null, 2)} />
          </>
        )}
      />
    </>
  );
}
