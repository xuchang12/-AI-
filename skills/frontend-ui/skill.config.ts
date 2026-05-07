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
  name: "frontend-ui",
  description:
    "Use this Skill when the user asks for pages, dashboards, landing pages, login screens, portfolios, admin interfaces, responsive layouts, UI components, or Tailwind styling. Avoid it for pure API, database migration, or deployment-only tasks.",
  triggers: ["做一个登录页", "首页", "仪表盘", "作品集", "官网", "后台管理", "Tailwind", "响应式", "页面", "组件"],
  useWhen: ["Generate or refine frontend pages", "Design interactive UI components", "Apply responsive Tailwind styling"],
  avoidWhen: ["Pure backend API work", "Database migration only", "Deployment troubleshooting without UI changes"],
  inputSchema: { type: "object" },
  outputSchema: { type: "object" },
  priority: 90,
  requiredFiles: ["src/app/page.tsx"],
  relatedCommands: ["npm run lint", "npm run build"],
};

export default skillConfig;
