"use client";

interface RequestPanelProps {
  value: string;
  isRunning: boolean;
  onChange: (value: string) => void;
  onRun: () => void;
  onPlan: () => void;
}

export function RequestPanel({ value, isRunning, onChange, onRun, onPlan }: RequestPanelProps) {
  return (
    <section className="flex min-h-0 flex-col bg-[#090b10]">
      <div className="border-b border-white/10 px-5 py-4">
        <p className="text-xs uppercase text-lime-200">User Request</p>
        <h2 className="mt-2 text-lg font-semibold text-white">Describe the app or website</h2>
      </div>
      <div className="flex min-h-0 flex-1 flex-col gap-4 p-5">
        <textarea
          className="min-h-72 flex-1 resize-none rounded-md border border-white/10 bg-neutral-950 p-4 text-sm leading-6 text-neutral-100 outline-none transition focus:border-cyan-300"
          value={value}
          onChange={(event) => onChange(event.target.value)}
          placeholder="例如：帮我做一个带登录、作品展示和后台管理的艺术家个人网站。"
        />
        <div className="grid gap-3 sm:grid-cols-2">
          <button
            className="rounded-md bg-cyan-300 px-4 py-3 text-sm font-semibold text-neutral-950 transition hover:bg-cyan-200 disabled:cursor-not-allowed disabled:bg-neutral-700 disabled:text-neutral-400"
            disabled={isRunning || value.trim().length === 0}
            onClick={onRun}
          >
            Run Agent
          </button>
          <button
            className="rounded-md border border-white/15 px-4 py-3 text-sm font-semibold text-neutral-100 transition hover:border-amber-200 hover:text-amber-100 disabled:cursor-not-allowed disabled:text-neutral-500"
            disabled={isRunning || value.trim().length === 0}
            onClick={onPlan}
          >
            Plan Only
          </button>
        </div>
      </div>
    </section>
  );
}
