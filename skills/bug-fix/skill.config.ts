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
  name: "bug-fix",
  description:
    "Use this Skill when lint, typecheck, tests, build, runtime logs, stack traces, or pasted error messages indicate a concrete failure. Avoid it when there is no error context or the user is only asking for new feature planning.",
  triggers: ["报错", "失败", "build failed", "TypeError", "SyntaxError", "lint", "typecheck", "test failed", "stack trace", "修复"],
  useWhen: ["Validation failed", "User pasted error logs", "Runtime or build failure needs root cause analysis"],
  avoidWhen: ["No error logs or failing behavior", "New feature planning only", "Pure visual design request"],
  inputSchema: { type: "object" },
  outputSchema: { type: "object" },
  priority: 88,
  relatedCommands: ["npm run lint", "npm run typecheck", "npm test", "npm run build"],
};

export default skillConfig;
