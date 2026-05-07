import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";
import test from "node:test";

const root = process.cwd();

test("package scripts expose validation commands", () => {
  const pkg = JSON.parse(fs.readFileSync(path.join(root, "package.json"), "utf8"));
  assert.equal(typeof pkg.scripts.lint, "string");
  assert.equal(typeof pkg.scripts.typecheck, "string");
  assert.equal(typeof pkg.scripts.test, "string");
  assert.equal(typeof pkg.scripts.build, "string");
});

test("built-in skills have metadata and full instruction files", () => {
  const skillsRoot = path.join(root, "skills");
  const skillNames = fs.readdirSync(skillsRoot).filter((entry) => fs.statSync(path.join(skillsRoot, entry)).isDirectory());

  assert.deepEqual(
    skillNames.sort(),
    ["backend-api", "bug-fix", "code-review", "database-schema", "deployment", "frontend-ui", "testing"].sort(),
  );

  for (const skillName of skillNames) {
    const config = fs.readFileSync(path.join(skillsRoot, skillName, "skill.config.ts"), "utf8");
    const skill = fs.readFileSync(path.join(skillsRoot, skillName, "SKILL.md"), "utf8");

    assert.match(config, /description:\s*["'`][\s\S]{80,}?["'`]/);
    assert.match(config, /triggers:\s*\[[\s\S]+?\]/);
    assert.match(skill, /^---[\s\S]+?---/);
    assert.match(skill, /# Skill Goal/);
    assert.match(skill, /# Safety Rules/);
    assert.match(skill, /# Validation Checklist/);
  }
});
