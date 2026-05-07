interface TopBarProps {
  projectName: string;
  status: string;
}

export function TopBar({ projectName, status }: TopBarProps) {
  return (
    <header className="relative z-30 flex h-16 items-center justify-between border-b border-white/10 bg-black/42 px-5 text-white shadow-[0_22px_70px_rgba(0,0,0,0.28)] backdrop-blur-2xl">
      <div className="flex items-center gap-4">
        <div className="glass-frame flex h-9 w-9 items-center justify-center rounded-md text-lg font-black text-white">42</div>
        <div>
          <p className="text-sm font-semibold tracking-wide">{projectName}</p>
          <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-white/38">AI Visual Workbench</p>
        </div>
      </div>
      <div className="hidden items-center gap-3 md:flex">
        <button className="glass-soft h-9 w-9 rounded-md text-white/62 transition hover:border-white/26 hover:text-white" title="Undo">
          ↶
        </button>
        <button className="h-9 w-9 rounded-md border border-white/10 bg-white/[0.025] text-white/30" title="Redo">
          ↷
        </button>
        <div className="mx-2 h-8 w-px bg-white/10" />
        <button className="glass-soft h-9 w-9 rounded-md text-white/60">−</button>
        <span className="min-w-14 text-center font-mono text-sm text-white/70">81%</span>
        <button className="glass-soft h-9 w-9 rounded-md text-white/60">+</button>
      </div>
      <div className="flex items-center gap-4">
        <div className="hidden text-right sm:block">
          <p className="text-xs text-white/45">运行状态</p>
          <p className="max-w-44 truncate text-sm text-cyan-100">{status}</p>
        </div>
        <div className="rounded-md border border-amber-300/28 bg-amber-300/10 px-3 py-2 text-sm text-amber-100 shadow-[inset_0_1px_0_rgba(255,255,255,0.12)]">积分 28</div>
        <div className="h-9 w-9 rounded-full border border-white/12 bg-white/[0.07] shadow-inner" />
      </div>
    </header>
  );
}
