# AI 视觉设计工作台 + Development Agent

一个 Next.js 全栈项目。当前包含两个方向：

- AI 视觉设计工作台 Web 版：面向服装、家纺和电商视觉生成，已作为当前第一项目启动。
- App & Website Development AI Agent：用于后续辅助开发、审查、验证和 Skill 编排。

## 技术栈

- Next.js App Router + TypeScript
- Tailwind CSS v4
- Node.js API routes
- OpenAI-compatible LLM adapter, configured by environment variables
- Replaceable database adapter with SQLite/PostgreSQL-ready schema draft
- Metadata-first Skill discovery system

## 安装

```bash
npm install
```

## 环境变量

复制 `.env.example` 并填写真实值。不要提交真实 `.env` 文件。

```bash
OPENAI_API_KEY=
OPENAI_MODEL=
OPENAI_BASE_URL=https://api.openai.com/v1
DATABASE_URL=
```

MVP 在未配置 LLM 时会使用本地结构化规则生成需求分析和计划。

## 本地运行

```bash
npm run dev
```

打开 `http://localhost:3000`，首页会进入 `/workspace`。

如果希望固定使用当前预览端口：

```bash
npm run dev:ui
```

打开 `http://localhost:3001`。Next.js 会在修改 UI 文件后自动热更新。

## AI 视觉设计工作台

当前第一阶段已实现：

- `/workspace` 画布式工作台。
- 内置视觉 Skills：服装快速上身、AI 换衣、姿势裂变、详情页制作、AI 视频预留。
- mock 素材库。
- mock 图片生成任务。
- Nano Banana / 中转 API Adapter 预留。
- 生成结果出现在画布和右侧结果面板。

相关文档：

- `docs/AI_VISUAL_WORKBENCH_DEVELOPMENT_PLAN.md`
- `docs/AI_VISUAL_WORKBENCH_IMPLEMENTATION_NOTES.md`

## 如何使用 Agent

在中间输入框描述你想做的网站或 App，例如：

```text
帮我做一个带登录、作品展示、后台管理和基础 API 的艺术家个人网站。
```

- `Run Agent` 会执行需求分析、Skill 匹配、任务拆解、安全草稿生成、静态审查和 dry-run 验证。
- `Plan Only` 只生成需求、计划和候选 Skill，不写草稿文件。
- 生成草稿默认写入 `.agent-output/<run-id>/`，避免直接覆盖源码。

## API

所有 API 都返回统一格式：

```json
{
  "success": true,
  "data": {},
  "error": null,
  "logs": []
}
```

已实现端点：

- `POST /api/agent/run`
- `POST /api/agent/plan`
- `POST /api/agent/review`
- `GET /api/project/summary`

## 当前 MVP 能力

- 分析当前 Next.js 项目结构、脚本、路由和组件目录。
- 将用户需求拆成产品需求、页面、组件、API、数据和验收标准。
- 通过 `skills/*/skill.config.ts` 先发现轻量元数据。
- 置信度达到阈值后才加载对应 `SKILL.md`。
- 生成前端、API、数据库 schema 和测试草稿。
- 使用静态规则审查硬编码密钥、危险命令、动态执行和宽松类型。
- 提供 lint、typecheck、test、build 验证入口。

## 后续可扩展方向

- 接入真实 LLM streaming 和工具调用回合。
- 增加文件 diff 审批后再应用到源码。
- 用 SQLite 或 PostgreSQL 持久化 Agent run、task 和 skill usage。
- 接入 GitHub PR、CI 状态和 Vercel 预览部署。
- 用 embeddings 做 Skill 语义匹配，但保留先发现后加载机制。
