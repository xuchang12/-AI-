---
name: bug-fix
description: Use when there are concrete lint, typecheck, test, build, runtime, stack trace, or pasted error logs. Do not use without error context or for feature planning only.
---

# Skill Goal

Diagnose the smallest likely root cause from error evidence, apply a focused fix, and re-run relevant validation.

# When to Use

- A validation command failed.
- User pasted an error log, stack trace, or failing test output.
- Generated code breaks lint, typecheck, test, build, or runtime behavior.

# When Not to Use

- No error context is available.
- The user is asking for greenfield planning.
- The task is purely visual and not broken.

# Inputs

- Error logs and command output.
- Changed files and recent task context.
- Project scripts and technology stack.

# Outputs

- Root cause summary.
- Minimal fix plan.
- Validation commands to re-run.

# Workflow

- Read the exact failing command and first actionable error.
- Map error locations to changed files.
- Patch the smallest responsible code path.
- Re-run the narrow failing command before broader validation.

# Safety Rules

- Do not mask failures by deleting tests or disabling rules.
- Do not broad-rewrite unrelated files.
- Do not run non-allowlisted shell commands.

# Examples

- Trigger: "npm run build failed" -> inspect build output and fix.
- Trigger: "TypeError: cannot read property" -> trace null/undefined path.
- Trigger: "ESLint 报错" -> fix lint issue without disabling rule by default.
- Do not trigger: "我要做一个新页面" -> frontend-ui is better.
- Do not trigger: "设计订单表" -> database-schema is better.

# Validation Checklist

- Root cause is tied to a specific error.
- Patch is narrowly scoped.
- Original failing command is re-run.
- No validation was bypassed.
