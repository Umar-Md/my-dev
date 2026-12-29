"use client";
import { PageHeader } from "@/components/ui/page-header";
import { CopyButton } from "@/components/ui/copy-button";
import { useWorkspace } from "@/lib/workspace-provider";
import { workflowSteps, verificationGroups } from "@/data/workflows";
export default function WorkflowView() {
  const { data, setData } = useWorkspace();
  const count = verificationGroups
      .flatMap((g) => g.items)
      .filter((i) => data.checks.includes(i)).length,
    total = verificationGroups.flatMap((g) => g.items).length;
  return (
    <>
      <PageHeader
        title="Vibe coding & AI development"
        icon="Sparkles"
        description="A structured, review-driven workflow for turning AI-generated code into dependable applications."
      />
      <h2 className="mb-3 text-lg font-semibold">Development workflow</h2>
      <div className="mb-7 grid gap-3 sm:grid-cols-2 xl:grid-cols-3">
        {workflowSteps.map((s, i) => (
          <div className="panel" key={s.title}>
            <span className="grid size-8 place-items-center rounded-lg bg-accent/10 text-sm font-bold text-accent">
              {i + 1}
            </span>
            <h3 className="mt-3 font-semibold">{s.title}</h3>
            <p className="mt-2 text-sm text-muted">{s.description}</p>
          </div>
        ))}
      </div>
      <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
        <div>
          <h2 className="text-lg font-semibold">Application verification</h2>
          <p className="text-sm text-muted">
            Reusable checklist for the current release.
          </p>
        </div>
        <button
          className="btn"
          onClick={() => {
            if (confirm("Reset the verification checklist?"))
              setData((d) => ({ ...d, checks: [] }));
          }}
        >
          Reset checklist
        </button>
      </div>
      <div className="panel mb-4">
        <div className="flex justify-between text-sm">
          <span className="font-semibold">Verification progress</span>
          <span className="text-muted">
            {count} / {total}
          </span>
        </div>
        <div className="mt-3 h-2.5 overflow-hidden rounded-full bg-subtle">
          <div
            className="h-full rounded-full bg-indigo-600"
            style={{ width: (count / total) * 100 + "%" }}
          />
        </div>
      </div>
      <div className="grid gap-4 md:grid-cols-2">
        {verificationGroups.map((g) => (
          <section className="panel" key={g.title}>
            <h3 className="font-semibold">{g.title}</h3>
            <div className="mt-4 space-y-3">
              {g.items.map((i) => (
                <label className="flex items-start gap-3 text-sm" key={i}>
                  <input
                    className="mt-0.5 size-4 shrink-0 accent-indigo-600"
                    type="checkbox"
                    checked={data.checks.includes(i)}
                    onChange={() =>
                      setData((d) => ({
                        ...d,
                        checks: d.checks.includes(i)
                          ? d.checks.filter((x) => x !== i)
                          : [...d.checks, i],
                      }))
                    }
                  />
                  <span>{i}</span>
                </label>
              ))}
            </div>
          </section>
        ))}
      </div>
      <div className="panel mt-5">
        <h2 className="font-semibold">Reusable project planning template</h2>
        <pre className="mt-3 whitespace-pre-wrap rounded-xl bg-subtle p-4 text-xs">
          {template}
        </pre>
        <div className="mt-3">
          <CopyButton text={template} />
        </div>
      </div>
    </>
  );
}
const template =
  "PROJECT NAME\nProblem and users:\nScope / excluded features:\nAcceptance criteria:\nFrontend / backend / database:\nData model and API contracts:\nRoles and security boundaries:\nFeature modules and milestones:\nTesting strategy:\nDeployment and rollback:\nMonitoring and maintenance:";
