"use client";
import { PageHeader } from "@/components/ui/page-header";
import { RecordEditor, type FieldSpec } from "@/components/ui/record-editor";
import { useWorkspace } from "@/lib/workspace-provider";
import { safeLink } from "@/lib/storage";
import { upsert } from "@/lib/records";
import type { Project } from "@/lib/types";
const empty: Project = {
  id: "",
  name: "",
  description: "",
  status: "Planning",
  stack: "",
  repo: "",
  live: "",
  deployment: "",
  pending: "",
  issues: "",
  docs: "",
};
const fields: FieldSpec<Project>[] = [
  { key: "name", label: "Project name", required: true },
  {
    key: "status",
    label: "Status",
    type: "select",
    options: [
      "Planning",
      "In progress",
      "Testing",
      "Deployed",
      "Completed",
      "On hold",
    ],
  },
  { key: "description", label: "Description", type: "textarea" },
  { key: "stack", label: "Technology stack" },
  { key: "repo", label: "GitHub repository URL", type: "url" },
  { key: "live", label: "Live website URL", type: "url" },
  { key: "deployment", label: "Deployment details", type: "textarea" },
  { key: "pending", label: "Pending work", type: "textarea" },
  { key: "issues", label: "Known issues", type: "textarea" },
  { key: "docs", label: "Documentation / delivery notes", type: "textarea" },
];
export default function ProjectsView() {
  const { data, setData } = useWorkspace();
  return (
    <>
      <PageHeader
        title="My projects"
        icon="FolderKanban"
        description="Track application plans, repository links, deployment details and outstanding work."
      />
      <RecordEditor
        items={data.projects}
        empty={empty}
        fields={fields}
        label="Project"
        searchText={(p) => [p.name, p.description, p.stack, p.status].join(" ")}
        onSave={(p) =>
          setData((d) => ({ ...d, projects: upsert(d.projects, p) }))
        }
        onDelete={(id) =>
          setData((d) => ({
            ...d,
            projects: d.projects.filter((p) => p.id !== id),
          }))
        }
        render={(p) => (
          <>
            <span className="tag">{p.status}</span>
            <h2 className="mt-2 break-words text-lg font-semibold">{p.name}</h2>
            <p className="mt-2 whitespace-pre-wrap break-words text-sm text-muted">
              {p.description}
            </p>
            <p className="mt-3 text-sm font-medium">
              {p.stack || "Stack not set"}
            </p>
            <div className="mt-3 flex flex-wrap gap-2">
              {safeLink(p.repo) && (
                <a
                  href={safeLink(p.repo)}
                  className="btn"
                  target="_blank"
                  rel="noreferrer"
                >
                  Repository ↗
                </a>
              )}
              {safeLink(p.live) && (
                <a
                  href={safeLink(p.live)}
                  className="btn"
                  target="_blank"
                  rel="noreferrer"
                >
                  Live site ↗
                </a>
              )}
            </div>
            <details className="mt-4 border-t border-line pt-3">
              <summary className="cursor-pointer text-sm font-medium text-accent">
                Project details
              </summary>
              {[
                ["Deployment", p.deployment],
                ["Pending work", p.pending],
                ["Known issues", p.issues],
                ["Documentation", p.docs],
              ].map(([key, val]) => (
                <div key={key} className="mt-3">
                  <p className="text-xs font-semibold">{key}</p>
                  <p className="mt-1 whitespace-pre-wrap break-words text-sm text-muted">
                    {val || "Not added"}
                  </p>
                </div>
              ))}
            </details>
          </>
        )}
      />
    </>
  );
}
