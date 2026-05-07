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
  name: "deployment",
  description:
    "Use this Skill when the user explicitly mentions deployment targets such as Vercel, Netlify, Docker, servers, production, environment variables, build output, or going live. Avoid it during local MVP feature work unless the user clearly asks to deploy.",
  triggers: ["部署", "上线", "Vercel", "Netlify", "Docker", "服务器", "production", "环境变量", "域名", "CI"],
  useWhen: ["Generate deployment docs", "Plan environment variables", "Diagnose deployment build issues"],
  avoidWhen: ["Local-only MVP implementation", "Pure frontend component work", "Database design without release target"],
  inputSchema: { type: "object" },
  outputSchema: { type: "object" },
  priority: 60,
  relatedCommands: ["npm run build"],
};

export default skillConfig;
