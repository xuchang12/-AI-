---
name: testing
description: Use to add or run tests for APIs, tools, validation logic, Agent core behavior, forms, and edge cases. Do not use for pure visual mockups without testable behavior.
---

# Skill Goal

Add practical, low-friction tests that protect core behavior without slowing early MVP development.

# When to Use

- Task touches utility functions, API logic, validation, or Agent orchestration.
- User asks for tests, coverage, or edge cases.
- A bug fix needs regression coverage.

# When Not to Use

- The output is only a static visual draft.
- There is no stable behavior or acceptance criteria yet.
- The request is only deployment documentation.

# Inputs

- Task behavior and acceptance criteria.
- Existing test framework and scripts.
- Files changed by the task.

# Outputs

- Test plan and small focused test files.
- Edge cases and validation command guidance.
- Notes about skipped areas.

# Workflow

- Identify the smallest behavior worth protecting.
- Prefer pure function tests before browser-heavy tests.
- Add edge cases for invalid input and failure states.
- Run the relevant test script.

# Safety Rules

- Do not delete failing tests to get green output.
- Do not snapshot unstable generated content.
- Do not add heavy test dependencies without a clear reason.

# Examples

- Trigger: "给 API 加测试" -> add route helper or validation tests.
- Trigger: "Agent 核心逻辑要有单测" -> test requirement planning or Skill matching.
- Trigger: "修复 bug 后补回归测试" -> add targeted regression.
- Do not trigger: "做一个静态海报页面" -> frontend-ui is enough.
- Do not trigger: "上线到 Vercel" -> deployment is better.

# Validation Checklist

- Tests run with the documented script.
- Tests assert behavior, not implementation noise.
- Failure cases are covered where practical.
- Test dependencies stay lightweight.
