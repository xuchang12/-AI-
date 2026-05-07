---
name: backend-api
description: Use for API routes, server actions, CRUD, authentication endpoints, uploads, validation, and server-side integrations. Do not use for purely visual UI, schema-only, or deployment-only tasks.
---

# Skill Goal

Design and implement typed, safe backend boundaries for app and website features.

# When to Use

- User mentions login, registration, CRUD, uploads, data endpoints, webhooks, or auth.
- Task touches `src/app/api/**/route.ts` or server actions.
- Generated frontend requires data or mutations from the server.

# When Not to Use

- The task only changes CSS or visual components.
- The task only asks for table names and relationships.
- The user only asks for Vercel or Docker deployment instructions.

# Inputs

- User request.
- API route requirements.
- Data model and auth expectations.
- Project framework and scripts.

# Outputs

- Route design and request/response contracts.
- Validation and error handling guidance.
- Server-only security notes.

# Workflow

- Define endpoint purpose, method, request body, response envelope, and errors.
- Validate input before doing work.
- Keep secrets server-only and use environment variables.
- Add small tests for pure validation and route helper logic.

# Safety Rules

- Never trust client-provided user IDs or roles.
- Never return secrets, stack traces, or raw database errors.
- Never bypass review and validation after generating server code.

# Examples

- Trigger: "加一个注册接口" -> design `POST /api/auth/register`.
- Trigger: "作品列表需要增删改查" -> define portfolio CRUD routes.
- Trigger: "上传头像" -> define upload endpoint and file constraints.
- Do not trigger: "把登录页做漂亮一点" -> frontend-ui is better.
- Do not trigger: "创建 users 表字段" -> database-schema is better.

# Validation Checklist

- Uses the shared API response envelope.
- Handles invalid JSON and missing fields.
- Does not expose server-only environment variables.
- Has type-safe request and response structures.
