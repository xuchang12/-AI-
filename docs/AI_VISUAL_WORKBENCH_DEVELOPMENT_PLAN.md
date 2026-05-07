# AI 视觉设计工作台 Web 版开发架构与前期计划书

## 1. 项目定位

本项目要开发一个面向服装、家纺、电商视觉生产的 AI 设计工作台 Web 应用。它不是普通 AI 绘图站，也不是只靠用户写提示词的聊天工具，而是把复杂的图片生成、换装、姿势裂变、详情页制作等能力封装成可直接使用的功能模块。

核心目标是：

> 用户只需要上传或拖入图片，选择功能模块，例如 AI 换衣、服装快速上身、姿势裂变、详情页制作，系统自动完成提示词、参数、模型调用和结果生成。

产品第一阶段重点服务以下场景：

- 服装商品图快速上模特。
- 模特换装。
- 固定面部、固定背景、参考姿势的换装。
- 家纺或商品详情页视觉生成。
- 未来扩展到 AI 视频和批量电商素材生产。

## 2. 产品形态

应用采用“画布工作台 + 功能 Skill + 素材库 + 生成控制台”的结构。

```mermaid
flowchart TD
  User["用户"]
  Canvas["中心画布"]
  SkillPanel["功能 Skill 面板"]
  AssetPanel["素材库 / 我的素材 / 公共素材"]
  PromptBar["底部生成控制台"]
  GenerationAPI["生成任务 API"]
  ModelAdapter["模型适配层"]
  Provider["Nano Banana / 中转 API / 其他模型"]

  User --> Canvas
  User --> SkillPanel
  User --> AssetPanel
  User --> PromptBar
  SkillPanel --> GenerationAPI
  Canvas --> GenerationAPI
  AssetPanel --> GenerationAPI
  PromptBar --> GenerationAPI
  GenerationAPI --> ModelAdapter
  ModelAdapter --> Provider
  Provider --> GenerationAPI
  GenerationAPI --> Canvas
```

## 3. MVP 要做什么

第一版 MVP 不直接追求完整商业闭环，而是先证明“功能 Skill + 图片输入 + 自动生成”的核心体验成立。

### 3.1 MVP 页面

- 工作台首页。
- 项目画布页。
- 素材库面板。
- 生成历史面板。
- 任务详情/结果预览面板。

### 3.2 MVP 功能

- 图片上传与拖拽放置。
- 画布中展示素材节点和生成结果节点。
- 选择内置视觉 Skill。
- 根据 Skill 自动判断需要哪些输入图。
- 根据输入图和 Skill 生成内部 prompt。
- 调用 mock 模型或真实中转 API。
- 展示生成状态：等待中、生成中、成功、失败。
- 保存任务记录和结果记录。

### 3.3 MVP 内置 Skills

第一阶段内置以下视觉 Skill：

| Skill | 用途 | 必填输入 | 可选输入 | 输出 |
| --- | --- | --- | --- | --- |
| 服装快速上身 | 把服装穿到模特身上，生成搭配图 | 服装图、模特图 | 配饰、场景、姿势、文本 | 成品图 |
| AI 换衣 | 保持模特或人物主体，替换服装 | 服装图、模特图 | 面部图、背景图、姿势图 | 成品图 |
| 固定面部换衣 | 保持人物脸部一致，替换服装 | 面部图、服装图 | 背景图、姿势图 | 成品图 |
| 姿势裂变 | 基于模特图和姿势参考生成新姿态 | 模特图、姿势图 | 风格参考 | 成品图 |
| 详情页制作 | 基于产品图生成商品详情页视觉 | 产品图 | 风格参考、文案配置 | 详情页长图或分屏图 |
| AI 视频 | 后续扩展视频生成 | 首帧图或参考图 | 运镜、时长、风格 | 视频 |

## 4. 技术架构

建议使用当前项目已有基础：

- Next.js App Router
- TypeScript
- Tailwind CSS
- Node.js API Routes
- 服务端模型适配层
- 本地 mock 数据，后续接 SQLite/PostgreSQL

### 4.1 前端架构

```text
src/
  app/
    page.tsx
    workspace/
      page.tsx
    api/
  components/
    workspace/
      WorkspaceShell.tsx
      CanvasStage.tsx
      LeftToolbar.tsx
      SkillPanel.tsx
      AssetPanel.tsx
      PromptDock.tsx
      GenerationResultCard.tsx
      UploadDropzone.tsx
  lib/
    visual-skills/
    generation/
    assets/
    jobs/
```

前端核心组件：

- `WorkspaceShell`：整体工作台布局。
- `CanvasStage`：中心画布，负责素材节点和结果节点。
- `LeftToolbar`：工作台、工具箱、模板、作品、积分、帮助入口。
- `SkillPanel`：AI 换衣、姿势裂变、详情页制作等功能。
- `AssetPanel`：公共素材、我的素材、搜索、分类。
- `PromptDock`：底部输入框、模式选择、生成数量、提交按钮。
- `UploadDropzone`：图片拖拽上传。
- `GenerationResultCard`：生成结果展示和操作。

### 4.2 后端架构

```text
src/lib/generation/
  types.ts
  generationService.ts
  adapters/
    mockAdapter.ts
    nanoBananaAdapter.ts
    proxyAdapter.ts

src/lib/visual-skills/
  types.ts
  registry.ts
  promptBuilder.ts
  skills/
    ai-outfit-change.ts
    quick-try-on.ts
    pose-variation.ts
    detail-page.ts

src/app/api/
  assets/upload/route.ts
  generation/run/route.ts
  generation/jobs/[id]/route.ts
  visual-skills/route.ts
```

后端核心职责：

- 接收前端提交的 Skill、素材、参数。
- 校验 Skill 输入是否完整。
- 根据 Skill 构造内部 prompt 和模型参数。
- 调用 Nano Banana 或中转 API。
- 保存任务状态和结果。
- 返回统一 API 响应格式。

## 5. 视觉 Skill 系统设计

视觉 Skill 是本项目的核心。它面向终端用户，而不是开发 Agent。

### 5.1 Skill 数据结构

```ts
export interface VisualSkill {
  id: string;
  name: string;
  description: string;
  category: "fashion" | "commerce" | "image-edit" | "video";
  requiredInputs: VisualSkillInput[];
  optionalInputs: VisualSkillInput[];
  outputType: "image" | "video" | "detail-page";
  defaultModel: string;
  defaultParams: Record<string, unknown>;
  promptTemplate: string;
  negativePrompt?: string;
  examples: VisualSkillExample[];
}

export interface VisualSkillInput {
  id: string;
  label: string;
  type: "garment" | "model" | "face" | "background" | "pose" | "product" | "style" | "text";
  required: boolean;
  maxCount?: number;
}
```

### 5.2 Skill 执行流程

```mermaid
sequenceDiagram
  participant U as 用户
  participant UI as 工作台 UI
  participant S as Visual Skill
  participant API as Generation API
  participant M as Model Adapter
  participant P as Nano Banana/中转 API

  U->>UI: 拖入服装图和模特图
  U->>UI: 选择 AI 换衣
  UI->>S: 校验所需输入
  S->>S: 自动生成 prompt 和参数
  S->>API: 创建生成任务
  API->>M: 调用模型适配器
  M->>P: 请求生成图片
  P-->>M: 返回图片 URL 或文件
  M-->>API: 标准化结果
  API-->>UI: 返回任务结果
  UI-->>U: 画布展示成品图
```

### 5.3 用户不需要写提示词

用户看到的是：

```text
上传服装图
上传模特图
选择 AI 换衣
点击立即生成
```

系统内部完成：

```text
识别输入角色
组合 prompt
选择模型
设置尺寸、风格、参考图权重
调用 API
生成结果
```

## 6. 模型 API 接入设计

第一阶段建议同时保留 mock 和真实接口。

```ts
export interface ImageGenerationAdapter {
  name: string;
  generateImage(input: ImageGenerationRequest): Promise<ImageGenerationResult>;
}

export interface ImageGenerationRequest {
  prompt: string;
  negativePrompt?: string;
  inputImages: Array<{
    role: string;
    url: string;
  }>;
  model: string;
  width?: number;
  height?: number;
  count?: number;
  params?: Record<string, unknown>;
}

export interface ImageGenerationResult {
  jobId: string;
  status: "queued" | "running" | "completed" | "failed";
  images: Array<{
    url: string;
    width?: number;
    height?: number;
  }>;
  rawResponse?: unknown;
}
```

### 6.1 Nano Banana / 中转 API 前期需要确认

开发前必须确认这些信息：

- API Base URL。
- 鉴权方式：Bearer Token、Header Key、签名，还是账号代理。
- 图片输入方式：URL、Base64、multipart upload，还是先上传再传 asset id。
- 返回方式：同步返回图片，还是异步 job id。
- 是否支持多图参考。
- 是否支持图像编辑、局部编辑、换装、姿势参考。
- 是否支持固定脸部、固定背景、风格参考。
- 输出尺寸限制。
- 并发限制和频率限制。
- 失败错误码。
- 价格/积分消耗规则。
- 内容安全限制。

## 7. 数据模型规划

MVP 可以先使用内存或 JSON mock，正式开发建议使用 SQLite 起步，后续切 PostgreSQL。

核心表：

```text
users
assets
projects
canvas_nodes
visual_skills
generation_jobs
generation_results
credit_transactions
```

### 7.1 关键字段

`assets`

- `id`
- `user_id`
- `type`: garment/model/face/background/pose/product/style/result
- `url`
- `thumbnail_url`
- `metadata_json`
- `created_at`

`generation_jobs`

- `id`
- `user_id`
- `project_id`
- `skill_id`
- `status`
- `input_json`
- `prompt`
- `model`
- `provider`
- `error`
- `created_at`
- `updated_at`

`generation_results`

- `id`
- `job_id`
- `asset_id`
- `url`
- `metadata_json`

## 8. API 规划

统一响应格式：

```json
{
  "success": true,
  "data": {},
  "error": null,
  "logs": []
}
```

建议 API：

- `GET /api/visual-skills`：返回可用功能 Skill。
- `POST /api/assets/upload`：上传素材。
- `GET /api/assets`：获取素材库。
- `POST /api/generation/run`：创建生成任务。
- `GET /api/generation/jobs/:id`：查询任务状态。
- `POST /api/generation/jobs/:id/cancel`：取消任务。
- `GET /api/projects/:id/canvas`：获取画布状态。
- `POST /api/projects/:id/canvas`：保存画布状态。

## 9. 安全和合规要求

- API Key 只能存放在服务端环境变量中。
- 前端不能暴露模型供应商密钥。
- 上传文件必须限制类型、大小和数量。
- 图片 URL 不能允许读取内网地址，避免 SSRF。
- 所有生成任务要记录用户、输入、模型、耗时和错误。
- 积分扣费必须在服务端完成。
- 生产环境需要接入内容安全审核。
- 用户素材需要区分私有素材和公共素材。
- 删除素材和结果需要二次确认。

## 10. UI 风格方向

参考素材显示，产品应采用专业设计工具风格：

- 大面积画布。
- 点阵背景。
- 左侧窄工具栏。
- 右侧功能配置和素材库。
- 底部生成控制台。
- 深色模式优先，但可以保留浅色画布模式。
- 操作按钮要清晰，避免营销页风格。

第一阶段主界面建议：

```text
┌──────────────────────────────────────────┐
│ 顶部：项目名 / 撤销重做 / 缩放 / 积分 / 账号 │
├──────┬────────────────────────┬──────────┤
│ 左栏 │        中心画布         │  右侧面板 │
│ 工具 │   素材节点 / 结果节点   │ Skill配置 │
│ 模板 │   拖拽上传 / 预览       │ 素材库    │
├──────┴────────────────────────┴──────────┤
│ 底部：描述输入 / 模式 / 数量 / 立即生成      │
└──────────────────────────────────────────┘
```

## 11. 开发阶段计划

### 阶段 0：前提确认

- 确认 Nano Banana 或中转 API 文档。
- 确认图片上传和存储方案。
- 确认是否需要登录和积分。
- 确认第一批公共素材。
- 确认 MVP 只做图片，AI 视频作为预留还是先做入口。

### 阶段 1：工作台 UI 原型

- 创建 `/workspace` 页面。
- 实现左侧工具栏。
- 实现中心画布。
- 实现右侧 Skill 面板和素材库。
- 实现底部生成控制台。
- 使用 mock 数据展示完整流程。

### 阶段 2：视觉 Skill 系统

- 实现 `VisualSkill` 类型。
- 实现 Skill Registry。
- 实现 AI 换衣、快速上身、姿势裂变 Skill。
- 实现 prompt builder。
- 实现输入校验。

### 阶段 3：生成任务系统

- 实现 `POST /api/generation/run`。
- 实现 mock adapter。
- 实现 job 状态和结果展示。
- 实现失败提示和重试。

### 阶段 4：接入真实模型

- 实现 Nano Banana 或中转 API adapter。
- 支持多图输入。
- 支持异步任务轮询。
- 标准化模型返回结果。
- 记录 raw response 方便调试。

### 阶段 5：素材与项目管理

- 上传素材。
- 我的素材。
- 公共素材。
- 项目画布保存。
- 生成历史。

### 阶段 6：商业化基础

- 登录。
- 用户空间。
- 积分系统。
- 任务消耗规则。
- 会员/套餐预留。

## 12. 第一轮开发优先级

最高优先级：

1. `/workspace` 工作台页面。
2. 画布 + 上传卡片 + 结果卡片。
3. 右侧 AI 换衣 Skill 配置。
4. 底部生成控制台。
5. mock 生成流程。

第二优先级：

1. 视觉 Skill Registry。
2. Nano Banana adapter 接口。
3. 素材库结构。
4. 任务状态机。

第三优先级：

1. 详情页制作。
2. 公共素材库。
3. 项目保存。
4. 积分系统。
5. AI 视频入口。

## 13. 需要提前准备的资料

开发前最好准备：

- Nano Banana 或中转 API 文档。
- API Key 获取方式和测试额度。
- 3 到 5 组服装图。
- 3 到 5 组模特图。
- 2 到 3 组面部参考图。
- 2 到 3 组姿势参考图。
- 2 到 3 组背景图。
- 详情页风格参考图。
- 目标输出比例：1:1、3:4、4:5、9:16、16:9。
- 是否需要 logo、产品名和品牌视觉规范。

## 14. 关键风险

- 模型是否真正支持稳定换衣和多图参考。
- 模特脸部一致性可能不稳定。
- 衣服细节、纹理和版型还原可能不稳定。
- 上传大图会影响速度和成本。
- 同步接口可能导致请求超时，应优先支持异步任务。
- 真实生产要处理版权、肖像权和商品图授权。
- 用户体验不能依赖复杂 prompt，否则产品优势会下降。

## 15. 当前项目与这个计划的关系

当前 `F:\AI codex` 已经有一个 Next.js + TypeScript 基础项目，以及一个开发 Agent MVP。接下来可以在这个项目基础上新增 AI 视觉工作台模块。

建议演进方式：

- 保留现有 Agent 架构文档和工具模块。
- 新增 `src/lib/visual-skills`，不要和开发 Agent 的 `skills/` 混在一起。
- 新增 `/workspace` 页面作为第一个真实产品页面。
- 新增 `src/lib/generation` 作为模型 API 中转层。
- 先用 mock adapter 完成 UI 闭环，再切换真实 API。

## 16. 下一步具体开发任务

下一步可以直接开始做：

1. 创建 `/workspace` 页面。
2. 创建 `visual-skills` 类型和内置 Skill 注册表。
3. 创建 `generation` 模型适配层。
4. 创建 mock 生成 API。
5. 重构首页，让它进入 AI 视觉工作台，而不是开发 Agent 演示页。

建议第一版交付目标：

> 用户打开 Web 应用，进入画布，拖入服装图和模特图，选择 AI 换衣，点击立即生成，系统返回一张 mock 成品图并在画布上显示完整任务流程。
