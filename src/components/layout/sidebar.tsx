"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Code2, X } from "lucide-react";
import { navigation } from "@/lib/navigation";
import { Icon } from "@/components/ui/icon";
export function Sidebar({ close }: { close?: () => void }) {
  const pathname = usePathname();
  return (
    <aside className="flex h-full w-64 flex-col border-r border-line bg-surface">
      <div className="flex items-center justify-between border-b border-line px-5 py-5">
        <Link href="/" onClick={close} className="flex items-center gap-3">
          <div className="flex size-10 items-center justify-center rounded-xl bg-indigo-600 text-white">
            <Code2 className="size-6" />
          </div>
          <div>
            <div className="font-bold tracking-tight">DevOS</div>
            <div className="text-xs text-muted">Personal workspace</div>
          </div>
        </Link>
        {close && (
          <button
            onClick={close}
            className="btn !p-2 lg:hidden"
            aria-label="Close navigation"
          >
            <X className="size-4" />
          </button>
        )}
      </div>
      <nav
        className="flex-1 overflow-y-auto px-3 py-4"
        aria-label="Main navigation"
      >
        {navigation.map((group) => (
          <div key={group.label} className="mb-5">
            <p className="mb-2 px-3 text-[11px] font-semibold uppercase tracking-wider text-muted">
              {group.label}
            </p>
            <div className="space-y-1">
              {group.items.map((item) => {
                const active = pathname === item.href;
                return (
                  <Link
                    key={item.href}
                    href={item.href}
                    prefetch={false}
                    onClick={close}
                    aria-current={active ? "page" : undefined}
                    className={`flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm transition ${active ? "bg-accent/10 font-semibold text-accent" : "text-muted hover:bg-subtle hover:text-ink"}`}
                  >
                    <Icon name={item.icon} />
                    {item.label}
                  </Link>
                );
              })}
            </div>
          </div>
        ))}
      </nav>
      <div className="border-t border-line p-4">
        <div className="flex items-center gap-2 text-xs text-muted">
          <span className="size-2 rounded-full bg-emerald-500" /> Local
          workspace
        </div>
        <p className="mt-1 text-[11px] text-muted">
          Data stays in this browser.
        </p>
      </div>
    </aside>
  );
}
