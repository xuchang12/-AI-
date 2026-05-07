interface LeftToolbarProps {
  active: string;
  onSelect: (tool: string) => void;
}

const tools = [
  { id: "workspace", label: "工作台", mark: "W" },
  { id: "skills", label: "工具箱", mark: "S" },
  { id: "templates", label: "模板", mark: "T" },
  { id: "projects", label: "作品", mark: "P" },
  { id: "credits", label: "积分", mark: "C" },
  { id: "help", label: "帮助", mark: "?" },
];

export function LeftToolbar({ active, onSelect }: LeftToolbarProps) {
  return (
    <aside className="relative z-20 flex w-24 flex-col items-center justify-between border-r border-white/10 bg-black/34 py-4 shadow-[18px_0_70px_rgba(0,0,0,0.22)] backdrop-blur-2xl max-lg:h-20 max-lg:w-full max-lg:flex-row max-lg:border-b max-lg:border-r-0 max-lg:px-3 max-lg:py-2">
      <nav className="flex w-full flex-col items-center gap-2 max-lg:flex-row max-lg:overflow-x-auto">
        {tools.map((tool) => {
          const selected = active === tool.id;
          return (
            <button
              key={tool.id}
              className={`flex w-[72px] shrink-0 flex-col items-center gap-2 rounded-md px-2 py-3 text-xs transition max-lg:w-20 max-lg:py-2 ${
                selected
                  ? "border border-cyan-200/35 bg-cyan-100 text-black shadow-[0_14px_34px_rgba(103,232,249,0.12)]"
                  : "border border-transparent text-white/48 hover:border-white/12 hover:bg-white/[0.055] hover:text-white"
              }`}
              onClick={() => onSelect(tool.id)}
              title={tool.label}
            >
              <span
                className={`flex h-7 w-7 items-center justify-center rounded-md border text-[11px] font-bold ${
                  selected ? "border-black/20 bg-black/5" : "border-white/15 bg-white/[0.035]"
                }`}
              >
                {tool.mark}
              </span>
              <span>{tool.label}</span>
            </button>
          );
        })}
      </nav>
      <button className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full border border-white/14 bg-white/[0.09] text-sm font-semibold text-white shadow-inner max-lg:h-10 max-lg:w-10" title="Account">
        KA
      </button>
    </aside>
  );
}
