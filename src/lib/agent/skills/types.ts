import type { AgentStage, ProjectContext, Task } from "@/lib/agent/types";

export interface AgentSkill {
  name: string;
  description: string;
  triggers: string[];
  useWhen: string[];
  avoidWhen: string[];
  inputSchema: unknown;
  outputSchema: unknown;
  priority: number;
  requiredFiles?: string[];
  relatedCommands?: string[];
}

export interface SkillMetadata extends AgentSkill {
  directory: string;
  configPath: string;
  skillPath: string;
  metadataOnly: boolean;
}

export interface LoadedSkill extends Omit<SkillMetadata, "metadataOnly"> {
  content: string;
  frontmatter: Record<string, string>;
  sections: Record<string, string>;
  metadataOnly: false;
}

export interface SkillMatchInput {
  userRequest: string;
  taskType?: string;
  projectContext: ProjectContext;
  currentFiles?: string[];
  errorLogs?: string[];
  agentStage: AgentStage;
  lastValidationFailed?: boolean;
}

export interface SkillMatchResult {
  skillName: string;
  confidence: number;
  reason: string;
  matchedTriggers: string[];
  shouldLoadFullSkill: boolean;
  safetyFlags?: string[];
}

export interface SkillExecutionInput {
  skill: LoadedSkill;
  task: Task;
  userRequest: string;
  projectContext: ProjectContext;
  confidence: number;
  reason: string;
}

export interface SkillExecutionResult {
  skillName: string;
  success: boolean;
  outputSummary: string;
  filesAffected: string[];
  planAdditions: string[];
  logs: string[];
}

export interface SuggestedSkill {
  suggestedName: string;
  reason: string;
  triggerExamples: string[];
  proposedDescription: string;
  proposedFiles: string[];
}
