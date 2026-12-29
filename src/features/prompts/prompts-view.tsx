"use client";
import { PageHeader } from "@/components/ui/page-header";
import { RecordEditor, type FieldSpec } from "@/components/ui/record-editor";
import { BookmarkButton } from "@/components/ui/bookmark-button";
import { CopyButton } from "@/components/ui/copy-button";
import { useWorkspace } from "@/lib/workspace-provider";
import { upsert } from "@/lib/records";
import type { Prompt } from "@/lib/types";
const empty: Prompt = {
  id: "",
  title: "",
  category: "Project planning",
  text: "",
};
const fields: FieldSpec<Prompt>[] = [
  { key: "title", label: "Title", required: true },
  {
    key: "category",
    label: "Category",
    type: "select",
    options: [
      "Project planning",
      "UI/UX",
      "Frontend",
      "Backend",
      "Full-stack",
      "Debugging",
      "Code review",
      "Testing",
      "Security",
      "Documentation",
      "Deployment",
      "Other",
    ],
  },
  { key: "text", label: "Prompt", type: "textarea", required: true },
];
export default function PromptsView() {
  const { data, setData } = useWorkspace();
  return (
    <>
      <PageHeader
        title="Prompt library"
        icon="MessageSquareCode"
        description="Organize, edit and copy reusable prompts for ChatGPT, Codex and other development assistants."
      />
      <RecordEditor
        items={data.prompts}
        empty={empty}
        fields={fields}
        label="Prompt"
        searchText={(p) => p.title + " " + p.category + " " + p.text}
        onSave={(p) =>
          setData((d) => ({ ...d, prompts: upsert(d.prompts, p) }))
        }
        onDelete={(id) =>
          setData((d) => ({
            ...d,
            prompts: d.prompts.filter((p) => p.id !== id),
            bookmarks: d.bookmarks.filter((b) => b !== "prompt:" + id),
          }))
        }
        render={(p) => (
          <>
            <span className="tag">{p.category}</span>
            <h2 className="mt-2 break-words text-lg font-semibold">
              {p.title}
            </h2>
            <p className="mt-3 whitespace-pre-wrap break-words text-sm leading-relaxed text-muted">
              {p.text}
            </p>
            <div className="mt-4 flex flex-wrap gap-2">
              <CopyButton text={p.text} />
              <BookmarkButton id={"prompt:" + p.id} />
            </div>
          </>
        )}
      />
    </>
  );
}
