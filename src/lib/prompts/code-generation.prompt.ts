import type { ProjectContext, Task } from "@/lib/agent/types";

export interface CodeGenerationPromptInput {
  task: Task;
  projectContext: ProjectContext;
  skillInstructions?: string;
}

export function codeGenerationPrompt(input: CodeGenerationPromptInput) {
  return `Generate code for the task below.

Task:
${JSON.stringify(input.task, null, 2)}

Project context:
- Framework: ${input.projectContext.framework}
- Language: ${input.projectContext.language}
- Styling: ${input.projectContext.styling}
- Source directories: ${input.projectContext.sourceDirectories.join(", ")}

Skill instructions:
${input.skillInstructions || "No loaded skill instructions."}

Rules:
- Match the existing project style.
- Prefer small, typed modules.
- Do not hardcode API keys, tokens, or passwords.
- Return file paths and code blocks only for task-relevant files.`;
}
