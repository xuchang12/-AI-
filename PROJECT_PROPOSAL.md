# AI Codex 项目计划书

> 生成日期：2026/05/04
> 项目路径：F:\AI codex

---

## 一、项目概述

**AI Codex** 是一个基于 Next.js 的全栈项目，同时承载两大方向：

| 方向 | 定位 | 当前状态 |
|------|------|---------|
| AI 视觉设计工作台 | 面向服装、家纺、电商的视觉生成平台 | **第一优先级，已 MVP** |
| App & Website Development AI Agent | 辅助开发、审查、验证的 AI Agent 系统 | 底层架构完成，Agent 运行就绪 |

**核心技术栈**

```
Next.js 16.2.4 (App Router) + TypeScript
Tailwind CSS v4
Node.js API Routes
OpenAI-compatible LLM Adapter（环境变量可配置）
SQLite/PostgreSQL-ready 数据库架构（预留）
Metadata-first Skill 发现系统
```

---

## 二、项目架构总览

### 2.1 目录结构

```
F:\AI codex\
├── src/
│   ├── app/                          # Next.js App Router
│   │   ├── page.tsx                  # 首页 → 重定向到 /workspace
│   │   ├── layout.tsx                # 根布局
│   │   ├── workspace/
│   │   │   └── page.tsx              # AI 视觉工作台主页面
│   │   └── api/
│   │       ├── agent/
│   │       │   ├── run/route.ts      # Agent 执行端点
│   │       │   ├── plan/route.ts     # 计划生成端点
│   │       │   └── review/route.ts   # 代码审查端点
│   │       ├── project/summary/     # 项目摘要端点
│   │       ├── visual-skills/       # 视觉 Skill 列表 API
│   │       ├── assets/mock/         # Mock 素材 API
│   │       └── generation/
│   │           ├── run/route.ts      # 生成任务发起
│   │           └── jobs/[id]/        # 任务状态查询
│   ├── components/
│   │   ├── agent/                    # Agent 工作台三栏 UI
│   │   │   ├── AgentWorkbench.tsx
│   │   │   ├── RequestPanel.tsx
│   │   │   ├── OutputPanel.tsx
│   │   │   ├── StatusBar.tsx
│   │   │   └── StepList.tsx
│   │   ├── workspace/                # 视觉设计工作台 UI
│   │   │   ├── WorkspaceShell.tsx    # 工作台整体布局
│   │   │   ├── CanvasStage.tsx       # 中心画布
│   │   │   ├── LeftToolbar.tsx       # 左侧工具栏
│   │   │   ├── SkillPanel.tsx        # Skill 选择面板
│   │   │   ├── AssetPanel.tsx        # 素材库面板
│   │   │   ├── ResultPanel.tsx       # 生成结果面板
│   │   │   ├── RightInspector.tsx    # 右侧属性面板
│   │   │   ├── PromptDock.tsx        # 底部生成控制台
│   │   │   └── TopBar.tsx            # 顶部栏
│   │   └── home/
│   │       └── HomePage.tsx          # 首页
│   └── lib/
│       ├── agent/                    # Agent 核心引擎
│       │   ├── orchestrator.ts       # Agent 编排器（主流程）
│       │   ├── planner.ts            # 项目规划器
│       │   ├── taskExecutor.ts       # 任务执行器
│       │   ├── report.ts            # 最终报告生成
│       │   ├── requirement.ts        # 需求分析
│       │   ├── types.ts              # Agent 类型定义
│       │   └── skills/
│       │       ├── discovery.ts      # Skill 发现
│       │       ├── matcher.ts        # Skill 匹配
│       │       ├── executor.ts       # Skill 执行
│       │       ├── creator.ts        # Skill 创建建议
│       │       └── types.ts          # Skill 类型
│       ├── tools/                   # Agent 安全工具集
│       │   ├── projectTool.ts        # 项目结构分析
│       │   ├── fileTool.ts          # 安全文件操作（严格路径限制）
│       │   ├── codeTool.ts          # 代码生成
│       │   ├── shellTool.ts         # 安全 shell 命令执行
│       │   └── reviewTool.ts        # 静态代码审查
│       ├── prompts/                 # LLM 提示词模板
│       │   ├── requirement-analysis.prompt.ts
│       │   ├── project-planning.prompt.ts
│       │   ├── code-generation.prompt.ts
│       │   ├── bug-fix.prompt.ts
│       │   ├── code-review.prompt.ts
│       │   └── final-report.prompt.ts
│       ├── visual-skills/           # 视觉 Skill 系统
│       │   ├── types.ts             # VisualSkill 类型定义
│       │   ├── registry.ts          # Skill 注册表（已内置5个）
│       │   └── promptBuilder.ts    # 自动 Prompt 构建
│       ├── generation/              # 图片生成服务层
│       │   ├── types.ts            # 生成请求/响应类型
│       │   └── adapters/
│       │       └── mockAdapter.ts  # Mock 适配器（已实现）
│       ├── llm/
│       │   └── openaiClient.ts     # OpenAI 兼容客户端
│       ├── db/
│       │   ├── client.ts           # 数据库适配器
│       │   └── schema.ts           # 数据库 Schema SQL 草稿
│       ├── api/
│       │   └── response.ts         # 统一 API 响应格式
│       └── validation/
│           └── index.ts            # lint/typecheck/test/build 验证
├── skills/                         # Agent 开发 Skill（与视觉 Skill 分离）
│   ├── backend-api/
│   ├── bug-fix/
│   ├── code-review/
│   ├── database-schema/
│   ├── deployment/
│   ├── frontend-ui/
│   └── testing/
├── docs/
│   ├── AI_VISUAL_WORKBENCH_DEVELOPMENT_PLAN.md
│   └── AI_VISUAL_WORKBENCH_IMPLEMENTATION_NOTES.md
├── tests/                           # Node.js 冒烟测试
├── package.json
├── next.config.ts
├── tsconfig.json
└── eslint.config.mjs
```

---

## 三、AI 视觉设计工作台 · 已实现分析

### 3.1 当前 MVP 完成度

**已完成 ✅**

- `/workspace` 画布式工作台页面（WorkspaceShell → CanvasStage）
- 内置 5 个视觉 Skill（服装快速上身、AI 换衣、姿势裂变、详情页制作、AI 视频预留）
- VisualSkill 类型定义与 Registry
- Prompt 自动构建（promptBuilder）
- Mock 素材库 API
- Mock 图片生成任务（mockAdapter）
- 生成结果在画布和右侧面板展示
- Agent 系统（orchestrator、skills、tools、validation）完整就绪

**未完成 ❌**

- 真实模型 API 接入（Nano Banana / 中转 API 适配层）
- 用户登录与积分系统
- 素材上传功能（当前为 mock）
- 项目/画布持久化保存
- AI 视频实际生成
- 详情页排版输出

### 3.2 视觉 Skill 注册表（已内置）

| Skill ID | 名称 | 分类 | 必填输入 | 可选输入 | 状态 |
|----------|------|------|----------|----------|------|
| quick-try-on | 服装快速上身 | fashion | 服装图、模特图 | 配饰、场景、姿势 | mock |
| ai-outfit-change | AI 换衣 | fashion | 服装图、模特图 | 面部、背景、姿势 | mock |
| pose-variation | 姿势裂变 | fashion | 模特图、姿势图 | 风格参考 | mock |
| detail-page | 详情页制作 | commerce | 产品图（最多4张） | 风格参考、文案 | mock |
| ai-video | AI 视频 | video | 首帧/参考图 | 运镜、时长 | planned |

---

## 四、Agent 系统 · 架构分析

### 4.1 Agent 工作流

```
用户请求 → 需求分析 → Skill 发现 → Skill 匹配
  → 规划生成 → 任务执行 → Skill 加载（置信度≥0.75）
  → 草稿文件生成 → 静态审查 → 验证（lint/typecheck/test/build）
  → 失败则触发修复 Skill 循环 → 最终报告
```

### 4.2 安全边界

- `fileTool`：阻止绝对路径、项目逃逸、`.env`、SSH、secret 类文件名、`node_modules`、`.git`、`.next`
- `shellTool`：仅允许白名单命令，阻止破坏性令牌（`rm`、`del`、`Remove-Item`、shell 链式、网络下载）
- 草稿默认写入 `.agent-output/<run-id>/`，不覆盖源码
- Skill 不可跳过审查或验证
- 数据库破坏性操作仅为风险备注，不自动执行

### 4.3 Skill 发现机制

1. 扫描 `skills/` 目录
2. 仅读取 `skill.config.ts` 元数据
3. 验证元数据特异性
4. 按用户请求、阶段、任务类型、文件、脚本、项目上下文、错误和验证状态匹配
5. **置信度 ≥ 0.75 才加载完整 SKILL.md**
6. 所有选中的 Skill 记录到 `AgentState.skillUsage` 和 `logs/skill-usage.log`

---

## 五、技术债务与风险

| 风险项 | 描述 | 优先级 |
|--------|------|--------|
| 模型支持不确定性 | Nano Banana / 中转 API 的换衣稳定性未知 | 高 |
| 模特脸部一致性 | 多图参考时面部特征保持不稳定 | 高 |
| 衣服细节还原 | 版型、纹理、颜色可能失真 | 中 |
| 同步接口超时 | 应优先支持异步任务轮询 | 中 |
| 内容安全 | 需接入生产级内容审核 | 低（规划阶段） |
| 版权/肖像权 | 商品图和人物图的法律合规 | 低（规划阶段） |

---

## 六、开发阶段计划

### 阶段 0：前提确认（启动前必做）

- [ ] 确认 Nano Banana 或中转 API 文档
- [ ] 确认图片上传和存储方案
- [ ] 确认是否需要登录和积分系统
- [ ] 确认第一批公共素材库内容
- [ ] 确认 AI 视频是预留还是先做入口

### 阶段 1：工作台 UI 原型（当前进度 ~70%）

- [x] `/workspace` 工作台页面框架
- [x] 中心画布 CanvasStage（含素材节点和结果节点）
- [ ] 完善左侧工具栏交互
- [x] 右侧 Skill 面板（5 个内置 Skill）
- [ ] 右侧素材库面板（公共/我的素材分类）
- [x] 底部生成控制台 PromptDock
- [ ] 用户体验细节优化

### 阶段 2：视觉 Skill 系统完善

- [ ] 实现输入校验（Skill 必填/可选字段校验）
- [ ] 完善 promptBuilder（多图组合、风格参数、负提示词）
- [ ] Skill 状态切换（mock → real adapter）
- [ ] Skill 配置面板 UI（不同 Skill 不同参数）

### 阶段 3：生成任务系统

- [ ] 实现 `POST /api/generation/run`
- [ ] 任务状态机（queued → running → completed/failed）
- [ ] Job 轮询和结果展示
- [ ] 失败重试机制
- [ ] 生成历史记录

### 阶段 4：接入真实模型 API

- [ ] 实现 Nano Banana Adapter 或中转 API Adapter
- [ ] 多图参考输入支持
- [ ] 异步任务轮询
- [ ] 模型返回结果标准化
- [ ] raw response 记录（方便调试）
- [ ] 积分消耗记录（服务端完成）

### 阶段 5：素材与项目管理

- [ ] 真实图片上传功能（文件类型/大小/数量限制）
- [ ] 我的素材管理（上传、删除、分类）
- [ ] 公共素材库
- [ ] 项目画布状态保存（save/restore）
- [ ] 生成历史与结果管理

### 阶段 6：商业化基础（后期）

- [ ] 用户登录与注册
- [ ] 用户空间与积分系统
- [ ] 任务消耗规则配置
- [ ] 会员/套餐预留
- [ ] 内容安全审核接入

---

## 七、第一轮开发优先级

### 最高优先级（当前冲刺）

1. 工作台 UI 细节完善（拖拽、选中、交互反馈）
2. 生成任务完整闭环（提交 → 状态 → 结果 → 画布展示）
3. Skill 配置面板（不同 Skill 不同参数输入界面）
4. 素材库面板（公共/我的素材切换、搜索）

### 第二优先级

1. 真实 Nano Banana / 中转 API Adapter 实现
2. 任务状态轮询机制
3. 生成历史面板
4. 输入校验与错误提示

### 第三优先级

1. 用户登录与积分系统
2. 公共素材库图片准备
3. AI 视频入口（界面预留 + 接口预留）
4. 项目保存与恢复

---

## 八、关键下一步具体任务

```
1. 创建 /workspace 页面完整 UI 闭环
2. 创建 visual-skills 类型和内置 Skill 注册表（已完成）
3. 创建 generation 模型适配层（mock 已完成，真实 Adapter 待实现）
4. 创建 mock 生成 API（已完成）
5. 重构首页，重定向到 /workspace（首页已完成）
6. 接入真实 Nano Banana 或中转 API
7. 实现用户登录与积分系统
```

---

## 九、当前项目与后续演进

当前项目已有完整基础设施，建议演进方式：

- 保留现有 Agent 架构文档和工具模块（`src/lib/agent/`、`skills/`）
- 视觉 Skill 与开发 Agent 的 Skill 完全分离（`src/lib/visual-skills/` vs `skills/`）
- 新增 `src/lib/generation/adapters/` 存放各类模型适配器
- 先用 mock adapter 完成 UI 闭环，再切换真实 API
- `/workspace` 作为第一个真实产品页面，Agent 作为辅助工具页面

---

*本计划书基于 `F:\AI codex` 项目代码结构分析生成，如有调整请更新本文档。*
