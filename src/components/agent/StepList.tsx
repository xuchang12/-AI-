import type { AgentReport, AgentStage } from "@/lib/agent/types";

interface StepListProps {
  report: AgentReport | null;
  currentStage: AgentStage;
}

const defaultSteps = [
  "Receive request",
  "Analyze requirement",
  "Discover Skill metadata",
  "Match and load Skills",
  "Plan tasks",
  "Generate drafts",
  "Review code",
  "Validate",
  "Report",
];

export function StepList({ report, currentStage }: StepListProps) {
  const taskRows =
    report?.tasks.map((task) => ({
      label: task.title,
      status: task.status,
      type: task.type,
    })) ?? defaultSteps.map((label) => ({ label, status: "pending", type: "agent" }));

  return (
    <aside className="flex min-h-0 flex-col border-r border-white/10 bg-neutral-950/90">
      <div className="border-b border-white/10 px-4 py-4">
        <p className="text-xs uppercase text-cyan-200">Agent Flow</p>
        <h1 className="mt-2 text-xl font-semibold text-white">Development AI</h1>
      </div>
      <div className="min-h-0 flex-1 overflow-auto px-3 py-3">
        <ol className="space-y-2">
          {taskRows.map((item, index) => (
            <li key={`${item.label}-${index}`} className="rounded-md border border-white/10 bg-white/[0.03] p-3">
              <div className="flex items-start justify-between gap-3">
                <span className="text-sm text-neutral-100">{item.label}</span>
                <span className="font-mono text-[10px] uppercase text-neutral-400">{item.status}</span>
              </div>
              <p className="mt-2 font-mono text-[11px] text-cyan-200">{item.type}</p>
            </li>
          ))}
        </ol>
      </div>
      <div className="border-t border-white/10 px-4 py-3 text-xs text-neutral-400">
        Current stage: <span className="font-mono text-neutral-100">{currentStage}</span>
      </div>
    </aside>
  );
}
