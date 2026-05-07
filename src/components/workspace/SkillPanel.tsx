"use client";

import type { VisualSkill } from "@/lib/visual-skills/types";

interface SkillPanelProps {
  skills: VisualSkill[];
  selectedSkillId: string;
  selectedAssetCount: number;
  onSelectSkill: (skillId: string) => void;
}

export function SkillPanel({ skills, selectedSkillId, selectedAssetCount, onSelectSkill }: SkillPanelProps) {
  const selectedSkill = skills.find((skill) => skill.id === selectedSkillId) ?? skills[0];

  return (
    <section className="space-y-5">
      <div>
        <p className="font-mono text-xs uppercase tracking-[0.2em] text-cyan-200/70">Change Skill</p>
        <h2 className="mt-2 text-2xl font-semibold tracking-tight text-white">选择视觉功能</h2>
      </div>
      <div className="grid grid-cols-2 gap-3">
        {skills.map((skill) => {
          const selected = skill.id === selectedSkillId;
          return (
            <button
              key={skill.id}
              className={`rounded-md border p-3 text-left transition ${
                selected
                  ? "border-cyan-200 bg-cyan-100 text-black shadow-[0_16px_44px_rgba(103,232,249,0.12)]"
                  : "border-white/10 bg-white/[0.04] text-white hover:border-white/26 hover:bg-white/[0.065]"
              }`}
              onClick={() => onSelectSkill(skill.id)}
            >
              <span className="text-sm font-semibold">{skill.shortName}</span>
              <span className="mt-2 block font-mono text-[10px] uppercase opacity-65">{skill.status}</span>
            </button>
          );
        })}
      </div>
      {selectedSkill ? (
        <div className="glass-soft rounded-md p-4">
          <h3 className="text-sm font-semibold text-white">{selectedSkill.name}</h3>
          <p className="mt-2 text-sm leading-6 text-white/55">{selectedSkill.description}</p>
          <div className="mt-4 space-y-3">
            <div>
              <p className="text-xs text-white/40">必填输入</p>
              <div className="mt-2 flex flex-wrap gap-2">
                {selectedSkill.requiredInputs.map((slot) => (
                  <span key={slot.id} className="rounded-md bg-white/[0.08] px-2.5 py-1.5 text-xs text-white/75">
                    {slot.label}
                  </span>
                ))}
              </div>
            </div>
            <div>
              <p className="text-xs text-white/40">可选增强</p>
              <div className="mt-2 flex flex-wrap gap-2">
                {selectedSkill.optionalInputs.map((slot) => (
                  <span key={slot.id} className="rounded-md border border-white/10 px-2.5 py-1.5 text-xs text-white/55">
                    {slot.label}
                  </span>
                ))}
              </div>
            </div>
          </div>
          <div className="mt-4 rounded-md border border-white/10 bg-black/32 p-3">
            <div className="flex justify-between text-xs">
              <span className="text-white/45">当前已选素材</span>
              <span className="font-mono text-cyan-200">{selectedAssetCount}</span>
            </div>
            <div className="mt-3 h-2 overflow-hidden rounded-full bg-white/10">
              <div className="h-full rounded-full bg-cyan-300" style={{ width: `${Math.min(100, selectedAssetCount * 34)}%` }} />
            </div>
          </div>
        </div>
      ) : null}
    </section>
  );
}
