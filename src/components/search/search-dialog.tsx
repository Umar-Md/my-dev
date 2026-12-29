"use client";
import { useState, useMemo, useEffect, useRef } from "react";
import { useRouter } from "next/navigation";
import { Search, ArrowRight, X } from "lucide-react";
import Fuse from "fuse.js";
import { navigation } from "@/lib/navigation";
import { sections } from "@/data/sections";
import { tools, alternativePairs } from "@/data/tools";
import { learningTracks, workflowSteps } from "@/data/workflows";
import { commands } from "@/data/commands";
import { useWorkspace } from "@/lib/workspace-provider";
type Entry = {
  id: string;
  title: string;
  description: string;
  path: string;
  kind: string;
};
export default function SearchDialog({ close }: { close: () => void }) {
  const { data } = useWorkspace();
  const [query, setQuery] = useState("");
  const router = useRouter();
  const input = useRef<HTMLInputElement>(null);
  useEffect(() => {
    input.current?.focus();
  }, []);
  const entries = useMemo<Entry[]>(
    () => [
      ...navigation.flatMap((g) =>
        g.items.map((i) => ({
          id: i.href,
          title: i.label,
          description: g.label,
          path: i.href,
          kind: "Page",
        })),
      ),
      ...sections.flatMap((s) =>
        s.items.map((i) => ({
          id: i.id,
          title: i.title,
          description: i.description + " " + i.tags.join(" "),
          path: "/" + s.slug + "#" + i.id,
          kind: s.title,
        })),
      ),
      ...[...tools, ...data.customTools].map((t) => ({
        id: t.id,
        title: t.name,
        description: t.description,
        path: "/ai-tools#" + t.id,
        kind: "AI tool",
      })),
      ...data.prompts.map((i) => ({
        id: i.id,
        title: i.title,
        description: i.text,
        path: "/prompts#" + i.id,
        kind: "Prompt",
      })),
      ...data.projects.map((i) => ({
        id: i.id,
        title: i.name,
        description: i.description + " " + i.stack,
        path: "/projects#" + i.id,
        kind: "Project",
      })),
      ...data.errors.map((i) => ({
        id: i.id,
        title: i.title,
        description: i.error + " " + i.solution,
        path: "/errors#" + i.id,
        kind: "Error",
      })),
      ...alternativePairs.map((i) => ({
        id: i.free,
        title: i.free,
        description: "Alternative to " + i.paid + " " + i.features,
        path: "/alternatives",
        kind: "Free alternative",
      })),
      ...data.stacks.map((i) => ({
        id: i.id,
        title: i.name,
        description: [
          i.frontend,
          i.backend,
          i.database,
          i.styling,
          i.deployment,
        ].join(" "),
        path: "/stack-builder#" + i.id,
        kind: "Saved stack",
      })),
      ...learningTracks.flatMap((t) =>
        t.topics.map((topic) => ({
          id: t.title + ":" + topic,
          title: topic,
          description: t.title,
          path: "/learning",
          kind: "Learning topic",
        })),
      ),
      ...workflowSteps.map((i) => ({
        id: i.title,
        title: i.title,
        description: i.description,
        path: "/vibe-coding",
        kind: "Workflow",
      })),
      ...commands.flatMap((g) =>
        g.items.map(([cmd, desc]) => ({
          id: g.category + cmd,
          title: cmd,
          description: desc,
          path: "/utilities",
          kind: "Command",
        })),
      ),
      ...data.notes.map((i) => ({
        id: i.id,
        title: i.title,
        description: i.body,
        path: "/notes#" + i.id,
        kind: "Note",
      })),
    ],
    [data],
  );
  const fuse = useMemo(
    () =>
      new Fuse(entries, {
        keys: ["title", "description", "kind"],
        threshold: 0.35,
      }),
    [entries],
  );
  const results = query.trim()
    ? fuse.search(query.trim(), { limit: 20 }).map((x) => x.item)
    : entries.slice(0, 10);
  function go(path: string) {
    router.push(path);
    close();
  }
  return (
    <div
      className="fixed inset-0 z-50 flex items-start justify-center bg-black/50 p-4 pt-[10vh]"
      onMouseDown={(e) => {
        if (e.target === e.currentTarget) close();
      }}
    >
      <section
        role="dialog"
        aria-modal="true"
        aria-label="Search workspace"
        className="w-full max-w-2xl overflow-hidden rounded-2xl border border-line bg-surface shadow-2xl"
      >
        <div className="flex items-center gap-3 border-b border-line px-4 py-4">
          <Search className="size-5 text-muted" />
          <input
            ref={input}
            className="min-w-0 flex-1 bg-transparent outline-none"
            value={query}
            placeholder="Search technologies, projects, prompts..."
            onChange={(e) => setQuery(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === "Enter" && results[0]) go(results[0].path);
            }}
          />
          <button
            className="btn !p-2"
            onClick={close}
            aria-label="Close search"
          >
            <X className="size-4" />
          </button>
        </div>
        <div className="max-h-[60vh] overflow-y-auto p-2">
          {results.length ? (
            results.map((r) => (
              <button
                key={r.kind + ":" + r.id}
                className="flex w-full items-center gap-3 rounded-xl p-3 text-left hover:bg-subtle"
                onClick={() => go(r.path)}
              >
                <div className="min-w-0 flex-1">
                  <p className="truncate font-medium">{r.title}</p>
                  <p className="truncate text-xs text-muted">
                    {r.kind} · {r.description}
                  </p>
                </div>
                <ArrowRight className="size-4 shrink-0 text-muted" />
              </button>
            ))
          ) : (
            <p className="p-6 text-center text-sm text-muted">
              No matching results.
            </p>
          )}
        </div>
      </section>
    </div>
  );
}
