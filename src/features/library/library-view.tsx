"use client";
import { useMemo, useState } from "react";
import { Search } from "lucide-react";
import type { Section } from "@/lib/types";
import { PageHeader } from "@/components/ui/page-header";
import { ResourceCard } from "./resource-card";
import { Empty } from "@/components/ui/empty";
export function LibraryView({ section }: { section: Section }) {
  const [category, setCategory] = useState("All"),
    [query, setQuery] = useState("");
  const categories = ["All", ...new Set(section.items.map((i) => i.category))];
  const filtered = useMemo(
    () =>
      section.items.filter(
        (i) =>
          (category === "All" || category === i.category) &&
          [i.title, i.description, ...i.tags]
            .join(" ")
            .toLowerCase()
            .includes(query.toLowerCase()),
      ),
    [section, category, query],
  );
  return (
    <>
      <PageHeader
        title={section.title}
        description={section.description}
        icon={section.icon}
      />
      <div className="mb-5 flex flex-wrap items-center gap-3">
        <div className="relative w-full sm:max-w-xs">
          <Search className="absolute left-3 top-3 size-4 text-muted" />
          <input
            className="control pl-9"
            placeholder="Filter resources..."
            aria-label="Filter resources"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
          />
        </div>
        <div className="flex flex-wrap gap-2">
          {categories.map((c) => (
            <button
              key={c}
              onClick={() => setCategory(c)}
              className={category === c ? "btn-primary" : "btn"}
            >
              {c}
            </button>
          ))}
        </div>
      </div>
      <p className="mb-3 text-xs text-muted">{filtered.length} resources</p>
      {filtered.length ? (
        <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
          {filtered.map((item) => (
            <ResourceCard key={item.id} item={item} />
          ))}
        </div>
      ) : (
        <Empty
          title="No matching resources"
          description="Try another search or category."
        />
      )}
    </>
  );
}
