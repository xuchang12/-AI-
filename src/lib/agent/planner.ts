import type { ProjectPlan, Requirement, Task } from "@/lib/agent/types";

function task(
  id: string,
  title: string,
  type: Task["type"],
  description: string,
  files: string[],
  skillHints: string[],
  riskLevel: Task["riskLevel"] = "low",
): Task {
  return {
    id,
    title,
    type,
    description,
    status: "pending",
    stage: "planning",
    files,
    dependencies: [],
    riskLevel,
    skillHints,
  };
}

export function createProjectPlan(requirement: Requirement, skillRecommendations: string[]): ProjectPlan {
  const tasks: Task[] = [
    task(
      "task-frontend",
      "Design core development workspace UI",
      "frontend",
      "Create a three-column interface with task flow, user request input, agent output, and bottom status.",
      ["src/app/page.tsx", "src/components/agent/*"],
      ["frontend-ui"],
    ),
    task(
      "task-api",
      "Implement agent API routes",
      "backend",
      "Expose run, plan, review, and project summary endpoints using a shared response envelope.",
      ["src/app/api/agent/*", "src/app/api/project/summary/route.ts"],
      ["backend-api"],
    ),
    task(
      "task-data",
      "Define replaceable data schema abstraction",
      "database",
      "Provide a database adapter interface and SQL schema draft for agent runs, tasks, and skill usage.",
      ["src/lib/db/*"],
      ["database-schema"],
    ),
    task(
      "task-review",
      "Review generated output",
      "review",
      "Run static safety review against generated files and agent code snippets.",
      ["src/lib/tools/reviewTool.ts"],
      ["code-review"],
    ),
    task(
      "task-testing",
      "Add smoke tests and validation commands",
      "test",
      "Create a lightweight Node test that validates package scripts and Skill metadata.",
      ["tests/agent-smoke.test.mjs"],
      ["testing"],
    ),
  ];

  return {
    id: `plan-${Date.now()}`,
    title: "App & Website Development AI Agent MVP",
    overview: requirement.summary,
    architecture: [
      "Next.js App Router for Web UI and API route handlers",
      "TypeScript-first Agent Orchestrator with modular tools and validation",
      "Progressive Skill discovery: metadata scan first, SKILL.md loaded only after confident match",
      "OpenAI-compatible LLM client behind an environment-variable based adapter",
      "Replaceable database adapter with initial SQL schema draft",
    ],
    pages: requirement.pages,
    components: requirement.components,
    apiRoutes: requirement.apiRequirements,
    dataModel: requirement.dataRequirements,
    tasks,
    risks: [
      "Executing shell commands from a web UI must stay behind an allowlist",
      "Generated code should be drafted before overwriting existing source files",
      "LLM output must pass review and validation before being treated as applied code",
    ],
    skillRecommendations,
  };
}

export function generateTasks(plan: ProjectPlan): Task[] {
  return plan.tasks.map((item, index) => ({
    ...item,
    stage: index === 0 ? "coding" : item.stage,
  }));
}
