"use client";
import { useState } from "react";
import type { Tool } from "@/lib/types";
import { categories } from "@/data/tools";
import { Field, FormActions } from "@/components/ui/form";
import { makeId, safeLink } from "@/lib/storage";
const blank: Tool = {
  id: "",
  name: "",
  category: categories[0],
  description: "",
  url: "",
  freePlan: "",
  pricing: "",
  limitations: "",
  uses: [],
  alternatives: [],
  pros: [],
  cons: [],
  license: "",
};
type Draft = Omit<Tool, "uses" | "alternatives" | "pros" | "cons"> & {
  uses: string;
  alternatives: string;
  pros: string;
  cons: string;
};
function toDraft(t: Tool): Draft {
  return {
    ...t,
    uses: t.uses.join("\n"),
    alternatives: t.alternatives.join("\n"),
    pros: t.pros.join("\n"),
    cons: t.cons.join("\n"),
  };
}
export function ToolEditor({
  tool,
  onSave,
  onCancel,
}: {
  tool?: Tool;
  onSave: (tool: Tool) => void;
  onCancel: () => void;
}) {
  const [draft, setDraft] = useState<Draft>(toDraft(tool ?? blank)),
    [error, setError] = useState("");
  const update = (key: keyof Draft, value: string) =>
    setDraft((d) => ({ ...d, [key]: value }));
  const split = (v: string) =>
    v
      .split("\n")
      .map((s) => s.trim())
      .filter(Boolean);
  return (
    <form
      className="panel mb-5"
      onSubmit={(e) => {
        e.preventDefault();
        if (!safeLink(draft.url) || !safeLink(draft.pricing)) {
          setError("Enter valid HTTP(S) website and pricing URLs.");
          return;
        }
        onSave({
          ...draft,
          id: draft.id || "custom-" + makeId(),
          uses: split(draft.uses),
          alternatives: split(draft.alternatives),
          pros: split(draft.pros),
          cons: split(draft.cons),
        });
      }}
    >
      <h2 className="mb-4 font-semibold">
        {tool ? "Edit custom tool" : "Add custom tool"}
      </h2>
      <div className="grid gap-4 md:grid-cols-2">
        <Field label="Tool name">
          <input
            className="control"
            required
            value={draft.name}
            onChange={(e) => update("name", e.target.value)}
          />
        </Field>
        <Field label="Category">
          <select
            className="control"
            value={draft.category}
            onChange={(e) => update("category", e.target.value)}
          >
            {categories.map((c) => (
              <option key={c}>{c}</option>
            ))}
          </select>
        </Field>
        <Field label="Official website">
          <input
            type="url"
            className="control"
            required
            value={draft.url}
            onChange={(e) => update("url", e.target.value)}
          />
        </Field>
        <Field label="Pricing / plan URL">
          <input
            type="url"
            className="control"
            required
            value={draft.pricing}
            onChange={(e) => update("pricing", e.target.value)}
          />
        </Field>
        {(
          [
            ["description", "Purpose / description"],
            ["freePlan", "Free plan and pricing notes"],
            ["limitations", "Limitations"],
            ["license", "License and commercial-use notes"],
            ["uses", "Use cases (one per line)"],
            ["alternatives", "Alternatives (one per line)"],
            ["pros", "Advantages (one per line)"],
            ["cons", "Disadvantages (one per line)"],
          ] as const
        ).map(([key, label]) => (
          <Field key={key} label={label}>
            <textarea
              className="control min-h-20"
              value={draft[key]}
              onChange={(e) => update(key, e.target.value)}
            />
          </Field>
        ))}
      </div>
      {error && (
        <p className="mt-3 text-sm text-red-500" role="alert">
          {error}
        </p>
      )}
      <FormActions onCancel={onCancel} />
    </form>
  );
}
