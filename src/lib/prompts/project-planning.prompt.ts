import type { Requirement, ProjectContext } from "@/lib/agent/types";

export interface ProjectPlanningPromptInput {
  requirement: Requirement;
  projectContext: ProjectContext;
  selectedSkills: string[];
}

export function projectPlanningPrompt(input: ProjectPlanningPromptInput) {
  return `Create a development plan for the requirement below.

Requirement:
${JSON.stringify(input.requirement, null, 2)}

Project:
${JSON.stringify(
  {
    framework: input.projectContext.framework,
    language: input.projectContext.language,
    styling: input.projectContext.styling,
    routes: input.projectContext.routes,
  },
  null,
  2,
)}

Selected skills: ${input.selectedSkills.join(", ") || "none"}

Produce pages, components, API routes, data model, implementation tasks, risks, and validation steps.`;
}
