import type { Requirement } from "@/lib/agent/types";

const pageSignals = [
  ["首页", "Home"],
  ["landing", "Landing"],
  ["登录", "Login"],
  ["注册", "Register"],
  ["仪表盘", "Dashboard"],
  ["后台", "Admin"],
  ["作品", "Portfolio"],
  ["博客", "Blog"],
  ["定价", "Pricing"],
  ["设置", "Settings"],
];

const componentSignals = [
  ["表单", "Form"],
  ["导航", "Navigation"],
  ["侧边栏", "Sidebar"],
  ["卡片", "Card"],
  ["表格", "Table"],
  ["上传", "Uploader"],
  ["搜索", "Search"],
  ["筛选", "Filter"],
  ["图表", "Chart"],
];

const apiSignals = [
  ["登录", "POST /api/auth/login"],
  ["注册", "POST /api/auth/register"],
  ["CRUD", "REST CRUD routes"],
  ["上传", "POST /api/uploads"],
  ["评论", "Comments API"],
  ["订单", "Orders API"],
  ["作品", "Portfolio API"],
];

const dataSignals = [
  ["用户", "users"],
  ["作品", "projects"],
  ["评论", "comments"],
  ["订单", "orders"],
  ["权限", "roles"],
  ["会话", "sessions"],
];

function unique(values: string[]) {
  return [...new Set(values.filter(Boolean))];
}

function collectSignals(input: string, signals: string[][], fallback: string[]) {
  const lowered = input.toLowerCase();
  const matches = signals
    .filter(([keyword]) => lowered.includes(keyword.toLowerCase()))
    .map(([, value]) => value);

  return matches.length > 0 ? unique(matches) : fallback;
}

export function analyzeRequirementText(input: string): Requirement {
  const trimmed = input.trim();
  const pages = collectSignals(trimmed, pageSignals, ["Home", "Workspace"]);
  const components = collectSignals(trimmed, componentSignals, [
    "RequirementInput",
    "TaskTimeline",
    "AgentOutputPanel",
  ]);
  const apiRequirements = collectSignals(trimmed, apiSignals, [
    "POST /api/agent/run",
    "POST /api/agent/plan",
  ]);
  const dataRequirements = collectSignals(trimmed, dataSignals, [
    "agent_runs",
    "agent_tasks",
    "skill_usage",
  ]);

  return {
    id: `req-${Date.now()}`,
    rawInput: trimmed,
    summary:
      trimmed.length > 180
        ? `${trimmed.slice(0, 177)}...`
        : trimmed || "Build an App & Website Development AI Agent MVP.",
    productRequirements: [
      "理解用户需求并拆解为产品、页面、组件、数据和开发任务",
      "生成前端、后端、数据结构、样式和基础测试的安全草稿",
      "遵守当前项目结构、脚本和代码风格",
      "执行可解释的审查、验证和最终报告流程",
      "通过先发现后加载机制自动选择合适 Skill",
    ],
    pages,
    components,
    apiRequirements,
    dataRequirements,
    constraints: [
      "不得硬编码 API Key、token 或密码",
      "不得执行危险 shell 命令或读取敏感系统文件",
      "所有真实密钥只能由用户通过环境变量配置",
      "默认只生成安全草稿，覆盖和破坏性操作需要风险说明",
    ],
    acceptanceCriteria: [
      "API 返回统一 success/data/error/logs 格式",
      "AgentReport 包含 skillUsage、验证结果、审查发现和下一步建议",
      "Skill 系统启动时只读取轻量元数据，被选中后才读取完整 SKILL.md",
      "lint、typecheck、test、build 至少有可调用脚本",
    ],
  };
}
