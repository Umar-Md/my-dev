import { test, expect } from "@playwright/test";
test("all navigation routes render", async ({ page }) => {
  for (const route of [
    "",
    "frontend",
    "backend",
    "full-stack",
    "vibe-coding",
    "ai-tools",
    "alternatives",
    "deployment",
    "post-deployment",
    "utilities",
    "prompts",
    "errors",
    "learning",
    "projects",
    "stack-builder",
    "bookmarks",
    "notes",
    "settings",
  ]) {
    const response = await page.goto("/" + route);
    expect(response?.status()).toBe(200);
    await expect(page.locator("h1")).toBeVisible();
  }
});
test("project creation, editing and local persistence", async ({ page }) => {
  await page.goto("/projects");
  await page.getByRole("button", { name: "Add project" }).click();
  await page.getByLabel("Project name").fill("Personal App");
  await page.getByLabel("Technology stack").fill("Next.js");
  await page.getByRole("button", { name: "Save", exact: true }).click();
  await expect(
    page.getByRole("heading", { name: "Personal App" }),
  ).toBeVisible();
  await page.reload();
  await expect(
    page.getByRole("heading", { name: "Personal App" }),
  ).toBeVisible();
  await page.getByRole("button", { name: "Edit Project" }).click();
  await page.getByLabel("Project name").fill("Updated App");
  await page.getByRole("button", { name: "Save", exact: true }).click();
  await expect(
    page.getByRole("heading", { name: "Updated App" }),
  ).toBeVisible();
});
test("bookmark and global search", async ({ page }) => {
  await page.goto("/frontend");
  await page
    .locator("#react")
    .getByRole("button", { name: "Bookmark" })
    .click();
  await page.goto("/bookmarks");
  await expect(
    page.getByRole("heading", { name: "React", exact: true }),
  ).toBeVisible();
  await page.keyboard.press("Control+k");
  await page
    .getByRole("dialog")
    .getByPlaceholder("Search technologies, projects, prompts...")
    .fill("FastAPI");
  await expect(
    page
      .getByRole("dialog")
      .getByRole("button")
      .filter({ hasText: "FastAPI" })
      .first(),
  ).toBeVisible();
});
test("comparison and stack presets", async ({ page }) => {
  await page.goto("/ai-tools");
  await page
    .locator("#chatgpt")
    .getByRole("button", { name: "Compare" })
    .click();
  await page.locator("#codex").getByRole("button", { name: "Compare" }).click();
  await expect(
    page.getByRole("heading", { name: "Tool comparison (2/3)" }),
  ).toBeVisible();
  await page.goto("/stack-builder");
  await page.getByRole("button", { name: "Save preset" }).first().click();
  await expect(page.getByRole("button", { name: "Edit Stack" })).toBeVisible();
});
test("learning, theme and utilities", async ({ page }) => {
  await page.goto("/learning");
  await page.getByLabel("JavaScript foundations").check();
  await expect(page.getByText("1 / 24 topics")).toBeVisible();
  await page.getByRole("button", { name: "Toggle color theme" }).click();
  await expect(page.locator("html")).toHaveClass(/dark/);
  await page.goto("/utilities");
  await page.getByLabel("Input", { exact: true }).fill('{"x":1}');
  await page
    .getByRole("button", { name: "JSON format", exact: true })
    .last()
    .click();
  await expect(page.getByLabel("Output", { exact: true })).toHaveValue(
    '{\n  "x": 1\n}',
  );
});
test("mobile navigation and no horizontal overflow", async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto("/");
  await page.getByRole("button", { name: "Open navigation" }).click();
  await page
    .getByRole("navigation")
    .getByRole("link", { name: "Frontend", exact: true })
    .click();
  await expect(
    page.getByRole("heading", { name: "Frontend development" }),
  ).toBeVisible();
  expect(
    await page.evaluate(
      () => document.documentElement.scrollWidth <= window.innerWidth,
    ),
  ).toBeTruthy();
});
test("backup export and restore from valid file", async ({ page }) => {
  await page.goto("/settings");
  const download = page.waitForEvent("download");
  await page.getByRole("button", { name: "Export backup" }).click();
  expect((await download).suggestedFilename()).toContain("developer-os-backup");
  page.on("dialog", (d) => d.accept());
  await page.locator('input[type="file"]').setInputFiles({
    name: "backup.json",
    mimeType: "application/json",
    buffer: Buffer.from(
      JSON.stringify({
        version: 1,
        theme: "dark",
        bookmarks: [],
        prompts: [],
        projects: [],
        errors: [],
        stacks: [],
        notes: [],
        learning: [],
        checks: [],
      }),
    ),
  });
  await expect(page.getByRole("status")).toHaveText("Workspace restored.");
  await expect(page.locator("html")).toHaveClass(/dark/);
});

test("custom AI tool can be added and persists", async ({ page }) => {
  await page.goto("/ai-tools");
  await page.getByRole("button", { name: "Add tool" }).click();
  await page.getByLabel("Tool name").fill("Example Custom Tool");
  await page
    .getByLabel("Official website", { exact: true })
    .fill("https://example.com/");
  await page
    .getByLabel("Pricing / plan URL")
    .fill("https://example.com/pricing");
  await page.getByRole("button", { name: "Save", exact: true }).click();
  await expect(
    page.getByRole("heading", { name: "Example Custom Tool" }),
  ).toBeVisible();
  await page.reload();
  await expect(
    page.getByRole("heading", { name: "Example Custom Tool" }),
  ).toBeVisible();
});
