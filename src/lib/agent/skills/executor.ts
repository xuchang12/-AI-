import fs from "node:fs/promises";
import path from "node:path";
import type { ProjectPlan, SkillUsageLogEntry } from "@/lib/agent/types";
import { createDirectorySafe } from "@/lib/tools/fileTool";
import { SkillDiscoveryService } from "@/lib/agent/skills/discovery";
import type { LoadedSkill, SkillExecutionInput, SkillExecutionResult } from "@/lib/agent/skills/types";

export class SkillExecutor {
  constructor(private readonly discovery = new SkillDiscoveryService()) {}

  async loadFullSkill(skillName: string) {
    return this.discovery.loadFullSkill(skillName);
  }

  parseSkillInstructions(skill: LoadedSkill) {
    return skill.sections;
  }

  buildSkillPrompt(skill: LoadedSkill, input: Omit<SkillExecutionInput, "skill">) {
    return `Use Skill: ${skill.name}

Reason: ${input.reason}
Confidence: ${input.confidence}
Task: ${input.task.title}
Project: ${input.projectContext.framework}, ${input.projectContext.language}, ${input.projectContext.styling}

Instructions:
${skill.content}`;
  }

  async executeSkill(input: SkillExecutionInput): Promise<SkillExecutionResult> {
    const sections = this.parseSkillInstructions(input.skill);
    const workflow = sections.Workflow ? sections.Workflow.split(/\r?\n/).filter(Boolean).slice(0, 4) : [];
    const filesAffected = input.task.files;
    const outputSummary = `${input.skill.name} contributed ${workflow.length || 1} workflow guidance item(s) to ${input.task.title}.`;

    return {
      skillName: input.skill.name,
      success: true,
      outputSummary,
      filesAffected,
      planAdditions: workflow,
      logs: [
        `Loaded full SKILL.md for ${input.skill.name} after confidence ${input.confidence.toFixed(2)}.`,
        `Skill reason: ${input.reason}`,
      ],
    };
  }

  mergeSkillOutputIntoAgentPlan(plan: ProjectPlan, result: SkillExecutionResult): ProjectPlan {
    return {
      ...plan,
      skillRecommendations: [...plan.skillRecommendations, `${result.skillName}: ${result.outputSummary}`],
      architecture: [...plan.architecture, ...result.planAdditions.map((item) => `Skill guidance: ${item}`)],
    };
  }

  async logSkillUsage(entry: SkillUsageLogEntry) {
    await createDirectorySafe("logs");
    const logPath = path.join(/*turbopackIgnore: true*/ process.cwd(), "logs", "skill-usage.log");
    await fs.appendFile(logPath, `${JSON.stringify(entry)}\n`, "utf8");
  }
}
