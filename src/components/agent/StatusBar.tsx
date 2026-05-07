import type { AgentStage } from "@/lib/agent/types";

interface StatusBarProps {
  stage: AgentStage;
  message: string;
}

const stageColor: Record<AgentStage, string> = {
  idle: "bg-neutral-500",
  analyzing: "bg-cyan-300",
  planning: "bg-sky-300",
  coding: "bg-lime-300",
  reviewing: "bg-amber-300",
  testing: "bg-violet-300",
  validating: "bg-fuchsia-300",
  deploying: "bg-blue-300",
  completed: "bg-emerald-300",
  failed: "bg-rose-300",
};

export function StatusBar({ stage, message }: StatusBarProps) {
  return (
    <footer className="flex min-h-12 items-center justify-between border-t border-white/10 bg-neutral-950 px-4 text-xs text-neutral-300">
      <div className="flex items-center gap-3">
        <span className={`h-2.5 w-2.5 rounded-full ${stageColor[stage]}`} />
        <span className="font-mono uppercase text-neutral-100">{stage}</span>
      </div>
      <p className="truncate pl-4 text-right">{message}</p>
    </footer>
  );
}
