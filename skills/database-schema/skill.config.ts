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
  name: "database-schema",
  description:
    "Use this Skill when the user mentions tables, entities, relations, users, orders, projects, comments, permissions, storage, migrations, indexes, or database modeling. Avoid it for static frontend pages, style-only changes, or API behavior without persistence.",
  triggers: ["数据库", "schema", "用户表", "订单表", "作品表", "评论", "权限", "数据存储", "migration", "SQLite", "PostgreSQL"],
  useWhen: ["Design entities and relationships", "Draft SQL schema or migration plan", "Plan persistence for API features"],
  avoidWhen: ["Pure static frontend page", "Style-only component work", "No persistence requirement"],
  inputSchema: { type: "object" },
  outputSchema: { type: "object" },
  priority: 80,
  requiredFiles: ["src/lib/db"],
  relatedCommands: ["npm run typecheck", "npm test"],
};

export default skillConfig;
