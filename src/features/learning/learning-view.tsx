"use client";
import { PageHeader } from "@/components/ui/page-header";
import { useWorkspace } from "@/lib/workspace-provider";
import { learningTracks } from "@/data/workflows";
export default function LearningView() {
  const { data, setData } = useWorkspace();
  const total = learningTracks.reduce((n, t) => n + t.topics.length, 0),
    done = learningTracks
      .flatMap((t) => t.topics.map((topic) => t.title + ":" + topic))
      .filter((i) => data.learning.includes(i)).length;
  return (
    <>
      <PageHeader
        title="Learning & knowledge base"
        icon="GraduationCap"
        description="Study development topics and track your progress at your own pace."
      />
      <div className="panel mb-5">
        <div className="flex justify-between text-sm">
          <span className="font-semibold">Overall progress</span>
          <span className="text-muted">
            {done} / {total} topics
          </span>
        </div>
        <div className="mt-3 h-2.5 overflow-hidden rounded-full bg-subtle">
          <div
            className="h-full rounded-full bg-indigo-600 transition-all"
            style={{ width: (done / total) * 100 + "%" }}
          />
        </div>
      </div>
      <div className="grid gap-4 md:grid-cols-2">
        {learningTracks.map((t) => (
          <section key={t.title} className="panel">
            <h2 className="font-semibold">{t.title}</h2>
            <div className="my-4 space-y-3">
              {t.topics.map((topic) => {
                const id = t.title + ":" + topic;
                return (
                  <label key={id} className="flex items-start gap-3 text-sm">
                    <input
                      className="mt-0.5 size-4 accent-indigo-600"
                      type="checkbox"
                      checked={data.learning.includes(id)}
                      onChange={() =>
                        setData((d) => ({
                          ...d,
                          learning: d.learning.includes(id)
                            ? d.learning.filter((x) => x !== id)
                            : [...d.learning, id],
                        }))
                      }
                    />
                    <span
                      className={
                        data.learning.includes(id)
                          ? "text-muted line-through"
                          : ""
                      }
                    >
                      {topic}
                    </span>
                  </label>
                );
              })}
            </div>
            <a
              className="text-sm font-medium text-accent hover:underline"
              href={t.url}
              target="_blank"
              rel="noreferrer"
            >
              Learning resource ↗
            </a>
          </section>
        ))}
      </div>
    </>
  );
}
