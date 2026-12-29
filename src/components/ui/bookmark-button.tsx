"use client";
import { Bookmark } from "lucide-react";
import { useWorkspace } from "@/lib/workspace-provider";
export function BookmarkButton({ id }: { id: string }) {
  const { data, toggleBookmark } = useWorkspace();
  const active = data.bookmarks.includes(id);
  return (
    <button
      type="button"
      className={`btn !p-2.5 ${active ? "!border-accent/40 !text-accent" : ""}`}
      aria-label={active ? "Remove bookmark" : "Bookmark"}
      aria-pressed={active}
      onClick={() => toggleBookmark(id)}
    >
      <Bookmark className={"size-4 " + (active ? "fill-current" : "")} />
    </button>
  );
}
