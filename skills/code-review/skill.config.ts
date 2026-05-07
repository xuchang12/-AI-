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
  name: "code-review",
  description:
    "Use this Skill after code generation, when the user asks to review code, or when validation reports warnings around bugs, types, edge cases, security, performance, or maintainability. Avoid it during early requirement analysis before code or files exist.",
  triggers: ["审查", "review", "检查代码", "安全风险", "类型错误", "bug", "性能问题", "lint", "validation"],
  useWhen: ["Review generated code", "Analyze validation warnings", "Check security and edge cases"],
  avoidWhen: ["Initial requirement analysis with no code", "Pure deployment instructions", "Pure visual brainstorming"],
  inputSchema: { type: "object" },
  outputSchema: { type: "object" },
  priority: 75,
  relatedCommands: ["npm run lint", "npm run typecheck"],
};

export default skillConfig;
