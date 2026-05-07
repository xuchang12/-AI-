# Agent Architecture

## System Diagram

```mermaid
flowchart TD
  User["User Request"] --> UI["Next.js Web UI"]
  UI --> API["Agent API Routes"]
  API --> Orchestrator["Agent Orchestrator"]
  Orchestrator --> ProjectTool["projectTool"]
  Orchestrator --> Discovery["Skill Discovery"]
  Discovery --> Metadata["skill.config.ts metadata only"]
  Discovery --> Matcher["Skill Matcher"]
  Matcher --> Executor["Skill Executor"]
  Executor --> FullSkill["Selected SKILL.md loaded on demand"]
  Orchestrator --> Planner["Planner and Task Generator"]
  Planner --> Tools["fileTool / codeTool / shellTool / reviewTool"]
  Tools --> Drafts[".agent-output safe drafts"]
  Orchestrator --> Validation["lint / typecheck / test / build"]
  Validation --> Report["AgentReport with skillUsage"]
```

## Agent Workflow

1. `receiveUserRequest(input)`
2. `analyzeRequirement(input)`
3. `scanAvailableSkills()`
4. `matchSkillsForRequirement()`
5. `loadSelectedSkills()`
6. `createProjectPlanWithSkills()`
7. `generateTasks(plan)`
8. For each task: match Skills, load high-confidence Skills, execute safe draft generation, review output.
9. `runValidation()`
10. If validation fails, candidate `bug-fix`, `testing`, and `code-review` Skills are selected for repair planning.
11. `produceFinalReport()`

## Modules

- `src/lib/agent`: state machine, requirement parsing, planning, execution, reporting.
- `src/lib/agent/skills`: Skill discovery, matching, execution, and future Skill creation suggestion.
- `src/lib/tools`: safe file, code, shell, project, and review tools.
- `src/lib/prompts`: model-agnostic prompt template functions.
- `src/lib/validation`: lint, typecheck, test, and build runners.
- `src/lib/db`: replaceable database adapter and schema SQL draft.
- `src/app/api`: uniform API route handlers.
- `src/components/agent`: three-column Agent workbench UI.

## Safety Boundaries

- `fileTool` blocks absolute paths, project escape paths, `.env`, SSH files, secret-like filenames, `node_modules`, `.git`, and `.next`.
- `shellTool` runs only allowlisted commands and blocks destructive tokens such as `rm`, `del`, `Remove-Item`, shell chaining, and network download commands.
- Real secrets are never written to source. Only `.env.example` is committed.
- Generated code is written to `.agent-output/<run-id>/` by default.
- Skills cannot skip review or validation.
- Deployment Skill must not deploy to production without explicit user approval.
- Database destructive actions must be represented as risk notes, not executed automatically.

## Data Structures

- `AgentState`: current run, stage, requirement, plan, tasks, generated files, findings, validation, logs, and skill usage.
- `Requirement`: structured product, page, component, API, data, constraint, and acceptance criteria fields.
- `ProjectPlan`: architecture, pages, components, routes, data model, tasks, risks, and Skill guidance.
- `Task`: typed unit of work with status, files, risk, and Skill hints.
- `ValidationResult`: command results for lint, typecheck, test, and build.
- `AgentReport`: final user-facing report including `skillUsage`.
- `SkillMatchResult`: selected Skill, confidence, reason, triggers, and whether full content should load.

## Skill System

The Skill system uses progressive disclosure:

1. Scan `skills/` directories.
2. Read only `skill.config.ts`.
3. Validate metadata specificity.
4. Match by user request, stage, task type, files, scripts, project context, errors, and validation status.
5. Load `SKILL.md` only when confidence is at least `0.75`.
6. Log every selected Skill in `AgentState.skillUsage` and `logs/skill-usage.log`.

## Future Integrations

- Real code execution sandbox with isolated workspace mounts.
- Human approval UI for diffs before applying source edits.
- GitHub PR creation, review comment ingestion, and CI repair loops.
- Vercel preview deployments gated behind explicit user approval.
- Persistent run history with SQLite for local and PostgreSQL for hosted deployment.
- Embedding-backed semantic Skill ranking with metadata-first loading preserved.
