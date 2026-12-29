"use client";
import { PageHeader } from "@/components/ui/page-header";
import { RecordEditor, type FieldSpec } from "@/components/ui/record-editor";
import { useWorkspace } from "@/lib/workspace-provider";
import { safeLink } from "@/lib/storage";
import { upsert } from "@/lib/records";
import type { ErrorNote } from "@/lib/types";
const empty: ErrorNote = {
  id: "",
  title: "",
  error: "",
  rootCause: "",
  solution: "",
  version: "",
  link: "",
  verified: false,
};
const fields: FieldSpec<ErrorNote>[] = [
  { key: "title", label: "Error title", required: true },
  { key: "version", label: "Affected versions / environment" },
  {
    key: "error",
    label: "Error message / reproduction",
    type: "textarea",
    required: true,
  },
  { key: "rootCause", label: "Root cause", type: "textarea" },
  { key: "solution", label: "Solution / verification steps", type: "textarea" },
  { key: "link", label: "Documentation URL", type: "url" },
  { key: "verified", label: "Solution verified", type: "checkbox" },
];
export default function ErrorsView() {
  const { data, setData } = useWorkspace();
  return (
    <>
      <PageHeader
        title="Error & solution library"
        icon="Bug"
        description="Record reproducible errors, root causes, verified fixes and useful documentation."
      />
      <RecordEditor
        items={data.errors}
        empty={empty}
        fields={fields}
        label="Solution"
        searchText={(e) =>
          [e.title, e.error, e.rootCause, e.solution, e.version].join(" ")
        }
        onSave={(e) => setData((d) => ({ ...d, errors: upsert(d.errors, e) }))}
        onDelete={(id) =>
          setData((d) => ({
            ...d,
            errors: d.errors.filter((e) => e.id !== id),
          }))
        }
        render={(e) => (
          <>
            <span className="tag">
              {e.verified ? "Verified" : "Unverified"}
            </span>
            <h2 className="mt-2 break-words text-lg font-semibold">
              {e.title}
            </h2>
            <p className="mt-1 text-xs text-muted">{e.version}</p>
            <pre className="mt-3 whitespace-pre-wrap break-words rounded-xl bg-subtle p-3 text-xs">
              {e.error}
            </pre>
            <p className="mt-3 text-xs font-semibold">Root cause</p>
            <p className="mt-1 whitespace-pre-wrap break-words text-sm text-muted">
              {e.rootCause || "Not confirmed"}
            </p>
            <p className="mt-3 text-xs font-semibold">Solution</p>
            <p className="mt-1 whitespace-pre-wrap break-words text-sm text-muted">
              {e.solution || "Not added"}
            </p>
            {safeLink(e.link) && (
              <a
                className="mt-3 inline-block text-sm text-accent"
                target="_blank"
                rel="noreferrer"
                href={safeLink(e.link)}
              >
                Documentation ↗
              </a>
            )}
          </>
        )}
      />
    </>
  );
}
