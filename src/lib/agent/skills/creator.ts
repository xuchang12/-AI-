import type { SuggestedSkill } from "@/lib/agent/skills/types";

export interface FailedMatch {
  taskType?: string;
  userRequest: string;
  reason: string;
}

export function suggestNewSkill(taskHistory: string[], failedMatches: FailedMatch[]): SuggestedSkill | null {
  const repeated = failedMatches.length >= 3 || taskHistory.length >= 3;
  const explicitRequest = [...taskHistory, ...failedMatches.map((match) => match.userRequest)].some((item) =>
    /create .*skill|new skill|新增.*skill|创建.*skill/i.test(item),
  );

  if (!repeated && !explicitRequest) {
    return null;
  }

  const taskType = failedMatches[0]?.taskType ?? "custom-workflow";

  return {
    suggestedName: `${taskType}-assistant`,
    reason: "Repeated tasks did not reach a confident match with the current Skill registry.",
    triggerExamples: failedMatches.slice(0, 3).map((match) => match.userRequest),
    proposedDescription: `Use for recurring ${taskType} tasks that are not well-covered by the built-in Skills. Avoid using it until examples and safety rules are reviewed by a human.`,
    proposedFiles: [
      `skills/${taskType}-assistant/SKILL.md`,
      `skills/${taskType}-assistant/skill.config.ts`,
      `skills/${taskType}-assistant/examples.md`,
    ],
  };
}
