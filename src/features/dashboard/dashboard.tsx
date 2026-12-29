"use client";
import Link from "next/link";
import {
  ArrowRight,
  ArrowUpRight,
  Bookmark,
  CheckCircle2,
  FolderKanban,
  Layers3,
  Plus,
  Sparkles,
} from "lucide-react";
import { useWorkspace } from "@/lib/workspace-provider";
import { Icon } from "@/components/ui/icon";
const cards = [
  {
    title: "Frontend",
    desc: "Frameworks, UI and browser architecture",
    href: "/frontend",
    icon: "Monitor",
    color: "bg-blue-500/10 text-blue-500",
  },
  {
    title: "Backend",
    desc: "APIs, databases and server architecture",
    href: "/backend",
    icon: "Server",
    color: "bg-emerald-500/10 text-emerald-500",
  },
  {
    title: "Full-stack",
    desc: "Patterns for building complete products",
    href: "/full-stack",
    icon: "Boxes",
    color: "bg-orange-500/10 text-orange-500",
  },
  {
    title: "AI tools",
    desc: "Discover and compare development tools",
    href: "/ai-tools",
    icon: "Bot",
    color: "bg-purple-500/10 text-purple-500",
  },
  {
    title: "Deployment",
    desc: "Shipping and production infrastructure",
    href: "/deployment",
    icon: "Rocket",
    color: "bg-cyan-500/10 text-cyan-500",
  },
  {
    title: "Prompt library",
    desc: "Reusable development and review prompts",
    href: "/prompts",
    icon: "MessageSquareCode",
    color: "bg-pink-500/10 text-pink-500",
  },
];
export default function Dashboard() {
  const { data, ready } = useWorkspace();
  const stats = [
    {
      label: "Active projects",
      value: data.projects.filter((p) => p.status !== "Completed").length,
      icon: FolderKanban,
      href: "/projects",
    },
    {
      label: "Bookmarks",
      value: data.bookmarks.length,
      icon: Bookmark,
      href: "/bookmarks",
    },
    {
      label: "Saved stacks",
      value: data.stacks.length,
      icon: Layers3,
      href: "/stack-builder",
    },
    {
      label: "Learning topics done",
      value: data.learning.length,
      icon: CheckCircle2,
      href: "/learning",
    },
  ];
  return (
    <div className="space-y-7">
      <header>
        <div className="mb-2 flex items-center gap-2 text-sm font-medium text-accent">
          <span className="size-2 rounded-full bg-emerald-500" /> Your
          development workspace
        </div>
        <h1 className="text-3xl font-bold tracking-tight sm:text-4xl">
          Developer OS
        </h1>
        <p className="mt-2 text-sm text-muted sm:text-base">
          Research, plan, build and ship software from one place.
        </p>
      </header>
      <section className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-slate-950 via-indigo-950 to-indigo-700 p-6 text-white sm:p-8">
        <div className="absolute -right-16 -top-24 size-80 rounded-full border border-white/15 bg-white/5" />
        <div className="absolute -right-2 -top-8 size-56 rounded-full border border-white/10" />
        <div className="relative max-w-2xl">
          <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-3 py-1 text-xs">
            <Sparkles className="size-3.5" /> Build with confidence
          </div>
          <h2 className="max-w-lg text-2xl font-bold leading-tight sm:text-3xl">
            Turn your next idea into a production-ready application.
          </h2>
          <p className="mt-3 max-w-lg text-sm leading-relaxed text-indigo-100">
            Choose a stack, plan your features, and verify your implementation
            before shipping.
          </p>
          <div className="mt-6 flex flex-wrap gap-3">
            <Link
              href="/projects"
              className="inline-flex items-center gap-2 rounded-xl bg-white px-4 py-2.5 text-sm font-semibold text-indigo-950"
            >
              <Plus className="size-4" /> New project
            </Link>
            <Link
              href="/vibe-coding"
              className="inline-flex items-center gap-2 rounded-xl border border-white/30 px-4 py-2.5 text-sm font-medium hover:bg-white/10"
            >
              Development workflow <ArrowRight className="size-4" />
            </Link>
          </div>
        </div>
      </section>
      <section className="grid grid-cols-2 gap-3 xl:grid-cols-4">
        {stats.map(({ label, value, icon: I, href }) => (
          <Link
            href={href}
            key={label}
            className="panel transition hover:-translate-y-0.5 hover:border-accent/40"
          >
            <div className="flex items-center justify-between">
              <I className="size-5 text-accent" />
              <ArrowUpRight className="size-4 text-muted" />
            </div>
            <p className="mt-3 text-2xl font-bold tabular-nums">
              {ready ? value : "—"}
            </p>
            <p className="mt-1 text-xs text-muted sm:text-sm">{label}</p>
          </Link>
        ))}
      </section>
      <section>
        <div className="mb-4 flex items-center justify-between">
          <h2 className="text-lg font-semibold">Explore resources</h2>
          <Link href="/learning" className="text-sm font-medium text-accent">
            Learning hub →
          </Link>
        </div>
        <div className="grid gap-3 sm:grid-cols-2 xl:grid-cols-3">
          {cards.map((c) => (
            <Link
              key={c.href}
              className="panel group flex items-start gap-4 transition hover:border-accent/40"
              href={c.href}
            >
              <div
                className={
                  "grid size-11 shrink-0 place-items-center rounded-xl " +
                  c.color
                }
              >
                <Icon name={c.icon} className="size-5" />
              </div>
              <div className="min-w-0 flex-1">
                <h3 className="font-semibold">{c.title}</h3>
                <p className="mt-1 text-sm leading-relaxed text-muted">
                  {c.desc}
                </p>
              </div>
              <ArrowUpRight className="size-4 shrink-0 text-muted group-hover:text-accent" />
            </Link>
          ))}
        </div>
      </section>
      <section className="grid gap-4 lg:grid-cols-2">
        <div className="panel">
          <h2 className="font-semibold">Recent projects</h2>
          {data.projects.length ? (
            <div className="mt-4 space-y-3">
              {data.projects
                .slice(-4)
                .reverse()
                .map((p) => (
                  <Link
                    key={p.id}
                    href={"/projects#" + p.id}
                    className="flex items-center justify-between gap-3 rounded-xl bg-subtle p-3"
                  >
                    <span className="truncate text-sm font-medium">
                      {p.name}
                    </span>
                    <span className="tag">{p.status}</span>
                  </Link>
                ))}
            </div>
          ) : (
            <p className="my-5 text-sm text-muted">
              Your projects will appear here once you add them.
            </p>
          )}
          <Link href="/projects" className="btn mt-2">
            Manage projects <ArrowRight className="size-4" />
          </Link>
        </div>
        <div className="panel">
          <h2 className="font-semibold">Quick actions</h2>
          <div className="mt-4 space-y-2">
            {[
              ["Build a tech stack", "/stack-builder", "Layers3"],
              ["Save an error solution", "/errors", "Bug"],
              ["Open developer utilities", "/utilities", "Wrench"],
              ["Export workspace backup", "/settings", "Settings"],
            ].map(([t, h, i]) => (
              <Link
                key={h}
                href={h}
                className="flex items-center gap-3 rounded-xl px-2 py-2.5 text-sm hover:bg-subtle"
              >
                <Icon name={i} className="size-4 text-accent" />
                <span className="flex-1">{t}</span>
                <ArrowRight className="size-4 text-muted" />
              </Link>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
