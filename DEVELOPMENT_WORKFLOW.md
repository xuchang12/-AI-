# Development Workflow

## Local Commands

```bash
npm install
npm run dev
npm run lint
npm run typecheck
npm test
npm run build
```

## Implementation Loop

1. Read project structure with `projectTool`.
2. Analyze user request into `Requirement`.
3. Scan Skill metadata from `skills/*/skill.config.ts`.
4. Match Skills with `SkillMatcher`.
5. Load selected `SKILL.md` only when confidence is high.
6. Generate a `ProjectPlan`.
7. Execute task-level safe drafts into `.agent-output`.
8. Review generated files.
9. Run validation commands through `shellTool`.
10. Produce `AgentReport`.

## Adding a Skill

Create:

```text
skills/my-skill/
  SKILL.md
  skill.config.ts
  examples.md
```

`skill.config.ts` must include specific `description`, `triggers`, `useWhen`, `avoidWhen`, and `priority`. Keep `SKILL.md` focused on one responsibility.

## Safety Review

Before enabling direct source edits:

- Show file diff to the user.
- Require approval for overwrite, deletion, migration, deployment, or dependency installation.
- Re-run review and validation after applying changes.
- Keep generated drafts recoverable in `.agent-output`.

## Validation Policy

- `lint` catches style and Next.js rules.
- `typecheck` catches TypeScript contract failures.
- `test` runs lightweight Node smoke tests.
- `build` confirms the app compiles for production.

If validation fails, use `bug-fix`, `testing`, and `code-review` Skills as candidates, then apply the smallest focused fix.
