# AI 视觉设计工作台 MVP 实现说明

## 已完成的第一阶段内容

本阶段已经把项目从开发 Agent 演示页推进为 AI 视觉设计工作台 Web 版的可运行 MVP。

入口：

- `/`：自动跳转到 `/workspace`
- `/workspace`：AI 视觉设计工作台主界面

## 新增模块

### 视觉 Skill

目录：

```text
src/lib/visual-skills/
  types.ts
  registry.ts
  promptBuilder.ts
```

已内置：

- `quick-try-on`：服装快速上身
- `ai-outfit-change`：AI 换衣
- `pose-variation`：姿势裂变
- `detail-page`：详情页制作
- `ai-video`：AI 视频预留入口

### 生成系统

目录：

```text
src/lib/generation/
  types.ts
  generationService.ts
  jobStore.ts
  adapters/
    mockAdapter.ts
    nanoBananaAdapter.ts
    proxyAdapter.ts
```

当前默认使用 `mock` adapter，真实模型接入点已经预留：

- `NANO_BANANA_API_KEY`
- `NANO_BANANA_BASE_URL`
- `IMAGE_PROXY_API_KEY`
- `IMAGE_PROXY_BASE_URL`
- `DEFAULT_IMAGE_PROVIDER`

### API

新增：

- `GET /api/visual-skills`
- `GET /api/assets/mock`
- `POST /api/generation/run`
- `GET /api/generation/jobs`
- `GET /api/generation/jobs/[id]`

### UI

目录：

```text
src/components/workspace/
  WorkspaceShell.tsx
  TopBar.tsx
  LeftToolbar.tsx
  CanvasStage.tsx
  RightInspector.tsx
  SkillPanel.tsx
  AssetPanel.tsx
  ResultPanel.tsx
  PromptDock.tsx
```

## 当前用户流程

1. 打开 `/workspace`。
2. 默认选中 AI 换衣。
3. 右侧可以选择 Skill、公共素材、查看结果。
4. 可以点击素材选择，也可以把素材拖进画布。
5. 底部输入补充描述。
6. 点击“立即生成”。
7. mock adapter 返回生成结果。
8. 结果出现在画布和右侧结果面板。

## 下一步开发重点

1. 接入真实 Nano Banana 或中转 API 文档。
2. 把本地上传素材从 data URL 改为服务端上传和存储。
3. 增加画布节点拖动、缩放、连线和删除。
4. 给不同 Skill 做专用参数表单。
5. 增加项目保存、历史记录和用户素材库。
