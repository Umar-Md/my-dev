"use client";
import { useState } from "react";
import { ExternalLink, Search, Plus, Pencil, Trash2 } from "lucide-react";
import { tools, categories, alternativePairs } from "@/data/tools";
import { PageHeader } from "@/components/ui/page-header";
import { BookmarkButton } from "@/components/ui/bookmark-button";
import { Empty } from "@/components/ui/empty";
import type { Tool } from "@/lib/types";
import { useWorkspace } from "@/lib/workspace-provider";
import { safeLink } from "@/lib/storage";
import { upsert } from "@/lib/records";
import { ToolEditor } from "./tool-editor";
export function ToolCard({
  tool: t,
  selected,
  onCompare,
  onEdit,
  onDelete,
}: {
  tool: Tool;
  selected?: boolean;
  onCompare?: () => void;
  onEdit?: () => void;
  onDelete?: () => void;
}) {
  return (
    <article className="panel scroll-mt-24" id={t.id}>
      <div className="flex items-start justify-between gap-3">
        <div>
          <span className="tag">{t.category}</span>
          <h2 className="mt-2 text-lg font-semibold">{t.name}</h2>
        </div>
        <BookmarkButton id={"tool:" + t.id} />
      </div>
      <p className="mt-2 text-sm text-muted">{t.description}</p>
      <div className="mt-3 flex flex-wrap gap-1.5">
        {t.uses.map((u) => (
          <span key={u} className="tag">
            {u}
          </span>
        ))}
      </div>
      <details className="mt-4 border-t border-line pt-3">
        <summary className="cursor-pointer text-sm font-medium text-accent">
          Plans, limits & alternatives
        </summary>
        <dl className="mt-3 space-y-2 text-sm">
          <dt className="font-medium">Free access</dt>
          <dd className="text-muted">{t.freePlan}</dd>
          <dt className="font-medium">Limitations</dt>
          <dd className="text-muted">{t.limitations}</dd>
          <dt className="font-medium">Alternatives</dt>
          <dd className="text-muted">{t.alternatives.join(", ")}</dd>
          <dt className="font-medium">Advantages</dt>
          <dd className="text-muted">{t.pros.join(" · ")}</dd>
          <dt className="font-medium">Disadvantages</dt>
          <dd className="text-muted">{t.cons.join(" · ")}</dd>
          <dt className="font-medium">License</dt>
          <dd className="text-muted">{t.license}</dd>
        </dl>
        <a
          className="mt-3 inline-block text-sm text-accent hover:underline"
          href={safeLink(t.pricing)}
          target="_blank"
          rel="noreferrer"
        >
          Current pricing / plans ↗
        </a>
      </details>
      <div className="mt-4 flex flex-wrap gap-2">
        <a
          className="btn"
          href={safeLink(t.url)}
          target="_blank"
          rel="noreferrer"
        >
          Website <ExternalLink className="size-3.5" />
        </a>
        {onEdit && (
          <button
            className="btn !p-2"
            aria-label="Edit custom tool"
            onClick={onEdit}
          >
            <Pencil className="size-4" />
          </button>
        )}
        {onDelete && (
          <button
            className="btn !p-2 !text-red-500"
            aria-label="Delete custom tool"
            onClick={onDelete}
          >
            <Trash2 className="size-4" />
          </button>
        )}
        {onCompare && (
          <button
            className={selected ? "btn-primary" : "btn"}
            onClick={onCompare}
          >
            {selected ? "Selected" : "Compare"}
          </button>
        )}
      </div>
    </article>
  );
}
export function ToolsView() {
  const [category, setCategory] = useState("All"),
    [query, setQuery] = useState(""),
    [chosen, setChosen] = useState<string[]>([]);
  const [editing, setEditing] = useState<Tool | null>(null),
    [showEditor, setShowEditor] = useState(false);
  const { data, setData } = useWorkspace();
  const allTools = [...tools, ...data.customTools];
  const filtered = allTools.filter(
    (t) =>
      (category === "All" || t.category === category) &&
      [t.name, t.description, ...t.uses]
        .join(" ")
        .toLowerCase()
        .includes(query.toLowerCase()),
  );
  const compare = allTools.filter((t) => chosen.includes(t.id));
  return (
    <>
      <PageHeader
        title="AI tools directory"
        description="Discover AI resources, review practical trade-offs and compare up to three tools."
        icon="Bot"
        action={
          <button
            className="btn-primary"
            onClick={() => {
              setEditing(null);
              setShowEditor(true);
            }}
          >
            <Plus className="size-4" /> Add tool
          </button>
        }
      />
      {showEditor && (
        <ToolEditor
          key={editing?.id || "new"}
          tool={editing ?? undefined}
          onSave={(t) => {
            setData((d) => ({ ...d, customTools: upsert(d.customTools, t) }));
            setShowEditor(false);
          }}
          onCancel={() => setShowEditor(false)}
        />
      )}
      <div className="mb-4 rounded-xl border border-line bg-subtle p-3 text-sm text-muted">
        Provider pricing and free-plan limits change. Official links are
        provided; verify exact current terms before using a tool commercially.
      </div>
      <div className="mb-5 flex flex-wrap gap-3">
        <div className="relative flex-1 min-w-48">
          <Search className="absolute left-3 top-3 size-4 text-muted" />
          <input
            className="control pl-9"
            aria-label="Search tools"
            placeholder="Search tools..."
            value={query}
            onChange={(e) => setQuery(e.target.value)}
          />
        </div>
        <select
          className="control sm:w-60"
          aria-label="Category"
          value={category}
          onChange={(e) => setCategory(e.target.value)}
        >
          {["All", ...categories].map((c) => (
            <option key={c}>{c}</option>
          ))}
        </select>
      </div>
      {chosen.length > 0 && (
        <section className="panel mb-5">
          <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
            <h2 className="font-semibold">
              Tool comparison ({chosen.length}/3)
            </h2>
            <button className="btn" onClick={() => setChosen([])}>
              Clear selection
            </button>
          </div>
          {chosen.length === 3 && (
            <p className="mb-2 text-xs text-muted">
              Remove a selected tool to compare another.
            </p>
          )}
          <div className="overflow-x-auto">
            <table className="w-full min-w-96 text-left text-sm">
              <thead>
                <tr>
                  <th className="p-2">Feature</th>
                  {compare.map((t) => (
                    <th key={t.id} className="p-2">
                      {t.name}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {[
                  ["Free access", "freePlan"],
                  ["Limitations", "limitations"],
                  ["License", "license"],
                  ["Advantages", "pros"],
                  ["Disadvantages", "cons"],
                  ["Alternatives", "alternatives"],
                ].map(([label, key]) => (
                  <tr key={key} className="border-t border-line">
                    <th className="p-2 align-top font-medium">{label}</th>
                    {compare.map((t) => (
                      <td key={t.id} className="p-2 align-top text-muted">
                        {Array.isArray(t[key as keyof Tool])
                          ? (t[key as keyof Tool] as string[]).join(" · ")
                          : String(t[key as keyof Tool])}
                      </td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>
      )}
      {filtered.length ? (
        <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
          {filtered.map((t) => (
            <ToolCard
              key={t.id}
              tool={t}
              onEdit={
                t.id.startsWith("custom-")
                  ? () => {
                      setEditing(t);
                      setShowEditor(true);
                      window.scrollTo({ top: 0, behavior: "smooth" });
                    }
                  : undefined
              }
              onDelete={
                t.id.startsWith("custom-")
                  ? () => {
                      if (confirm("Delete this custom tool?")) {
                        setData((d) => ({
                          ...d,
                          customTools: d.customTools.filter(
                            (i) => i.id !== t.id,
                          ),
                          bookmarks: d.bookmarks.filter(
                            (b) => b !== "tool:" + t.id,
                          ),
                        }));
                        setChosen((p) => p.filter((i) => i !== t.id));
                      }
                    }
                  : undefined
              }
              selected={chosen.includes(t.id)}
              onCompare={() =>
                setChosen((p) =>
                  p.includes(t.id)
                    ? p.filter((x) => x !== t.id)
                    : p.length < 3
                      ? [...p, t.id]
                      : p,
                )
              }
            />
          ))}
        </div>
      ) : (
        <Empty title="No matching tools" />
      )}
    </>
  );
}
export function AlternativesView() {
  const [q, setQ] = useState("");
  return (
    <>
      <PageHeader
        title="Free tools & alternatives"
        icon="GitCompareArrows"
        description="Find open-source and low-cost substitutes. Free software may still require hosting or setup costs."
      />
      <input
        className="control mb-5 max-w-md"
        aria-label="Search alternatives"
        placeholder="Search paid or alternative tools..."
        value={q}
        onChange={(e) => setQ(e.target.value)}
      />
      <div className="grid gap-4 md:grid-cols-2">
        {alternativePairs
          .filter((p) =>
            Object.values(p).join(" ").toLowerCase().includes(q.toLowerCase()),
          )
          .map((p) => (
            <article key={p.paid} className="panel">
              <p className="text-xs text-muted">Alternative to {p.paid}</p>
              <h2 className="mt-1 text-lg font-semibold">{p.free}</h2>
              <p className="mt-2 text-sm text-muted">{p.features}</p>
              <dl className="mt-3 space-y-2 text-sm">
                <dt className="font-medium">Setup</dt>
                <dd className="text-muted">{p.setup}</dd>
                <dt className="font-medium">Limits & cost</dt>
                <dd className="text-muted">{p.limits}</dd>
                <dt className="font-medium">Commercial use</dt>
                <dd className="text-muted">{p.commercial}</dd>
              </dl>
              <a
                className="btn mt-4"
                href={p.url}
                target="_blank"
                rel="noreferrer"
              >
                Official website <ExternalLink className="size-3.5" />
              </a>
            </article>
          ))}
      </div>
    </>
  );
}
