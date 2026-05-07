export type AgentStage =
  | "idle"
  | "analyzing"
  | "planning"
  | "coding"
  | "reviewing"
  | "testing"
  | "validating"
  | "deploying"
  | "completed"
  | "failed";

export type TaskStatus = "pending" | "running" | "completed" | "failed" | "skipped";

export type TaskType =
  | "frontend"
  | "backend"
  | "database"
  | "test"
  | "review"
  | "validation"
  | "documentation"
  | "deployment"
  | "bug-fix";

export interface Requirement {
  id: string;
  rawInput: string;
  summary: string;
  productRequirements: string[];
  pages: string[];
  components: string[];
  apiRequirements: string[];
  dataRequirements: string[];
  constraints: string[];
  acceptanceCriteria: string[];
}

export interface ProjectContext {
  rootDir: string;
  packageManager: "npm" | "pnpm" | "yarn" | "bun" | "unknown";
  framework: string;
  language: string;
  styling: string;
  scripts: Record<string, string>;
  dependencies: Record<string, string>;
  devDependencies: Record<string, string>;
  routes: string[];
  componentDirectories: string[];
  sourceDirectories: string[];
  files: string[];
  deployment: string;
  notes: string[];
}

export interface ProjectPlan {
  id: string;
  title: string;
  overview: string;
  architecture: string[];
  pages: string[];
  components: string[];
  apiRoutes: string[];
  dataModel: string[];
  tasks: Task[];
  risks: string[];
  skillRecommendations: string[];
}

export interface Task {
  id: string;
  title: string;
  type: TaskType;
  description: string;
  status: TaskStatus;
  stage: AgentStage;
  files: string[];
  dependencies: string[];
  riskLevel: "low" | "medium" | "high";
  skillHints: string[];
}

export interface GeneratedFile {
  path: string;
  purpose: string;
  content: string;
  written: boolean;
}

export interface TaskExecutionResult {
  taskId: string;
  success: boolean;
  summary: string;
  generatedFiles: GeneratedFile[];
  logs: string[];
}

export interface ReviewFinding {
  severity: "info" | "warning" | "error";
  title: string;
  file?: string;
  line?: number;
  message: string;
  recommendation: string;
}

export interface ValidationCommandResult {
  command: string;
  success: boolean;
  skipped: boolean;
  output: string;
  durationMs: number;
}

export interface ValidationResult {
  success: boolean;
  results: ValidationCommandResult[];
  summary: string;
}

export interface SkillUsageLogEntry {
  timestamp: string;
  userRequest: string;
  taskId: string;
  selectedSkill: string;
  confidence: number;
  reason: string;
  loadedFullSkill: boolean;
  outputSummary: string;
  filesAffected: string[];
}

export interface AgentReport {
  id: string;
  status: "completed" | "failed";
  requirementSummary: string;
  planSummary: string;
  tasks: Task[];
  filesChanged: string[];
  generatedFiles: GeneratedFile[];
  reviewFindings: ReviewFinding[];
  validation: ValidationResult;
  skillUsage: SkillUsageLogEntry[];
  candidateSkills: string[];
  logs: string[];
  nextSteps: string[];
  reservedInterfaces: string[];
}

export interface AgentState {
  id: string;
  userRequest: string;
  stage: AgentStage;
  projectContext: ProjectContext;
  requirement?: Requirement;
  plan?: ProjectPlan;
  tasks: Task[];
  generatedFiles: GeneratedFile[];
  reviewFindings: ReviewFinding[];
  validation?: ValidationResult;
  skillUsage: SkillUsageLogEntry[];
  candidateSkills: string[];
  logs: string[];
  startedAt: string;
  completedAt?: string;
}

export interface AgentRunOptions {
  writeDraftFiles?: boolean;
  executeValidation?: boolean;
  maxTasksToExecute?: number;
}
