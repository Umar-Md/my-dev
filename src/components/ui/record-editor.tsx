"use client";
import { useState, type ReactNode } from "react";
import { Plus, Pencil, Trash2 } from "lucide-react";
import { Field, FormActions } from "./form";
import { Empty } from "./empty";
type Model = { id: string };
export type FieldSpec<T> = {
  key: Exclude<keyof T, "id">;
  label: string;
  type?: "text" | "textarea" | "select" | "checkbox" | "url";
  options?: string[];
  required?: boolean;
};
export function RecordEditor<T extends Model>({
  items,
  empty,
  fields,
  onSave,
  onDelete,
  render,
  label,
  searchText,
  initialOpen = false,
}: {
  items: T[];
  empty: T;
  fields: FieldSpec<T>[];
  onSave: (item: T) => void;
  onDelete: (id: string) => void;
  render: (item: T) => ReactNode;
  label: string;
  searchText: (item: T) => string;
  initialOpen?: boolean;
}) {
  const [draft, setDraft] = useState<T | null>(initialOpen ? empty : null),
    [q, setQ] = useState("");
  const visible = items.filter((i) =>
    searchText(i).toLowerCase().includes(q.toLowerCase()),
  );
  const update = (key: keyof T, value: string | boolean) =>
    setDraft((p) => (p ? { ...p, [key]: value } : p));
  return (
    <>
      <div className="mb-5 flex flex-wrap gap-3">
        <input
          className="control flex-1 min-w-44"
          placeholder={"Search " + label.toLowerCase() + "s..."}
          aria-label={"Search " + label.toLowerCase() + "s"}
          value={q}
          onChange={(e) => setQ(e.target.value)}
        />
        <button className="btn-primary" onClick={() => setDraft({ ...empty })}>
          <Plus className="size-4" /> Add {label.toLowerCase()}
        </button>
      </div>
      {draft && (
        <form
          className="panel mb-5"
          onSubmit={(e) => {
            e.preventDefault();
            onSave(draft);
            setDraft(null);
          }}
        >
          <h2 className="mb-4 font-semibold">
            {draft.id ? "Edit" : "New"} {label.toLowerCase()}
          </h2>
          <div className="grid gap-4 md:grid-cols-2">
            {fields.map((f) => (
              <div
                className={f.type === "textarea" ? "md:col-span-2" : ""}
                key={String(f.key)}
              >
                <Field label={f.label}>
                  {f.type === "textarea" ? (
                    <textarea
                      className="control min-h-24"
                      value={String(draft[f.key] ?? "")}
                      required={f.required}
                      onChange={(e) => update(f.key, e.target.value)}
                    />
                  ) : f.type === "select" ? (
                    <select
                      className="control"
                      value={String(draft[f.key] ?? "")}
                      onChange={(e) => update(f.key, e.target.value)}
                    >
                      {f.options?.map((o) => (
                        <option key={o}>{o}</option>
                      ))}
                    </select>
                  ) : f.type === "checkbox" ? (
                    <input
                      type="checkbox"
                      className="size-4 accent-indigo-600"
                      checked={Boolean(draft[f.key])}
                      onChange={(e) => update(f.key, e.target.checked)}
                    />
                  ) : (
                    <input
                      className="control"
                      type={f.type || "text"}
                      value={String(draft[f.key] ?? "")}
                      required={f.required}
                      onChange={(e) => update(f.key, e.target.value)}
                    />
                  )}
                </Field>
              </div>
            ))}
          </div>
          <FormActions onCancel={() => setDraft(null)} />
        </form>
      )}
      {visible.length ? (
        <div className="grid gap-4 md:grid-cols-2">
          {visible.map((i) => (
            <article key={i.id} id={i.id} className="panel scroll-mt-24">
              <div className="flex items-start gap-2">
                <div className="min-w-0 flex-1">{render(i)}</div>
                <button
                  type="button"
                  className="btn !p-2"
                  aria-label={"Edit " + label}
                  onClick={() => {
                    setDraft({ ...i });
                    window.scrollTo({ top: 0, behavior: "smooth" });
                  }}
                >
                  <Pencil className="size-4" />
                </button>
                <button
                  className="btn !p-2 !text-red-500"
                  aria-label={"Delete " + label}
                  onClick={() => {
                    if (confirm("Delete this " + label.toLowerCase() + "?"))
                      onDelete(i.id);
                  }}
                >
                  <Trash2 className="size-4" />
                </button>
              </div>
            </article>
          ))}
        </div>
      ) : (
        <Empty
          title={
            q ? "No matching items" : "No " + label.toLowerCase() + "s yet"
          }
          description={
            q ? "Try a different search." : "Create one using the button above."
          }
        />
      )}
    </>
  );
}
