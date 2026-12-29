import { ExternalLink, ChevronDown } from "lucide-react";
import type { Resource } from "@/lib/types";
import { BookmarkButton } from "@/components/ui/bookmark-button";
export function ResourceCard({ item }: { item: Resource }) {
  return (
    <article id={item.id} className="panel scroll-mt-24">
      <div className="flex items-start justify-between gap-3">
        <div>
          <span className="tag">{item.category}</span>
          <h2 className="mt-2 text-lg font-semibold">{item.title}</h2>
        </div>
        <BookmarkButton id={"resource:" + item.id} />
      </div>
      <p className="mt-2 text-sm leading-relaxed text-muted">
        {item.description}
      </p>
      <div className="mt-3 flex flex-wrap gap-1.5">
        {item.tags.map((t) => (
          <span
            key={t}
            className="rounded-lg border border-line px-2 py-1 text-xs text-muted"
          >
            {t}
          </span>
        ))}
      </div>
      <details className="group mt-4 border-t border-line pt-3">
        <summary className="flex cursor-pointer list-none items-center justify-between text-sm font-medium text-accent">
          Practical guide{" "}
          <ChevronDown className="size-4 transition group-open:rotate-180" />
        </summary>
        <ol className="mt-3 list-decimal space-y-2 pl-5 text-sm text-muted">
          {item.steps?.map((x) => (
            <li key={x}>{x}</li>
          ))}
        </ol>
        {item.tips?.map((t) => (
          <p key={t} className="mt-3 rounded-lg bg-subtle p-3 text-xs">
            {t}
          </p>
        ))}
      </details>
      {item.url && (
        <a
          className="mt-4 inline-flex items-center gap-1.5 text-sm font-medium text-accent hover:underline"
          href={item.url}
          target="_blank"
          rel="noreferrer"
        >
          Official documentation <ExternalLink className="size-3.5" />
        </a>
      )}
    </article>
  );
}
