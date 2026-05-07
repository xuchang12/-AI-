import type { ProjectContext } from "@/lib/agent/types";

export interface BugFixPromptInput {
  errorLogs: string[];
  projectContext: ProjectContext;
}

export function bugFixPrompt(input: BugFixPromptInput) {
  return `Diagnose and propose a safe fix for the validation errors.

Errors:
${input.errorLogs.join("\n\n")}

Project:
- Framework: ${input.projectContext.framework}
- Scripts: ${Object.keys(input.projectContext.scripts).join(", ")}

Rules:
- Explain root cause before patching.
- Avoid broad rewrites.
- Do not run or suggest dangerous commands.`;
}
