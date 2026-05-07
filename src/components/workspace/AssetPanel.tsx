"use client";

import type { SkillAssetInput } from "@/lib/visual-skills/types";

interface AssetPanelProps {
  assets: SkillAssetInput[];
  selectedAssetIds: string[];
  onToggleAsset: (assetId: string) => void;
  onAddUploadedAsset: (asset: SkillAssetInput) => void;
}

const typeLabel: Record<SkillAssetInput["type"], string> = {
  garment: "服装",
  model: "模特",
  face: "面部",
  background: "背景",
  pose: "姿势",
  product: "产品",
  style: "风格",
  accessory: "搭配",
  text: "文案",
};

export function AssetPanel({ assets, selectedAssetIds, onToggleAsset, onAddUploadedAsset }: AssetPanelProps) {
  return (
    <section className="space-y-4">
      <div>
        <p className="font-mono text-xs uppercase tracking-[0.2em] text-cyan-200/70">Asset Library</p>
        <h2 className="mt-2 text-2xl font-semibold tracking-tight text-white">公共素材</h2>
      </div>
      <label className="glass-soft flex cursor-pointer flex-col items-center justify-center rounded-md border-dashed px-4 py-5 text-center transition hover:border-cyan-300/60 hover:bg-cyan-200/[0.045]">
        <span className="text-sm font-medium text-white">上传本地图片</span>
        <span className="mt-1 text-xs text-white/45">MVP 使用浏览器本地预览，不上传服务器</span>
        <input
          className="hidden"
          type="file"
          accept="image/*"
          onChange={(event) => {
            const file = event.target.files?.[0];
            if (!file) return;
            const reader = new FileReader();
            reader.onload = () => {
              if (typeof reader.result !== "string") return;
              onAddUploadedAsset({
                id: `uploaded-${Date.now()}`,
                type: "garment",
                name: file.name,
                url: reader.result,
              });
            };
            reader.readAsDataURL(file);
          }}
        />
      </label>
      <div className="grid grid-cols-2 gap-3">
        {assets.map((asset) => {
          const selected = selectedAssetIds.includes(asset.id);
          return (
            <button
              key={asset.id}
              className={`group overflow-hidden rounded-md border text-left transition ${
                selected
                  ? "border-cyan-200 bg-cyan-200/[0.09] shadow-[0_16px_42px_rgba(103,232,249,0.1)]"
                  : "border-white/10 bg-white/[0.04] hover:border-white/26 hover:bg-white/[0.065]"
              }`}
              draggable
              onDragStart={(event) => {
                event.dataTransfer.setData("application/json", JSON.stringify(asset));
              }}
              onClick={() => onToggleAsset(asset.id)}
            >
              <div
                className="h-36 bg-cover bg-center transition group-hover:scale-[1.02]"
                role="img"
                aria-label={asset.name}
                style={{ backgroundImage: `url(${asset.url})` }}
              />
              <div className="border-t border-white/10 p-3">
                <p className="truncate text-sm font-semibold text-white">{asset.name}</p>
                <p className="mt-1 font-mono text-[10px] uppercase text-white/45">{typeLabel[asset.type]}</p>
              </div>
            </button>
          );
        })}
      </div>
    </section>
  );
}
