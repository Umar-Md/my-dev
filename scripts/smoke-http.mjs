import { spawn } from "node:child_process";
import assert from "node:assert/strict";
const port = process.env.SMOKE_PORT || "3101";
const base = "http://127.0.0.1:" + port;
const server = spawn(
  process.execPath,
  ["node_modules/next/dist/bin/next", "start", "-H", "127.0.0.1", "-p", port],
  { stdio: ["ignore", "inherit", "inherit"] },
);
const routes = [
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
];
try {
  let ready = false;
  for (let i = 0; i < 50; i++) {
    try {
      const r = await fetch(base);
      if (r.ok) {
        ready = true;
        break;
      }
    } catch {}
    if (server.exitCode !== null) break;
    await new Promise((resolve) => setTimeout(resolve, 200));
  }
  assert.ok(ready, "Production server failed to start");
  for (const route of routes) {
    const r = await fetch(base + "/" + route);
    assert.equal(r.status, 200, "Unexpected status on " + route);
    assert.match(await r.text(), /<h1[\s>]/, "Missing heading on " + route);
    console.log("PASS /" + route);
  }
  assert.equal((await fetch(base + "/not-a-valid-devos-route")).status, 404);
  console.log("PASS unknown route returns 404");
} finally {
  server.kill();
}
