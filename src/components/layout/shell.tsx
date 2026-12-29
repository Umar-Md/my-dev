"use client";
import { useEffect, useState, type ReactNode } from "react";
import dynamic from "next/dynamic";
import { Menu, Search, Sun, Moon, Command } from "lucide-react";
import { Sidebar } from "./sidebar";
import { useWorkspace } from "@/lib/workspace-provider";
const SearchDialog = dynamic(
  () => import("@/components/search/search-dialog"),
  {
    ssr: false,
    loading: () => (
      <div className="fixed inset-0 z-50 grid place-items-center bg-black/40">
        <div className="panel text-sm">Loading search…</div>
      </div>
    ),
  },
);
export function Shell({ children }: { children: ReactNode }) {
  const [menu, setMenu] = useState(false),
    [search, setSearch] = useState(false);
  const { data, setData, storageError } = useWorkspace();
  useEffect(() => {
    const listener = (e: KeyboardEvent) => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        setSearch((s) => !s);
      }
      if (e.key === "Escape") {
        setSearch(false);
        setMenu(false);
      }
    };
    window.addEventListener("keydown", listener);
    return () => window.removeEventListener("keydown", listener);
  }, []);
  return (
    <div className="min-h-screen">
      <div className="fixed inset-y-0 left-0 z-30 hidden lg:block">
        <Sidebar />
      </div>
      {menu && (
        <div className="fixed inset-0 z-40 flex lg:hidden">
          <button
            className="absolute inset-0 bg-black/50"
            aria-label="Close menu"
            onClick={() => setMenu(false)}
          />
          <div className="relative h-full">
            <Sidebar close={() => setMenu(false)} />
          </div>
        </div>
      )}
      <div className="lg:pl-64">
        <header className="sticky top-0 z-20 flex h-16 items-center gap-3 border-b border-line bg-surface/95 px-4 backdrop-blur sm:px-7">
          <button
            className="btn lg:hidden"
            onClick={() => setMenu(true)}
            aria-label="Open navigation"
          >
            <Menu className="size-5" />
          </button>
          <button
            className="flex min-w-0 max-w-lg flex-1 items-center gap-2 rounded-xl border border-line bg-background px-3 py-2.5 text-left text-sm text-muted hover:border-accent/60"
            onClick={() => setSearch(true)}
          >
            <Search className="size-4 shrink-0" />
            <span className="truncate">Search your workspace...</span>
            <span className="ml-auto hidden items-center gap-1 rounded border border-line px-1.5 py-0.5 text-xs sm:flex">
              <Command className="size-3" /> K
            </span>
          </button>
          <div className="ml-auto flex items-center gap-2">
            <button
              className="btn !rounded-full !p-2.5"
              onClick={() =>
                setData((p) => ({
                  ...p,
                  theme: p.theme === "dark" ? "light" : "dark",
                }))
              }
              aria-label="Toggle color theme"
            >
              {data.theme === "dark" ? (
                <Sun className="size-4" />
              ) : (
                <Moon className="size-4" />
              )}
            </button>
            <div
              className="grid size-9 place-items-center rounded-full bg-indigo-600 text-xs font-bold text-white"
              title="Personal workspace"
            >
              ME
            </div>
          </div>
        </header>
        <main id="main" className="mx-auto max-w-[1440px] p-4 sm:p-7 lg:p-9">
          {storageError && (
            <div
              role="alert"
              className="mb-4 rounded-xl border border-red-300 bg-red-50 p-3 text-sm text-red-900"
            >
              {storageError}
            </div>
          )}
          {children}
        </main>
      </div>
      {search && <SearchDialog close={() => setSearch(false)} />}
    </div>
  );
}
