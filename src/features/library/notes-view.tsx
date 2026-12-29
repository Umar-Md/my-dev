"use client";
import { PageHeader } from "@/components/ui/page-header";
import { RecordEditor, type FieldSpec } from "@/components/ui/record-editor";
import { useWorkspace } from "@/lib/workspace-provider";
import { upsert } from "@/lib/records";
import type { Note } from "@/lib/types";
const empty: Note = { id: "", title: "", body: "" };
const fields: FieldSpec<Note>[] = [
  { key: "title", label: "Note title", required: true },
  { key: "body", label: "Content", type: "textarea", required: true },
];
export default function NotesView() {
  const { data, setData } = useWorkspace();
  return (
    <>
      <PageHeader
        title="Personal notes"
        icon="NotebookPen"
        description="Keep useful snippets, ideas and decisions in your own workspace."
      />
      <RecordEditor
        items={data.notes}
        empty={empty}
        fields={fields}
        label="Note"
        searchText={(n) => n.title + " " + n.body}
        onSave={(n) => setData((d) => ({ ...d, notes: upsert(d.notes, n) }))}
        onDelete={(id) =>
          setData((d) => ({ ...d, notes: d.notes.filter((n) => n.id !== id) }))
        }
        render={(n) => (
          <>
            <h2 className="break-words text-lg font-semibold">{n.title}</h2>
            <p className="mt-3 whitespace-pre-wrap break-words text-sm text-muted">
              {n.body}
            </p>
          </>
        )}
      />
    </>
  );
}
