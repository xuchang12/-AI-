export interface AgentSkill {
  name: string;
  description: string;
  triggers: string[];
  useWhen: string[];
  avoidWhen: string[];
  inputSchema: unknown;
  outputSchema: unknown;
  priority: number;
  requiredFiles?: string[];
  relatedCommands?: string[];
}

export const skillConfig: AgentSkill = {
  name: "testing",
  description:
    "Use this Skill to add or run tests for APIs, tool functions, validation logic, Agent core behavior, form validation, and edge cases. Avoid it for pure visual mockups where no logic or acceptance criteria can be tested yet.",
  triggers: ["测试", "test", "单元测试", "边界用例", "coverage", "验证", "表单校验", "API 测试"],
  useWhen: ["Generate tests for utilities or APIs", "Run existing test scripts", "Add edge-case coverage after implementation"],
  avoidWhen: ["Pure static visual mockup", "No testable behavior yet", "Deployment-only documentation"],
  inputSchema: { type: "object" },
  outputSchema: { type: "object" },
  priority: 70,
  relatedCommands: ["npm test", "npm run typecheck"],
};

export default skillConfig;
