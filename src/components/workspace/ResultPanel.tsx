import type { GenerationJob } from "@/lib/generation/types";

interface ResultPanelProps {
  jobs: GenerationJob[];
}

export function ResultPanel({ jobs }: ResultPanelProps) {
  return (
    <section className="space-y-4">
      <div>
        <p className="font-mono text-xs uppercase tracking-[0.2em] text-cyan-200/70">Generation Jobs</p>
        <h2 className="mt-2 text-2xl font-semibold tracking-tight text-white">生成结果</h2>
      </div>
      {jobs.length === 0 ? (
        <div className="glass-soft rounded-md p-5 text-sm leading-6 text-white/50">
          暂无生成结果。选择素材和 Skill 后点击立即生成，结果会出现在这里和画布上。
        </div>
      ) : (
        <div className="space-y-3">
          {jobs.map((job) => (
            <article key={job.id} className="glass-soft overflow-hidden rounded-md">
              {job.images[0] ? (
                <div
                  className="h-44 bg-cover bg-center"
                  role="img"
                  aria-label={job.images[0].alt}
                  style={{ backgroundImage: `url(${job.images[0].url})` }}
                />
              ) : null}
              <div className="border-t border-white/10 p-3">
                <div className="flex items-center justify-between gap-3">
                  <p className="truncate font-mono text-xs text-white/55">{job.id}</p>
                  <span className="rounded-md bg-cyan-200/12 px-2 py-1 font-mono text-[10px] uppercase text-cyan-100">{job.status}</span>
                </div>
                <p className="mt-2 line-clamp-2 text-xs leading-5 text-white/45">{job.prompt}</p>
              </div>
            </article>
          ))}
        </div>
      )}
    </section>
  );
}
