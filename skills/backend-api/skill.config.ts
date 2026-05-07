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
  name: "backend-api",
  description:
    "Use this Skill for REST APIs, Next.js route handlers, server actions, authentication endpoints, CRUD operations, uploads, validation, and integration boundaries. Avoid it when the request is only visual UI, only schema design, or only deployment documentation.",
  triggers: ["API", "接口", "登录", "注册", "CRUD", "上传", "鉴权", "server action", "route handler", "后端"],
  useWhen: ["Design API routes", "Implement request validation", "Define server-side mutation boundaries"],
  avoidWhen: ["Pure visual layout", "Database schema without endpoint behavior", "Deployment-only task"],
  inputSchema: { type: "object" },
  outputSchema: { type: "object" },
  priority: 85,
  requiredFiles: ["src/app/api"],
  relatedCommands: ["npm run typecheck", "npm test"],
};

export default skillConfig;
