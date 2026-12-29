"use client";
import Link from "next/link";
import { PageHeader } from "@/components/ui/page-header";
import { Empty } from "@/components/ui/empty";
import { useWorkspace } from "@/lib/workspace-provider";
import { sections } from "@/data/sections";
import { tools } from "@/data/tools";
import { BookmarkButton } from "@/components/ui/bookmark-button";
export default function BookmarksView() {
  const { data } = useWorkspace();
  const entries = [
    ...sections.flatMap((s) =>
      s.items.map((i) => ({
        id: "resource:" + i.id,
        title: i.title,
        desc: i.description,
        href: "/" + s.slug + "#" + i.id,
      })),
    ),
    ...[...tools, ...data.customTools].map((t) => ({
      id: "tool:" + t.id,
      title: t.name,
      desc: t.description,
      href: "/ai-tools#" + t.id,
    })),
    ...data.prompts.map((p) => ({
      id: "prompt:" + p.id,
      title: p.title,
      desc: p.category,
      href: "/prompts#" + p.id,
    })),
  ].filter((i) => data.bookmarks.includes(i.id));
  return (
    <>
      <PageHeader
        title="Bookmarks"
        icon="Bookmark"
        description="Your saved resources, tools and prompts."
      />
      {entries.length ? (
        <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
          {entries.map((i) => (
            <article key={i.id} className="panel flex items-start gap-3">
              <Link href={i.href} className="min-w-0 flex-1">
                <h2 className="font-semibold hover:text-accent">{i.title}</h2>
                <p className="mt-2 text-sm text-muted">{i.desc}</p>
              </Link>
              <BookmarkButton id={i.id} />
            </article>
          ))}
        </div>
      ) : (
        <Empty
          title="No bookmarks yet"
          description="Use the bookmark icon on a resource, AI tool or prompt."
        />
      )}
    </>
  );
}
