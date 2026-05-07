import type { ProjectContext } from "@/lib/agent/types";

export interface RequirementAnalysisPromptInput {
  userRequest: string;
  projectContext: ProjectContext;
}

export function requirementAnalysisPrompt(input: RequirementAnalysisPromptInput) {
  return `You are an App and Website Development AI Agent.

Analyze the user's request into structured requirements.

User request:
${input.userRequest}

Project context:
- Framework: ${input.projectContext.framework}
- Language: ${input.projectContext.language}
- Styling: ${input.projectContext.styling}
- Scripts: ${Object.keys(input.projectContext.scripts).join(", ") || "none"}

Return structured product requirements, pages, components, API needs, data needs, constraints, and acceptance criteria.
Do not include secrets. Do not assume destructive operations are allowed.`;
}
