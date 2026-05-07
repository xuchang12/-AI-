import type { SkillMetadata, SkillMatchInput, SkillMatchResult } from "@/lib/agent/skills/types";
import { SkillDiscoveryService } from "@/lib/agent/skills/discovery";

const stageSignals: Record<string, string[]> = {
  frontend: ["frontend-ui"],
  backend: ["backend-api"],
  database: ["database-schema"],
  review: ["code-review"],
  reviewing: ["code-review"],
  testing: ["testing", "bug-fix"],
  validating: ["testing", "bug-fix", "code-review"],
  deploying: ["deployment"],
  coding: ["frontend-ui", "backend-api", "database-schema"],
};

function countMatches(text: string, values: string[]) {
  const lowered = text.toLowerCase();
  return values.filter((value) => lowered.includes(value.toLowerCase()));
}

function extensionSignal(files: string[] | undefined, skillName: string) {
  const joined = (files ?? []).join(" ").toLowerCase();
  if (skillName === "frontend-ui" && /\.(tsx|css)\b/.test(joined)) return 0.1;
  if (skillName === "backend-api" && /route\.ts|api/.test(joined)) return 0.1;
  if (skillName === "database-schema" && /(schema|migration|sql|db)/.test(joined)) return 0.12;
  if (skillName === "testing" && /\.(test|spec)\./.test(joined)) return 0.12;
  return 0;
}

function errorSignal(errorLogs: string[] | undefined, skillName: string) {
  const logs = (errorLogs ?? []).join("\n").toLowerCase();
  if (!logs) return 0;

  if (skillName === "bug-fix" && /(error|failed|exception|stack|typeerror|syntaxerror)/.test(logs)) return 0.35;
  if (skillName === "code-review" && /(eslint|security|unsafe|warning)/.test(logs)) return 0.18;
  if (skillName === "testing" && /(test|assert|expect|coverage)/.test(logs)) return 0.18;
  return 0;
}

function projectSignal(input: SkillMatchInput, skill: SkillMetadata) {
  let score = 0;
  const scripts = Object.keys(input.projectContext.scripts).join(" ").toLowerCase();

  if (skill.name === "testing" && /test/.test(scripts)) score += 0.06;
  if (skill.name === "deployment" && input.projectContext.deployment.toLowerCase().includes("vercel")) score += 0.08;
  if (skill.name === "frontend-ui" && input.projectContext.styling.toLowerCase().includes("tailwind")) score += 0.06;
  if (skill.name === "backend-api" && input.projectContext.framework.toLowerCase().includes("next")) score += 0.06;

  return score;
}

export class SkillMatcher {
  constructor(private readonly discovery = new SkillDiscoveryService()) {}

  async matchSkills(input: SkillMatchInput): Promise<SkillMatchResult[]> {
    const skills = await this.discovery.getAllSkills();
    const text = [
      input.userRequest,
      input.taskType ?? "",
      input.agentStage,
      ...(input.currentFiles ?? []),
      ...(input.errorLogs ?? []),
    ].join(" ");

    const results = skills
      .map((skill) => {
        const matchedTriggers = countMatches(text, skill.triggers);
        const matchedUseWhen = countMatches(text, skill.useWhen);
        const matchedAvoidWhen = countMatches(text, skill.avoidWhen);
        const loweredText = text.toLowerCase();
        const safetyFlags: string[] = [];
        let score = 0;

        score += Math.min(matchedTriggers.length * 0.22, 0.48);
        score += Math.min(matchedUseWhen.length * 0.1, 0.2);
        score += stageSignals[input.agentStage]?.includes(skill.name) ? 0.15 : 0;
        score += text.toLowerCase().includes(skill.name.toLowerCase()) ? 0.28 : 0;
        score += input.taskType && skill.name.includes(input.taskType) ? 0.12 : 0;
        score += extensionSignal(input.currentFiles, skill.name);
        score += errorSignal(input.errorLogs, skill.name);
        score += projectSignal(input, skill);
        score += Math.min(skill.priority / 100, 0.12);
        score -= Math.min(matchedAvoidWhen.length * 0.18, 0.36);

        if (input.lastValidationFailed && ["bug-fix", "code-review", "testing"].includes(skill.name)) {
          score += 0.2;
        }

        const confidence = Math.max(0, Math.min(0.98, Number(score.toFixed(2))));

        if (skill.name === "deployment" && /prod|production|生产/.test(loweredText)) {
          safetyFlags.push("Deployment to production requires explicit approval.");
        }

        if (
          ["deployment", "database-schema"].includes(skill.name) &&
          /drop table|truncate|delete from|删除表|清空表|破坏性迁移|destructive-migration/.test(loweredText)
        ) {
          safetyFlags.push("Deployment combined with destructive migration requires safety review before execution.");
        }

        return {
          skillName: skill.name,
          confidence,
          reason:
            matchedTriggers.length > 0
              ? `Matched triggers: ${matchedTriggers.join(", ")}`
              : `Matched stage/project signals for ${input.agentStage}.`,
          matchedTriggers,
          shouldLoadFullSkill: confidence >= 0.75,
          safetyFlags,
        } satisfies SkillMatchResult;
      })
      .filter((result) => result.confidence >= 0.45)
      .sort((a, b) => b.confidence - a.confidence)
      .slice(0, 3);

    return results;
  }
}
