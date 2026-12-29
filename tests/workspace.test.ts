import { test } from "node:test";
import assert from "node:assert/strict";
import { initialWorkspace, parseWorkspace, safeLink } from "../src/lib/storage";
import { upsert } from "../src/lib/records";
import { sections } from "../src/data/sections";
import { tools } from "../src/data/tools";
import { navigation } from "../src/lib/navigation";
test("backup round-trip", () =>
  assert.deepEqual(
    parseWorkspace(JSON.stringify(initialWorkspace)),
    initialWorkspace,
  ));
test("backup rejects unsupported and malformed records", () => {
  assert.throws(() => parseWorkspace('{"version":2}'));
  assert.throws(() =>
    parseWorkspace(
      JSON.stringify({ ...initialWorkspace, projects: [{ id: "x" }] }),
    ),
  );
});
test("safe links reject script schemes and invalid URLs", () => {
  assert.equal(safeLink("javascript:alert(1)"), undefined);
  assert.equal(safeLink("invalid"), undefined);
  assert.equal(safeLink("https://example.com"), "https://example.com/");
});
test("upsert creates and updates records without duplicate IDs", () => {
  const first = upsert([], { id: "", title: "New" });
  assert.ok(first[0].id);
  assert.deepEqual(upsert(first, { id: first[0].id, title: "Updated" }), [
    { id: first[0].id, title: "Updated" },
  ]);
});
test("reference IDs and routes are unique", () => {
  const ids = sections.flatMap((s) => s.items.map((i) => i.id));
  assert.equal(new Set(ids).size, ids.length);
  assert.equal(new Set(tools.map((t) => t.id)).size, tools.length);
  const routes = navigation.flatMap((g) => g.items.map((i) => i.href));
  assert.equal(new Set(routes).size, routes.length);
});

test("older v1 backups without custom tools remain compatible", () => {
  const legacy = JSON.parse(JSON.stringify(initialWorkspace));
  delete legacy.customTools;
  assert.deepEqual(parseWorkspace(JSON.stringify(legacy)).customTools, []);
});
test("custom tool import validates its URL and array fields", () => {
  const entry = {
    id: "custom-example",
    name: "An example",
    category: "Coding",
    description: "Test",
    url: "https://example.com",
    freePlan: "Check official terms",
    pricing: "https://example.com/pricing",
    limitations: "",
    license: "",
    uses: ["Testing"],
    alternatives: [],
    pros: [],
    cons: [],
  };
  assert.deepEqual(
    parseWorkspace(
      JSON.stringify({ ...initialWorkspace, customTools: [entry] }),
    ).customTools,
    [entry],
  );
  assert.throws(() =>
    parseWorkspace(
      JSON.stringify({
        ...initialWorkspace,
        customTools: [{ ...entry, url: "javascript:alert(1)" }],
      }),
    ),
  );
});
