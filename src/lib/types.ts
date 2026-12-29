export type Resource = {
  id: string;
  title: string;
  description: string;
  category: string;
  tags: string[];
  url?: string;
  steps?: string[];
  tips?: string[];
};
export type Section = {
  slug: string;
  title: string;
  description: string;
  icon: string;
  items: Resource[];
};
export type Tool = {
  id: string;
  name: string;
  category: string;
  description: string;
  url: string;
  freePlan: string;
  pricing: string;
  limitations: string;
  uses: string[];
  alternatives: string[];
  pros: string[];
  cons: string[];
  license: string;
};
export type Prompt = {
  id: string;
  title: string;
  category: string;
  text: string;
};
export type Project = {
  id: string;
  name: string;
  description: string;
  status: string;
  stack: string;
  repo: string;
  live: string;
  deployment: string;
  pending: string;
  issues: string;
  docs: string;
};
export type ErrorNote = {
  id: string;
  title: string;
  error: string;
  rootCause: string;
  solution: string;
  version: string;
  link: string;
  verified: boolean;
};
export type Stack = {
  id: string;
  name: string;
  frontend: string;
  backend: string;
  database: string;
  styling: string;
  deployment: string;
};
export type Note = { id: string; title: string; body: string };
export type Workspace = {
  version: 1;
  bookmarks: string[];
  customTools: Tool[];
  prompts: Prompt[];
  projects: Project[];
  errors: ErrorNote[];
  stacks: Stack[];
  notes: Note[];
  learning: string[];
  checks: string[];
  theme: "light" | "dark";
};
