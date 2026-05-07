"use client";

interface PromptDockProps {
  prompt: string;
  isGenerating: boolean;
  selectedAssetCount: number;
  onChangePrompt: (value: string) => void;
  onGenerate: () => void;
}

export function PromptDock({ prompt, isGenerating, selectedAssetCount, onChangePrompt, onGenerate }: PromptDockProps) {
  return (
    <div className="pointer-events-none absolute bottom-6 left-1/2 z-20 w-[min(760px,calc(100%-48px))] -translate-x-1/2">
      <section className="glass-frame pointer-events-auto overflow-hidden rounded-md">
        <textarea
          className="h-24 w-full resize-none border-none bg-transparent px-5 py-4 text-sm leading-6 text-white outline-none placeholder:text-white/34"
          value={prompt}
          onChange={(event) => onChangePrompt(event.target.value)}
          placeholder="描述你想要的效果，例如：保持衣服纹理，棚拍光线，干净电商风格。"
        />
        <div className="flex flex-wrap items-center justify-between gap-3 border-t border-white/10 bg-black/20 px-4 py-3">
          <div className="flex flex-wrap items-center gap-2 text-sm">
            <span className="rounded-md bg-cyan-200 px-3 py-2 font-semibold text-black">通用模式</span>
            <span className="rounded-md border border-white/12 bg-white/[0.04] px-3 py-2 text-white/65">图片</span>
            <span className="rounded-md border border-white/12 bg-white/[0.025] px-3 py-2 text-white/36">视频</span>
            <span className="rounded-md bg-white/[0.07] px-3 py-2 font-mono text-white/50">素材 {selectedAssetCount}</span>
          </div>
          <button
            className="rounded-md bg-white px-5 py-3 text-sm font-semibold text-black shadow-[0_18px_56px_rgba(255,255,255,0.12)] transition hover:bg-cyan-100 disabled:cursor-not-allowed disabled:bg-white/12 disabled:text-white/30"
            disabled={isGenerating}
            onClick={onGenerate}
          >
            {isGenerating ? "生成中" : "立即生成"}
          </button>
        </div>
      </section>
    </div>
  );
}
