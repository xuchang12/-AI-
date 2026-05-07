---
name: deployment
description: Use when the user explicitly mentions deployment targets like Vercel, Netlify, Docker, production, servers, domains, CI, build output, or environment variables. Do not use for local MVP work unless deployment is requested.
---

# Skill Goal

Prepare safe deployment guidance and configuration without pushing to production unless the user explicitly approves it.

# When to Use

- User says deploy, go live, Vercel, Netlify, Docker, server, domain, CI, or production.
- Build fails only in deployment environment.
- Environment variable documentation is needed for release.

# When Not to Use

- The user is only building a local MVP.
- The task is pure UI or API development.
- Database schema is being discussed without release context.

# Inputs

- Deployment target.
- Build script and environment variables.
- Runtime requirements and project framework.

# Outputs

- Deployment checklist.
- Environment variable documentation.
- Platform-specific notes and safe release steps.

# Workflow

- Confirm target platform and build command.
- Document required environment variables without values.
- Run local build before any deploy recommendation.
- Require explicit approval before production deployment.

# Safety Rules

- Do not deploy to production without explicit user approval.
- Do not upload secrets or print secret values.
- Do not change DNS or destructive infrastructure settings automatically.

# Examples

- Trigger: "部署到 Vercel" -> create Vercel checklist.
- Trigger: "Docker 上线" -> create Docker deployment plan.
- Trigger: "生产环境变量怎么配" -> document variables without values.
- Do not trigger: "先做本地 Demo" -> no deployment needed.
- Do not trigger: "修复本地 TypeScript 报错" -> bug-fix is better.

# Validation Checklist

- Build command is documented.
- Environment variables list names only.
- Production actions require explicit approval.
- Rollback and logs are mentioned.
