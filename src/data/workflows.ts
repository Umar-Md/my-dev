export const verificationGroups = [
  {
    title: "01 · Requirements & architecture",
    items: [
      "Confirm project goals, users, requirements and acceptance criteria",
      "Review architecture, folder structure and data models",
      "Identify external services, permissions and unsupported scope",
    ],
  },
  {
    title: "02 · Functionality",
    items: [
      "Test every navigation link and main workflow",
      "Validate loading, empty, error and success states",
      "Check forms, validation, API integration and persistence",
      "Verify responsive desktop, tablet and mobile layouts",
    ],
  },
  {
    title: "03 · Security & privacy",
    items: [
      "Verify server-side authorization and role boundaries",
      "Review secrets, dependencies, input validation and session handling",
      "Check sensitive data exposure and logging",
      "Run authorized negative security tests",
    ],
  },
  {
    title: "04 · Quality & release",
    items: [
      "Run unit, integration and end-to-end tests",
      "Run type checking, linting and a production build",
      "Test production configuration, migrations and backups",
      "Verify monitoring, smoke tests and rollback plan",
    ],
  },
];
export const workflowSteps = [
  {
    title: "Define requirements",
    description:
      "Document users, problems, core flows, acceptance criteria and exclusions before generating code.",
  },
  {
    title: "Choose tools & stack",
    description:
      "Select a maintainable stack, AI tools and deployment approach. Avoid unnecessary infrastructure.",
  },
  {
    title: "Create architecture",
    description:
      "Plan routes, feature modules, data models, API contracts, security boundaries and tests.",
  },
  {
    title: "Build vertical slices",
    description:
      "Implement one complete feature at a time: UI, data, validation and tests.",
  },
  {
    title: "Review & debug",
    description:
      "Inspect AI-generated changes, verify actual behavior, and reproduce any errors before fixing them.",
  },
  {
    title: "Validate & release",
    description:
      "Complete the verification checklist, run the production build, deploy safely and document operations.",
  },
];
export const learningTracks = [
  {
    title: "JavaScript & TypeScript",
    url: "https://www.typescriptlang.org/docs/",
    topics: [
      "JavaScript foundations",
      "Asynchronous programming",
      "TypeScript fundamentals",
      "Generics and type narrowing",
    ],
  },
  {
    title: "React & Next.js",
    url: "https://react.dev/learn",
    topics: [
      "React components and state",
      "Forms and effects",
      "Next.js routing and layouts",
      "Server and Client Components",
    ],
  },
  {
    title: "Python & backend",
    url: "https://fastapi.tiangolo.com/",
    topics: [
      "Python fundamentals",
      "REST API development",
      "Authentication and authorization",
      "Backend testing",
    ],
  },
  {
    title: "Databases",
    url: "https://www.postgresql.org/docs/",
    topics: [
      "SQL fundamentals",
      "Schema design",
      "Indexing and query plans",
      "Transactions and migrations",
    ],
  },
  {
    title: "System design & DevOps",
    url: "https://docs.docker.com/",
    topics: [
      "Architecture boundaries",
      "Git and CI/CD",
      "Docker fundamentals",
      "Deployment and monitoring",
    ],
  },
  {
    title: "AI development & interviews",
    url: "https://docs.github.com/en",
    topics: [
      "Effective development prompts",
      "AI-generated code verification",
      "Data structures and algorithms",
      "System design practice",
    ],
  },
];
