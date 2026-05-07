---
name: frontend-ui
description: Use when a task requires frontend pages, UI components, responsive layout, dashboard surfaces, login screens, portfolio pages, or Tailwind styling. Do not use for pure backend, database-only, or deployment-only work.
---

# Skill Goal

Create clear, modern, production-minded frontend UI for websites and apps while staying consistent with the existing project structure and styling system.

# When to Use

- User asks for a homepage, landing page, dashboard, admin panel, login page, portfolio, app screen, or component.
- Task files include `page.tsx`, `.tsx`, `globals.css`, or `src/components`.
- Agent stage is coding or planning for a user-facing interface.

# When Not to Use

- The task is only about REST API behavior or server actions.
- The task is only about database schema, migrations, or seed data.
- The task is only about deployment config or CI logs.

# Inputs

- User request and product intent.
- Current frontend framework, styling system, routes, and component directories.
- Relevant task files and acceptance criteria.

# Outputs

- Page or component plan.
- Tailwind-compatible layout and interaction guidance.
- Accessibility and responsive behavior checklist.

# Workflow

- Identify the primary user workflow and the first useful screen.
- Map content into pages, sections, components, and states.
- Prefer reusable components for repeated UI areas.
- Validate text fit, responsive layout, keyboard access, and loading/error states.

# Safety Rules

- Do not hardcode secrets into client code.
- Do not expose server-only environment variables in browser components.
- Do not overwrite existing components without a diff and approval.

# Examples

- Trigger: "帮我做一个带登录和作品展示的艺术家个人网站" -> use for homepage, login UI, and portfolio grid.
- Trigger: "做一个深色模式的 SaaS 仪表盘" -> use for dashboard layout and panels.
- Trigger: "优化这个表单在手机上的样式" -> use for responsive form changes.
- Do not trigger: "创建订单表 migration" -> database-schema is a better fit.
- Do not trigger: "修复 npm run build 报错" -> bug-fix and code-review are better fits.

# Validation Checklist

- UI renders in desktop and mobile widths.
- Interactive elements have visible focus and disabled states.
- Layout does not depend on hardcoded viewport-only font scaling.
- Client components are used only where interactivity is needed.
