import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";
import test from "node:test";

const root = process.cwd();

test("visual workbench routes and API endpoints exist", () => {
  const requiredFiles = [
    "src/components/home/HomePage.tsx",
    "src/app/page.tsx",
    "src/app/workspace/page.tsx",
    "src/app/api/visual-skills/route.ts",
    "src/app/api/assets/mock/route.ts",
    "src/app/api/generation/run/route.ts",
    "src/app/api/generation/jobs/route.ts",
    "src/app/api/generation/jobs/[id]/route.ts",
  ];

  for (const file of requiredFiles) {
    assert.ok(fs.existsSync(path.join(root, file)), `${file} should exist`);
  }
});

test("visual skill registry includes first-phase MVP skills", () => {
  const registry = fs.readFileSync(path.join(root, "src/lib/visual-skills/registry.ts"), "utf8");

  for (const skillId of ["quick-try-on", "ai-outfit-change", "pose-variation", "detail-page", "ai-video"]) {
    assert.match(registry, new RegExp(`id:\\s*"${skillId}"`));
  }

  assert.match(registry, /requiredInputs/);
  assert.match(registry, /promptTemplate/);
});

test("generation layer has mock and real provider adapters", () => {
  const adapterFiles = [
    "src/lib/generation/adapters/mockAdapter.ts",
    "src/lib/generation/adapters/nanoBananaAdapter.ts",
    "src/lib/generation/adapters/proxyAdapter.ts",
  ];

  for (const file of adapterFiles) {
    assert.ok(fs.existsSync(path.join(root, file)), `${file} should exist`);
  }
});
