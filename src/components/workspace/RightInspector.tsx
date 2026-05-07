"use client";

import type { WorkspaceTab } from "@/components/workspace/types";
import { AssetPanel } from "@/components/workspace/AssetPanel";
import { ResultPanel } from "@/components/workspace/ResultPanel";
import { SkillPanel } from "@/components/workspace/SkillPanel";
import type { GenerationJob } from "@/lib/generation/types";
import type { SkillAssetInput, VisualSkill } from "@/lib/visual-skills/types";

interface RightInspectorProps {
  activeTab: WorkspaceTab;
  skills: VisualSkill[];
  assets: SkillAssetInput[];
  selectedSkillId: string;
  selectedAssetIds: string[];
  jobs: GenerationJob[];
  onSetTab: (tab: WorkspaceTab) => void;
  onSelectSkill: (skillId: string) => void;
  onToggleAsset: (assetId: string) => void;
  onAddUploadedAsset: (asset: SkillAssetInput) => void;
}

const tabs: Array<{ id: WorkspaceTab; label: string }> = [
  { id: "skills", label: "功能" },
  { id: "assets", label: "素材" },
  { id: "results", label: "结果" },
];

export function RightInspector(props: RightInspectorProps) {
  return (
    <aside className="relative z-20 flex w-[420px] flex-col border-l border-white/10 bg-black/36 text-white shadow-[-24px_0_80px_rgba(0,0,0,0.28)] backdrop-blur-2xl max-xl:w-[360px] max-lg:h-[380px] max-lg:w-full max-lg:border-l-0 max-lg:border-t">
      <div className="border-b border-white/10 p-4">
        <div className="glass-soft grid grid-cols-3 rounded-md p-1">
          {tabs.map((tab) => (
            <button
              key={tab.id}
              className={`rounded px-3 py-2 text-sm transition ${
                props.activeTab === tab.id ? "bg-cyan-100 text-black" : "text-white/48 hover:bg-white/[0.055] hover:text-white"
              }`}
              onClick={() => props.onSetTab(tab.id)}
            >
              {tab.label}
            </button>
          ))}
        </div>
      </div>
      <div className="min-h-0 flex-1 overflow-auto p-5">
        {props.activeTab === "skills" ? (
          <SkillPanel
            skills={props.skills}
            selectedSkillId={props.selectedSkillId}
            selectedAssetCount={props.selectedAssetIds.length}
            onSelectSkill={props.onSelectSkill}
          />
        ) : null}
        {props.activeTab === "assets" ? (
          <AssetPanel
            assets={props.assets}
            selectedAssetIds={props.selectedAssetIds}
            onToggleAsset={props.onToggleAsset}
            onAddUploadedAsset={props.onAddUploadedAsset}
          />
        ) : null}
        {props.activeTab === "results" ? <ResultPanel jobs={props.jobs} /> : null}
      </div>
    </aside>
  );
}
