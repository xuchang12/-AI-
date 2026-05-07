import fs from "node:fs/promises";
import path from "node:path";
import type { ProjectContext, Task } from "@/lib/agent/types";
import type { AgentSkill, LoadedSkill, SkillMetadata } from "@/lib/agent/skills/types";

function arrayFromConfig(source: string, field: keyof AgentSkill) {
  const match = source.match(new RegExp(`${String(field)}\\s*:\\s*\\[([\\s\\S]*?)\\]`, "m"));
  if (!match) return [];

  return [...match[1].matchAll(/["'`]([^"'`]+)["'`]/g)].map((item) => item[1]);
}

function stringFromConfig(source: string, field: keyof AgentSkill) {
  const match = source.match(new RegExp(`${String(field)}\\s*:\\s*["'\`]([\\s\\S]*?)["'\`]\\s*,`, "m"));
  return match?.[1]?.trim() ?? "";
}

function numberFromConfig(source: string, field: keyof AgentSkill) {
  const match = source.match(new RegExp(`${String(field)}\\s*:\\s*(\\d+)`, "m"));
  return match ? Number(match[1]) : 0;
}

function parseFrontmatter(content: string) {
  const match = content.match(/^---\n([\s\S]*?)\n---/);
  if (!match) return {};

  return Object.fromEntries(
    match[1]
      .split(/\r?\n/)
      .map((line) => line.split(/:\s+/))
      .filter((parts) => parts.length >= 2)
      .map(([key, ...value]) => [key.trim(), value.join(": ").trim()]),
  );
}

function parseSections(content: string) {
  const sections: Record<string, string> = {};
  const matches = [...content.matchAll(/^#\s+(.+)$/gm)];

  matches.forEach((match, index) => {
    const title = match[1].trim();
    const start = (match.index ?? 0) + match[0].length;
    const end = matches[index + 1]?.index ?? content.length;
    sections[title] = content.slice(start, end).trim();
  });

  return sections;
}

export class SkillDiscoveryService {
  private metadataCache: SkillMetadata[] | null = null;
  private readonly logs: string[] = [];

  constructor(private readonly skillsRoot = path.join(/*turbopackIgnore: true*/ process.cwd(), "skills")) {}

  getLogs() {
    return [...this.logs];
  }

  async scanSkillsDirectory() {
    const entries = await fs.readdir(this.skillsRoot, { withFileTypes: true }).catch(() => []);
    return entries.filter((entry) => entry.isDirectory()).map((entry) => path.join(this.skillsRoot, entry.name));
  }

  async loadSkillMetadata(skillDirectory: string): Promise<SkillMetadata | null> {
    const configPath = path.join(skillDirectory, "skill.config.ts");
    const skillPath = path.join(skillDirectory, "SKILL.md");
    const source = await fs.readFile(configPath, "utf8").catch(() => "");

    if (!source) {
      this.logs.push(`Missing skill.config.ts in ${skillDirectory}`);
      return null;
    }

    const metadata: SkillMetadata = {
      name: stringFromConfig(source, "name"),
      description: stringFromConfig(source, "description"),
      triggers: arrayFromConfig(source, "triggers"),
      useWhen: arrayFromConfig(source, "useWhen"),
      avoidWhen: arrayFromConfig(source, "avoidWhen"),
      inputSchema: {},
      outputSchema: {},
      priority: numberFromConfig(source, "priority"),
      requiredFiles: arrayFromConfig(source, "requiredFiles"),
      relatedCommands: arrayFromConfig(source, "relatedCommands"),
      directory: skillDirectory,
      configPath,
      skillPath,
      metadataOnly: true,
    };

    const validation = this.validateSkillConfig(metadata);
    if (!validation.valid) {
      this.logs.push(`${metadata.name || skillDirectory} has invalid skill config: ${validation.errors.join("; ")}`);
      return null;
    }

    return metadata;
  }

  validateSkillConfig(skill: Pick<AgentSkill, "name" | "description" | "triggers" | "useWhen" | "avoidWhen" | "priority">) {
    const errors: string[] = [];

    if (!skill.name || skill.name.length < 3) errors.push("name is missing or too short");
    if (!skill.description || skill.description.length < 80) errors.push("description is too vague");
    if (!skill.triggers || skill.triggers.length < 3) errors.push("at least three triggers are required");
    if (!skill.useWhen || skill.useWhen.length < 2) errors.push("useWhen needs at least two scenarios");
    if (!skill.avoidWhen || skill.avoidWhen.length < 2) errors.push("avoidWhen needs at least two scenarios");
    if (!Number.isFinite(skill.priority) || skill.priority < 0) errors.push("priority must be a non-negative number");

    return {
      valid: errors.length === 0,
      errors,
    };
  }

  async getAllSkills() {
    if (this.metadataCache) {
      return this.metadataCache;
    }

    const directories = await this.scanSkillsDirectory();
    const skills = await Promise.all(directories.map((directory) => this.loadSkillMetadata(directory)));
    this.metadataCache = skills.filter((skill): skill is SkillMetadata => Boolean(skill));
    return this.metadataCache;
  }

  async searchSkills(query: string) {
    const skills = await this.getAllSkills();
    const lowered = query.toLowerCase();

    return skills
      .map((skill) => {
        const haystack = [skill.name, skill.description, ...skill.triggers, ...skill.useWhen].join(" ").toLowerCase();
        const score = lowered
          .split(/\s+/)
          .filter(Boolean)
          .reduce((total, token) => total + (haystack.includes(token) ? 1 : 0), 0);

        return { skill, score };
      })
      .filter((result) => result.score > 0)
      .sort((a, b) => b.score - a.score || b.skill.priority - a.skill.priority)
      .map((result) => result.skill);
  }

  async rankSkillsForTask(task: Task, projectContext: ProjectContext) {
    const query = [task.title, task.description, task.type, ...task.skillHints, projectContext.framework].join(" ");
    return this.searchSkills(query);
  }

  explainSkillSelection(task: Task | string, selectedSkills: Array<{ skillName: string; confidence: number; reason: string }>) {
    const taskLabel = typeof task === "string" ? task : task.title;
    if (selectedSkills.length === 0) {
      return `No Skill was selected for ${taskLabel} because no candidate reached the confidence threshold.`;
    }

    return selectedSkills
      .map((skill) => `${skill.skillName} selected for ${taskLabel} at ${skill.confidence.toFixed(2)} confidence: ${skill.reason}`)
      .join("\n");
  }

  async loadFullSkill(skillName: string): Promise<LoadedSkill> {
    const metadata = (await this.getAllSkills()).find((skill) => skill.name === skillName);

    if (!metadata) {
      throw new Error(`Unknown skill: ${skillName}`);
    }

    const content = await fs.readFile(metadata.skillPath, "utf8");
    return {
      ...metadata,
      content,
      frontmatter: parseFrontmatter(content),
      sections: parseSections(content),
      metadataOnly: false,
    };
  }
}
