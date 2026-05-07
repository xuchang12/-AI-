"use client";

import type { CanvasNode } from "@/components/workspace/types";
import type { SkillAssetInput } from "@/lib/visual-skills/types";

interface CanvasStageProps {
  nodes: CanvasNode[];
  selectedAssetIds: string[];
  onDropAsset: (asset: SkillAssetInput, x: number, y: number) => void;
}

export function CanvasStage({ nodes, selectedAssetIds, onDropAsset }: CanvasStageProps) {
  return (
    <section
      className="relative min-h-0 flex-1 overflow-hidden bg-[#07080c] text-white max-lg:min-h-[520px]"
      onDragOver={(event) => event.preventDefault()}
      onDrop={(event) => {
        event.preventDefault();
        const raw = event.dataTransfer.getData("application/json");
        if (!raw) return;
        const asset = JSON.parse(raw) as SkillAssetInput;
        const rect = event.currentTarget.getBoundingClientRect();
        onDropAsset(asset, event.clientX - rect.left, event.clientY - rect.top);
      }}
    >
      <div className="absolute inset-0 studio-grid opacity-[0.18]" />
      <div className="absolute inset-0 bg-[linear-gradient(145deg,rgba(255,255,255,0.045)_0%,transparent_35%,rgba(103,232,249,0.04)_70%,transparent_100%)]" />
      <div className="glass-frame absolute left-8 top-8 rounded-md px-4 py-3">
        <p className="text-sm font-semibold text-white">新项目 · AI视觉工作台</p>
        <p className="mt-1 text-xs text-white/48">按住素材拖入画布，选择 Skill 后立即生成。</p>
      </div>
      <div className="absolute bottom-8 left-8 flex gap-3">
        <button className="glass-soft h-11 w-11 rounded-full text-xl text-white/62">?</button>
        <button className="glass-soft h-11 w-11 rounded-full text-xl text-white/62">+</button>
      </div>
      {nodes.length === 0 ? (
        <div className="glass-frame absolute left-1/2 top-1/2 w-[min(440px,calc(100%-48px))] -translate-x-1/2 -translate-y-1/2 rounded-md border-dashed p-8 text-center">
          <p className="text-lg font-semibold text-white">拖入服装图和模特图</p>
          <p className="mt-3 text-sm leading-6 text-white/52">画布会显示输入素材、生成任务和成品结果。MVP 当前使用 mock 模型返回结果。</p>
          <p className="mt-4 font-mono text-xs text-cyan-100">已选择素材 {selectedAssetIds.length} 个</p>
        </div>
      ) : null}
      {nodes.map((node) => (
        <article
          key={node.id}
          className={`absolute w-56 overflow-hidden rounded-md border bg-black/44 shadow-2xl backdrop-blur-2xl ${
            node.kind === "result" ? "border-cyan-200/70 shadow-cyan-950/30" : "border-white/14"
          }`}
          style={{ left: node.x, top: node.y }}
        >
          {node.imageUrl ? (
            <div
              className="h-40 bg-cover bg-center"
              role="img"
              aria-label={node.title}
              style={{ backgroundImage: `url(${node.imageUrl})` }}
            />
          ) : (
            <div className="flex h-40 items-center justify-center bg-white/[0.04] text-sm text-white/40">No preview</div>
          )}
          <div className="p-3">
            <div className="flex items-center justify-between gap-2">
              <h3 className="truncate text-sm font-semibold text-white">{node.title}</h3>
              <span className="rounded bg-white/10 px-2 py-1 font-mono text-[10px] uppercase text-white/48">{node.kind}</span>
            </div>
            <p className="mt-1 truncate text-xs text-white/46">{node.subtitle}</p>
          </div>
        </article>
      ))}
    </section>
  );
}
