import type { Workspace } from "./types";
import { defaultPrompts } from "@/data/prompts";
export const STORAGE_KEY = "developer-os.workspace.v1";
export const initialWorkspace: Workspace = {
  version: 1,
  bookmarks: [],
  customTools: [],
  prompts: defaultPrompts,
  projects: [],
  errors: [],
  stacks: [],
  notes: [],
  learning: [],
  checks: [],
  theme: "light",
};
const arrayKeys = [
  "bookmarks",
  "prompts",
  "projects",
  "errors",
  "stacks",
  "notes",
  "learning",
  "checks",
] as const;
const models: Record<string, string[]> = {
  prompts: ["id", "title", "category", "text"],
  projects: [
    "id",
    "name",
    "description",
    "status",
    "stack",
    "repo",
    "live",
    "deployment",
    "pending",
    "issues",
    "docs",
  ],
  errors: ["id", "title", "error", "rootCause", "solution", "version", "link"],
  stacks: [
    "id",
    "name",
    "frontend",
    "backend",
    "database",
    "styling",
    "deployment",
  ],
  notes: ["id", "title", "body"],
};
export function parseWorkspace(raw: string): Workspace {
  const parsed: unknown = JSON.parse(raw);
  if (!parsed || typeof parsed !== "object") throw Error("Invalid backup.");
  const data = parsed as Record<string, unknown>;
  if (
    data.version !== 1 ||
    typeof data.theme !== "string" ||
    !["light", "dark"].includes(data.theme)
  )
    throw Error("Unsupported workspace format.");
  for (const key of arrayKeys) {
    const list = data[key];
    if (!Array.isArray(list)) throw Error("Missing or invalid " + key);
    if (
      !list.every((item) => {
        if (!models[key]) return typeof item === "string";
        if (!item || typeof item !== "object") return false;
        return (
          models[key].every((field) => typeof item[field] === "string") &&
          (key !== "errors" || typeof item.verified === "boolean")
        );
      })
    )
      throw Error("Invalid entries in " + key);
  }
  // New in this revision: older v1 backups without customTools remain compatible.
  const customTools = data.customTools ?? [];
  if (
    !Array.isArray(customTools) ||
    !customTools.every(
      (item) =>
        item &&
        typeof item === "object" &&
        [
          "id",
          "name",
          "category",
          "description",
          "url",
          "freePlan",
          "pricing",
          "limitations",
          "license",
        ].every((k) => typeof item[k] === "string") &&
        ["uses", "alternatives", "pros", "cons"].every(
          (k) =>
            Array.isArray(item[k]) &&
            item[k].every((v: unknown) => typeof v === "string"),
        ) &&
        item.id.startsWith("custom-") &&
        safeLink(item.url) &&
        safeLink(item.pricing),
    )
  )
    throw Error("Invalid custom tools.");
  return {
    customTools,
    version: 1,
    theme: data.theme as Workspace["theme"],
    ...Object.fromEntries(arrayKeys.map((key) => [key, data[key]])),
  } as Workspace;
}
export function safeRead(): Workspace {
  if (typeof window === "undefined") return initialWorkspace;
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    return raw ? parseWorkspace(raw) : initialWorkspace;
  } catch {
    return initialWorkspace;
  }
}
export function makeId() {
  return (
    globalThis.crypto?.randomUUID?.() ??
    Date.now().toString(36) + Math.random().toString(36).slice(2)
  );
}
export function safeLink(url: string) {
  try {
    const u = new URL(url);
    return ["http:", "https:"].includes(u.protocol) ? u.href : undefined;
  } catch {
    return undefined;
  }
}
