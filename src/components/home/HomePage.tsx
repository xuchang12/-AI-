import Link from "next/link";

const skillModules = [
  {
    name: "AI 换衣",
    detail: "服装图 + 模特图，自动生成专业上身图。",
    tone: "border-cyan-300/35 text-cyan-100",
  },
  {
    name: "姿势裂变",
    detail: "用姿势参考批量扩展商品展示图。",
    tone: "border-amber-300/35 text-amber-100",
  },
  {
    name: "详情页制作",
    detail: "产品图 + 风格参考，生成详情页视觉草稿。",
    tone: "border-emerald-300/35 text-emerald-100",
  },
  {
    name: "AI 视频",
    detail: "首帧图到短视频，作为下一阶段入口。",
    tone: "border-rose-300/35 text-rose-100",
  },
];

const workflow = [
  "拖入服装图、模特图或产品图",
  "选择内置视觉 Skill",
  "系统自动拼接提示词和模型参数",
  "生成结果回到画布继续编辑",
];

const gallery = [
  {
    label: "REFERENCE",
    title: "保留原始视觉方向",
    url: "https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?auto=format&fit=crop&w=900&q=80",
  },
  {
    label: "LOOKBOOK",
    title: "扩展成系列商品图",
    url: "https://images.unsplash.com/photo-1496747611176-843222e1e57c?auto=format&fit=crop&w=900&q=80",
  },
  {
    label: "OUTPUT",
    title: "回到工作台继续编辑",
    url: "https://images.unsplash.com/photo-1483985988355-763728e1935b?auto=format&fit=crop&w=900&q=80",
  },
];

export function HomePage() {
  return (
    <main className="min-h-screen overflow-hidden bg-[#050609] text-white">
      <section className="relative min-h-[88svh] overflow-hidden border-b border-white/10">
        <div
          className="absolute inset-0 bg-cover bg-center"
          style={{
            backgroundImage:
              "url(https://images.unsplash.com/photo-1483985988355-763728e1935b?auto=format&fit=crop&w=2400&q=88)",
          }}
        />
        <div className="absolute inset-0 bg-black/62" />
        <div className="absolute inset-0 bg-[linear-gradient(90deg,rgba(5,6,9,0.98)_0%,rgba(5,6,9,0.84)_40%,rgba(5,6,9,0.42)_72%,rgba(5,6,9,0.74)_100%)]" />
        <div className="absolute inset-0 studio-grid opacity-[0.18]" />

        <header className="relative z-10 mx-auto flex h-24 max-w-[1440px] items-center justify-between px-5 md:px-10">
          <Link href="/" className="group flex items-center gap-3">
            <span className="glass-frame flex h-11 w-11 items-center justify-center rounded-md text-sm font-black tracking-tight text-white transition group-hover:border-cyan-200/45">
              AI
            </span>
            <span>
              <span className="block text-base font-semibold tracking-wide">视觉设计工作台</span>
              <span className="block font-mono text-[11px] uppercase tracking-[0.22em] text-white/42">Fashion Visual AI</span>
            </span>
          </Link>
          <nav className="glass-soft hidden items-center gap-2 rounded-md px-2 py-2 text-sm text-white/64 md:flex">
            <a className="rounded px-4 py-2 transition hover:bg-white/10 hover:text-white" href="#skills">功能</a>
            <a className="rounded px-4 py-2 transition hover:bg-white/10 hover:text-white" href="#workflow">流程</a>
            <a className="rounded px-4 py-2 transition hover:bg-white/10 hover:text-white" href="#api">模型接入</a>
          </nav>
          <Link
            href="/workspace"
            className="rounded-md border border-white/16 bg-white px-4 py-2.5 text-sm font-semibold text-black shadow-[0_18px_60px_rgba(255,255,255,0.16)] transition hover:bg-cyan-100"
          >
            进入工作台
          </Link>
        </header>

        <div className="relative z-10 mx-auto flex min-h-[calc(88svh-96px)] max-w-[1440px] items-center px-5 pb-16 pt-8 md:px-10">
          <div className="max-w-5xl">
            <p className="mb-7 inline-flex rounded-md border border-cyan-200/25 bg-black/28 px-3 py-2 font-mono text-xs uppercase tracking-[0.2em] text-cyan-100 shadow-[inset_0_1px_0_rgba(255,255,255,0.12)] backdrop-blur-xl">
              Reference-first image generation
            </p>
            <h1 className="max-w-5xl text-5xl font-black leading-[0.98] tracking-tight text-white md:text-7xl lg:text-8xl">
              把素材拖进来，
              <br />
              让 AI 接住你的视觉方向。
            </h1>
            <p className="mt-7 max-w-2xl text-lg leading-8 text-white/70 md:text-xl">
              为服装、家纺和电商视觉生产打造。用户不需要写复杂提示词，只要拖入图片、选择 AI 换衣或姿势裂变，系统自动完成提示词、参数和模型调用。
            </p>
            <div className="mt-9 flex flex-wrap gap-3">
              <Link
                href="/workspace"
                className="rounded-md bg-cyan-200 px-6 py-4 text-sm font-bold text-black shadow-[0_20px_70px_rgba(103,232,249,0.18)] transition hover:bg-white"
              >
                立即开始生成
              </Link>
              <a
                href="#skills"
                className="rounded-md border border-white/18 bg-white/[0.035] px-6 py-4 text-sm font-bold text-white backdrop-blur-xl transition hover:border-white/44 hover:bg-white/[0.075]"
              >
                查看功能模块
              </a>
            </div>
          </div>
        </div>

        <div className="relative z-10 mx-auto -mt-7 grid max-w-[1440px] gap-3 px-5 pb-8 md:grid-cols-3 md:px-10">
          {gallery.map((image) => (
            <figure key={image.label} className="glass-frame group overflow-hidden rounded-md">
              <div
                className="h-40 bg-cover bg-center transition duration-500 group-hover:scale-[1.03]"
                role="img"
                aria-label={image.title}
                style={{ backgroundImage: `url(${image.url})` }}
              />
              <figcaption className="flex items-center justify-between gap-4 p-4">
                <span className="font-mono text-[11px] uppercase tracking-[0.24em] text-white/42">{image.label}</span>
                <span className="text-sm font-medium text-white/78">{image.title}</span>
              </figcaption>
            </figure>
          ))}
        </div>
      </section>

      <section id="skills" className="relative border-b border-white/10 bg-[#08090d] px-5 py-16 md:px-10">
        <div className="absolute inset-0 studio-grid opacity-[0.08]" />
        <div className="relative mx-auto max-w-[1440px]">
          <div className="flex flex-col justify-between gap-5 md:flex-row md:items-end">
            <div>
              <p className="font-mono text-xs uppercase tracking-[0.22em] text-cyan-200/65">Built-in Skills</p>
              <h2 className="mt-3 max-w-2xl text-3xl font-bold tracking-tight text-white md:text-5xl">
                把复杂生成流程封装成可解释的按钮
              </h2>
            </div>
            <p className="max-w-xl text-sm leading-6 text-white/52">
              每个 Skill 都声明必填图片、可选参考、内部 prompt 模板和模型参数。前端负责让用户少思考，后端负责把输入转成稳定任务。
            </p>
          </div>
          <div className="mt-10 grid gap-4 md:grid-cols-2 xl:grid-cols-4">
            {skillModules.map((item, index) => (
              <article key={item.name} className={`glass-soft rounded-md p-5 ${item.tone}`}>
                <span className="font-mono text-[11px] uppercase tracking-[0.22em] text-white/35">0{index + 1}</span>
                <h3 className="mt-5 text-xl font-semibold">{item.name}</h3>
                <p className="mt-4 min-h-14 text-sm leading-6 text-white/55">{item.detail}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section id="workflow" className="border-b border-white/10 bg-[#050609] px-5 py-16 text-white md:px-10">
        <div className="mx-auto grid max-w-[1440px] gap-10 lg:grid-cols-[0.92fr_1.08fr]">
          <div>
            <p className="font-mono text-xs uppercase tracking-[0.22em] text-white/42">Workflow</p>
            <h2 className="mt-3 max-w-xl text-3xl font-bold tracking-tight md:text-5xl">
              从素材到成品图，只保留必要操作
            </h2>
            <ol className="mt-8 space-y-3">
              {workflow.map((step, index) => (
                <li key={step} className="glass-soft flex items-center gap-4 rounded-md p-4">
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-md border border-white/14 bg-black/38 font-mono text-sm text-cyan-100">
                    {index + 1}
                  </span>
                  <span className="text-sm font-medium text-white/72">{step}</span>
                </li>
              ))}
            </ol>
          </div>
          <div className="glass-frame grid gap-3 rounded-md p-3 sm:grid-cols-3">
            {gallery.map((image) => (
              <figure key={image.label} className="overflow-hidden rounded-md border border-white/10 bg-black/28">
                <div
                  className="h-80 bg-cover bg-center"
                  role="img"
                  aria-label={image.title}
                  style={{ backgroundImage: `url(${image.url})` }}
                />
                <figcaption className="p-4">
                  <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-white/36">{image.label}</p>
                  <p className="mt-2 text-sm font-semibold text-white/74">{image.title}</p>
                </figcaption>
              </figure>
            ))}
          </div>
        </div>
      </section>

      <section id="api" className="bg-[#08090d] px-5 py-16 md:px-10">
        <div className="mx-auto grid max-w-[1440px] gap-8 md:grid-cols-[1fr_1.18fr] md:items-center">
          <div>
            <p className="font-mono text-xs uppercase tracking-[0.22em] text-amber-200/65">Model Adapter</p>
            <h2 className="mt-3 text-3xl font-bold tracking-tight text-white md:text-5xl">
              模型接口可以换，产品流程不变
            </h2>
            <p className="mt-5 text-sm leading-7 text-white/55">
              现在已经预留 mock、Nano Banana 和中转 API 适配层。后续只需要补齐密钥和接口字段，就能把工作台从 mock 生成切到真实图片生成。
            </p>
          </div>
          <pre className="glass-frame overflow-auto rounded-md p-5 font-mono text-xs leading-6 text-cyan-100">
{`Visual Skill
  -> Prompt Builder
  -> Generation API
  -> mock / nano-banana / proxy adapter
  -> Canvas Result`}
          </pre>
        </div>
      </section>
    </main>
  );
}
