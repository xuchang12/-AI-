import type { AgentReport, ProjectContext } from "@/lib/agent/types";

interface OutputPanelProps {
  report: AgentReport | null;
  project: ProjectContext | null;
  logs: string[];
}

function List({ items }: { items: string[] }) {
  if (items.length === 0) {
    return <p className="text-sm text-neutral-500">None</p>;
  }

  return (
    <ul className="space-y-1 text-sm text-neutral-300">
      {items.map((item) => (
        <li key={item}>{item}</li>
      ))}
    </ul>
  );
}

export function OutputPanel({ report, project, logs }: OutputPanelProps) {
  return (
    <aside className="flex min-h-0 flex-col border-l border-white/10 bg-neutral-950">
      <div className="border-b border-white/10 px-4 py-4">
        <p className="text-xs uppercase text-amber-200">Agent Output</p>
        <h2 className="mt-2 text-lg font-semibold text-white">Report</h2>
      </div>
      <div className="min-h-0 flex-1 space-y-5 overflow-auto p-4">
        <section>
          <h3 className="text-sm font-semibold text-white">Project</h3>
          <div className="mt-2 rounded-md border border-white/10 bg-white/[0.03] p-3 text-sm text-neutral-300">
            <p>{project?.framework ?? "Loading project summary"}</p>
            <p className="mt-1 font-mono text-xs text-neutral-500">{project?.packageManager ?? "unknown"} · {project?.styling ?? "unknown"}</p>
          </div>
        </section>
        <section>
          <h3 className="text-sm font-semibold text-white">Requirement</h3>
          <p className="mt-2 text-sm leading-6 text-neutral-300">{report?.requirementSummary ?? "No agent run yet."}</p>
        </section>
        <section>
          <h3 className="text-sm font-semibold text-white">Generated Files</h3>
          <div className="mt-2">
            <List items={report?.generatedFiles.map((file) => file.path) ?? []} />
          </div>
        </section>
        <section>
          <h3 className="text-sm font-semibold text-white">Skills</h3>
          <div className="mt-2">
            <List
              items={
                report?.skillUsage.map(
                  (usage) => `${usage.selectedSkill} · ${usage.confidence.toFixed(2)} · ${usage.outputSummary}`,
                ) ?? []
              }
            />
          </div>
        </section>
        <section>
          <h3 className="text-sm font-semibold text-white">Validation</h3>
          <p className="mt-2 text-sm text-neutral-300">{report?.validation.summary ?? "Not run yet."}</p>
        </section>
        <section>
          <h3 className="text-sm font-semibold text-white">Logs</h3>
          <div className="mt-2 max-h-48 overflow-auto rounded-md border border-white/10 bg-black p-3 font-mono text-xs leading-5 text-neutral-400">
            {(report?.logs ?? logs).map((log, index) => (
              <p key={`${log}-${index}`}>{log}</p>
            ))}
          </div>
        </section>
      </div>
    </aside>
  );
}
