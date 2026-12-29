import type { Prompt } from "@/lib/types";
export const defaultPrompts: Prompt[] = [
  {
    id: "prompt-plan",
    title: "Project requirements & architecture",
    category: "Project planning",
    text: "Act as a senior software architect. For [project idea], clarify users, core workflows, constraints and acceptance criteria. Recommend a lightweight stack and explain trade-offs. Produce a modular folder structure, data model, implementation phases, and test plan. Ask questions before implementing assumptions.",
  },
  {
    id: "prompt-ui",
    title: "Responsive UI specification",
    category: "UI/UX",
    text: "Design [page/module] with accessible components, keyboard navigation, loading, empty and error states. Specify desktop/mobile behavior, spacing, typography, and reusable components. Avoid decorative clutter. Return a component-by-component implementation plan.",
  },
  {
    id: "prompt-frontend",
    title: "Build a frontend feature",
    category: "Frontend",
    text: "Implement [feature] in the existing frontend. First inspect related components and data contracts. Reuse existing conventions, separate business logic from UI, validate input, and test loading/error/empty/success states. Explain changed files.",
  },
  {
    id: "prompt-backend",
    title: "Design and implement an API",
    category: "Backend",
    text: "Design [API] with explicit request and response schemas, authorization, input validation, transactional boundaries, pagination, useful errors and automated tests. Review existing backend conventions before editing.",
  },
  {
    id: "prompt-full",
    title: "Full-stack vertical slice",
    category: "Full-stack",
    text: "Implement a complete [feature] from data model to API to UI. Define acceptance criteria, validate permissions server-side, add tests, and document migrations and rollback. Do not mock production functionality silently.",
  },
  {
    id: "prompt-debug",
    title: "Diagnose an error",
    category: "Debugging",
    text: "Investigate [error/log]. Identify reproducing steps, relevant versions and recent changes. Rank hypotheses by evidence, inspect affected files, propose the smallest safe fix, add a regression test, and verify the actual behavior.",
  },
  {
    id: "prompt-review",
    title: "Review AI-generated code",
    category: "Code review",
    text: "Audit the current changes for correctness, broken navigation, duplicated logic, insecure assumptions, authorization bypass, data loss, performance regressions, and missing tests. Report findings by severity and file. Fix only confirmed issues and document verification.",
  },
  {
    id: "prompt-test",
    title: "Create a regression test plan",
    category: "Testing",
    text: "List happy paths, invalid inputs, edge cases, role permissions, responsive layouts, accessibility and error recovery for [feature]. Add appropriate unit, integration and end-to-end tests and record results.",
  },
  {
    id: "prompt-security",
    title: "Application security review",
    category: "Security",
    text: "Review [application] for broken access control, injection, secret exposure, unsafe dependencies, session risks and insecure configuration. Use defensive testing in authorized environments. Recommend mitigations and verification steps.",
  },
  {
    id: "prompt-doc",
    title: "Project documentation",
    category: "Documentation",
    text: "Create practical documentation for [project]: prerequisites, setup, environment variables without secrets, architecture, commands, testing, troubleshooting, deployment and backup/restore. Make onboarding reproducible.",
  },
  {
    id: "prompt-deploy",
    title: "Production deployment checklist",
    category: "Deployment",
    text: "Plan a safe deployment of [application] with build verification, environment configuration, migrations, least-privilege credentials, HTTPS, logging, monitoring, backups, smoke tests and rollback. Clearly separate staging and production.",
  },
];
