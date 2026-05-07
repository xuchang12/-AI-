---
name: code-review
description: Use after code generation or when the user asks for review, bug risks, type safety, security, performance, or maintainability checks. Do not use too early when no code exists.
---

# Skill Goal

Find concrete defects, risky assumptions, missing edge handling, type issues, performance problems, and security concerns.

# When to Use

- Code has just been generated or modified.
- User asks to review, audit, inspect, or check code.
- Validation output includes lint, type, test, or build warnings.

# When Not to Use

- Initial brainstorming before any code or files exist.
- Pure deployment documentation with no code changes.
- Visual-only design ideation before implementation.

# Inputs

- Changed files or code snippets.
- Validation output.
- Project context and task goal.

# Outputs

- Findings with severity, location, explanation, and recommendation.
- Residual risks and missing test coverage.
- Suggested validation commands.

# Workflow

- Check correctness and edge cases first.
- Check type safety and API contracts.
- Check security boundaries and secret handling.
- Check performance and maintainability.

# Safety Rules

- Do not invent findings without evidence.
- Keep file and line references tight.
- Do not hide validation failures.

# Examples

- Trigger: "帮我 review 这段代码" -> inspect snippet.
- Trigger: "生成后检查安全风险" -> review changed files.
- Trigger: "lint 有 warning" -> inspect warning context.
- Do not trigger: "帮我想一个产品方向" -> requirement analysis is better.
- Do not trigger: "只写部署 README" -> deployment is better.

# Validation Checklist

- Findings are actionable and grounded.
- No secrets are logged or copied.
- Critical issues appear before style notes.
- Test gaps are called out.
