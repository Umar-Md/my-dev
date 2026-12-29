export type NavItem = { label: string; href: string; icon: string };
export const navigation: { label: string; items: NavItem[] }[] = [
  {
    label: "Workspace",
    items: [
      { label: "Overview", href: "/", icon: "LayoutDashboard" },
      { label: "My projects", href: "/projects", icon: "FolderKanban" },
      { label: "Stack builder", href: "/stack-builder", icon: "Layers3" },
      { label: "Bookmarks", href: "/bookmarks", icon: "Bookmark" },
    ],
  },
  {
    label: "Development",
    items: [
      { label: "Frontend", href: "/frontend", icon: "Monitor" },
      { label: "Backend", href: "/backend", icon: "Server" },
      { label: "Full-stack", href: "/full-stack", icon: "Boxes" },
      { label: "Vibe coding", href: "/vibe-coding", icon: "Sparkles" },
      { label: "AI tools", href: "/ai-tools", icon: "Bot" },
      {
        label: "Free alternatives",
        href: "/alternatives",
        icon: "GitCompareArrows",
      },
    ],
  },
  {
    label: "Build & ship",
    items: [
      { label: "Deployment", href: "/deployment", icon: "Rocket" },
      {
        label: "Post-deployment",
        href: "/post-deployment",
        icon: "ShieldCheck",
      },
      { label: "Developer utilities", href: "/utilities", icon: "Wrench" },
      { label: "Prompt library", href: "/prompts", icon: "MessageSquareCode" },
      { label: "Error library", href: "/errors", icon: "Bug" },
      { label: "Learning", href: "/learning", icon: "GraduationCap" },
      { label: "Personal notes", href: "/notes", icon: "NotebookPen" },
      { label: "Settings & backup", href: "/settings", icon: "Settings" },
    ],
  },
];
