"use client";

import { useEffect, useMemo, useState } from "react";
import { CanvasStage } from "@/components/workspace/CanvasStage";
import { LeftToolbar } from "@/components/workspace/LeftToolbar";
import { PromptDock } from "@/components/workspace/PromptDock";
import { RightInspector } from "@/components/workspace/RightInspector";
import { TopBar } from "@/components/workspace/TopBar";
import type { CanvasNode, WorkspaceState, WorkspaceTab } from "@/components/workspace/types";
import type { ApiResponse } from "@/lib/api/response";
import type { GenerationJob } from "@/lib/generation/types";
import type { SkillAssetInput, VisualSkill } from "@/lib/visual-skills/types";

const initialState: WorkspaceState = {
  skills: [],
  assets: [],
  selectedSkillId: "ai-outfit-change",
  selectedAssetIds: ["asset-garment-rose", "asset-model-studio"],
  nodes: [],
  jobs: [],
  prompt: "保持衣服纹理和版型，棚拍光线，干净高级的电商商品图。",
  activeTab: "skills",
  status: "Ready",
  isGenerating: false,
};

function createAssetNode(asset: SkillAssetInput, x: number, y: number): CanvasNode {
  return {
    id: `node-${asset.id}-${Date.now()}`,
    kind: "asset",
    title: asset.name,
    subtitle: asset.type,
    imageUrl: asset.url,
    x: Math.max(24, Math.round(x - 110)),
    y: Math.max(90, Math.round(y - 110)),
  };
}

export function WorkspaceShell() {
  const [state, setState] = useState<WorkspaceState>(initialState);
  const selectedAssets = useMemo(
    () => state.assets.filter((asset) => state.selectedAssetIds.includes(asset.id)),
    [state.assets, state.selectedAssetIds],
  );

  useEffect(() => {
    async function loadWorkspaceData() {
      const [skillsResponse, assetsResponse] = await Promise.all([
        fetch("/api/visual-skills").then((response) => response.json() as Promise<ApiResponse<{ skills: VisualSkill[] }>>),
        fetch("/api/assets/mock").then((response) => response.json() as Promise<ApiResponse<{ assets: SkillAssetInput[] }>>),
      ]);

      setState((current) => ({
        ...current,
        skills: skillsResponse.data?.skills ?? [],
        assets: assetsResponse.data?.assets ?? [],
        status: "Mock assets and visual skills loaded",
      }));
    }

    void loadWorkspaceData().catch((error: unknown) => {
      setState((current) => ({
        ...current,
        status: error instanceof Error ? error.message : String(error),
      }));
    });
  }, []);

  function toggleAsset(assetId: string) {
    setState((current) => {
      const selected = current.selectedAssetIds.includes(assetId);
      return {
        ...current,
        selectedAssetIds: selected
          ? current.selectedAssetIds.filter((item) => item !== assetId)
          : [...current.selectedAssetIds, assetId],
      };
    });
  }

  function addUploadedAsset(asset: SkillAssetInput) {
    setState((current) => ({
      ...current,
      assets: [asset, ...current.assets],
      selectedAssetIds: [asset.id, ...current.selectedAssetIds],
      activeTab: "assets",
      status: `Added ${asset.name}`,
    }));
  }

  function dropAsset(asset: SkillAssetInput, x: number, y: number) {
    setState((current) => ({
      ...current,
      nodes: [...current.nodes, createAssetNode(asset, x, y)],
      selectedAssetIds: current.selectedAssetIds.includes(asset.id) ? current.selectedAssetIds : [...current.selectedAssetIds, asset.id],
      status: `${asset.name} added to canvas`,
    }));
  }

  async function generate() {
    setState((current) => ({
      ...current,
      isGenerating: true,
      status: "Generating with mock adapter",
      activeTab: "results",
    }));

    const response = await fetch("/api/generation/run", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        skillId: state.selectedSkillId,
        assets: selectedAssets,
        userPrompt: state.prompt,
        provider: "mock",
      }),
    });
    const payload = (await response.json()) as ApiResponse<{
      job: GenerationJob | null;
      validationError: string | null;
    }>;

    if (!payload.success || !payload.data?.job) {
      setState((current) => ({
        ...current,
        isGenerating: false,
        status: payload.error ?? "Generation failed",
      }));
      return;
    }

    const job = payload.data.job;
    const resultNodes: CanvasNode[] = job.images.map((image, index) => ({
      id: `result-${image.id}`,
      kind: "result",
      title: `生成结果 ${index + 1}`,
      subtitle: job.skillId,
      imageUrl: image.url,
      x: 470 + index * 250,
      y: 230,
    }));

    setState((current) => ({
      ...current,
      isGenerating: false,
      status: `Generated ${job.images.length} image(s)`,
      jobs: [job, ...current.jobs],
      nodes: [...current.nodes, ...resultNodes],
    }));
  }

  function setActiveTab(tab: WorkspaceTab) {
    setState((current) => ({ ...current, activeTab: tab }));
  }

  return (
    <main className="relative flex min-h-screen flex-col overflow-hidden bg-[#050609] text-white lg:h-screen lg:min-h-[760px]">
      <div className="pointer-events-none absolute inset-0 studio-grid opacity-[0.09]" />
      <div className="pointer-events-none absolute inset-0 bg-[linear-gradient(135deg,rgba(255,255,255,0.06)_0%,transparent_28%,rgba(103,232,249,0.05)_52%,transparent_78%)]" />
      <TopBar projectName="新项目 · 04/29 视觉工作台" status={state.status} />
      <div className="relative flex min-h-0 flex-1 max-lg:flex-col">
        <LeftToolbar
          active={state.activeTab === "assets" ? "templates" : state.activeTab === "results" ? "projects" : "workspace"}
          onSelect={(tool) => {
            if (tool === "templates") setActiveTab("assets");
            if (tool === "projects") setActiveTab("results");
            if (tool === "skills" || tool === "workspace") setActiveTab("skills");
          }}
        />
        <div className="relative flex min-w-0 flex-1 max-lg:min-h-[520px]">
          <CanvasStage nodes={state.nodes} selectedAssetIds={state.selectedAssetIds} onDropAsset={dropAsset} />
          <PromptDock
            prompt={state.prompt}
            isGenerating={state.isGenerating}
            selectedAssetCount={state.selectedAssetIds.length}
            onChangePrompt={(prompt) => setState((current) => ({ ...current, prompt }))}
            onGenerate={() => void generate()}
          />
        </div>
        <RightInspector
          activeTab={state.activeTab}
          skills={state.skills}
          assets={state.assets}
          selectedSkillId={state.selectedSkillId}
          selectedAssetIds={state.selectedAssetIds}
          jobs={state.jobs}
          onSetTab={setActiveTab}
          onSelectSkill={(selectedSkillId) => setState((current) => ({ ...current, selectedSkillId, status: `Selected ${selectedSkillId}` }))}
          onToggleAsset={toggleAsset}
          onAddUploadedAsset={addUploadedAsset}
        />
      </div>
    </main>
  );
}
