import type {
  AgentReport,
  AgentRunOptions,
  AgentState,
  GeneratedFile,
  ProjectContext,
  SkillUsageLogEntry,
  Task,
} from "@/lib/agent/types";
import { analyzeRequirementText } from "@/lib/agent/requirement";
import { createProjectPlan, generateTasks } from "@/lib/agent/planner";
import { produceFinalReport } from "@/lib/agent/report";
import { executeTask } from "@/lib/agent/taskExecutor";
import { SkillDiscoveryService } from "@/lib/agent/skills/discovery";
import { SkillExecutor } from "@/lib/agent/skills/executor";
import { SkillMatcher } from "@/lib/agent/skills/matcher";
import type { SkillMatchResult } from "@/lib/agent/skills/types";
import { analyzeProjectStructure } from "@/lib/tools/projectTool";
import { reviewGeneratedFiles } from "@/lib/tools/reviewTool";
import { runValidation } from "@/lib/validation";

function createRunId() {
  return `run-${Date.now()}-${Math.random().toString(36).slice(2, 8)}`;
}

function usageEntry(input: {
  state: AgentState;
  taskId: string;
  match: SkillMatchResult;
  outputSummary: string;
  filesAffected: string[];
}): SkillUsageLogEntry {
  return {
    timestamp: new Date().toISOString(),
    userRequest: input.state.userRequest,
    taskId: input.taskId,
    selectedSkill: input.match.skillName,
    confidence: input.match.confidence,
    reason: input.match.reason,
    loadedFullSkill: input.match.shouldLoadFullSkill,
    outputSummary: input.outputSummary,
    filesAffected: input.filesAffected,
  };
}

export async function receiveUserRequest(input: string): Promise<AgentState> {
  const projectContext = await analyzeProjectStructure();

  return {
    id: createRunId(),
    userRequest: input,
    stage: "analyzing",
    projectContext,
    tasks: [],
    generatedFiles: [],
    reviewFindings: [],
    skillUsage: [],
    candidateSkills: [],
    logs: [`Received user request at ${new Date().toISOString()}`],
    startedAt: new Date().toISOString(),
  };
}

export function analyzeRequirement(input: string) {
  return analyzeRequirementText(input);
}

export async function scanAvailableSkills(discovery = new SkillDiscoveryService()) {
  const skills = await discovery.getAllSkills();
  return {
    skills,
    logs: discovery.getLogs(),
  };
}

async function runSelectedSkillsForTask(input: {
  state: AgentState;
  task: Task;
  matches: SkillMatchResult[];
  discovery: SkillDiscoveryService;
  executor: SkillExecutor;
}) {
  for (const match of input.matches.filter((item) => item.shouldLoadFullSkill)) {
    try {
      const skill = await input.executor.loadFullSkill(match.skillName);
      const result = await input.executor.executeSkill({
        skill,
        task: input.task,
        userRequest: input.state.userRequest,
        projectContext: input.state.projectContext,
        confidence: match.confidence,
        reason: match.reason,
      });
      const entry = usageEntry({
        state: input.state,
        taskId: input.task.id,
        match,
        outputSummary: result.outputSummary,
        filesAffected: result.filesAffected,
      });

      input.state.skillUsage.push(entry);
      input.state.logs.push(...result.logs);
      await input.executor.logSkillUsage(entry).catch((error) => {
        input.state.logs.push(`Skill usage log write skipped: ${error instanceof Error ? error.message : String(error)}`);
      });
    } catch (error) {
      input.state.logs.push(`Skill ${match.skillName} failed and agent continued with normal flow: ${error instanceof Error ? error.message : String(error)}`);
    }
  }
}

export async function createProjectPlanWithSkills(state: AgentState, requirementMatches: SkillMatchResult[]) {
  const selectedNames = requirementMatches.map((match) => `${match.skillName} (${match.confidence.toFixed(2)})`);
  return createProjectPlan(state.requirement ?? analyzeRequirement(state.userRequest), selectedNames);
}

export async function runAgent(input: string, options: AgentRunOptions = {}): Promise<AgentReport> {
  const state = await receiveUserRequest(input);
  const discovery = new SkillDiscoveryService();
  const matcher = new SkillMatcher(discovery);
  const executor = new SkillExecutor(discovery);
  const writeDraftFiles = options.writeDraftFiles ?? true;
  const maxTasks = options.maxTasksToExecute ?? 20;

  try {
    state.requirement = analyzeRequirement(input);
    state.logs.push("Requirement analysis completed with local structured heuristics.");

    const scanned = await scanAvailableSkills(discovery);
    state.logs.push(`Discovered ${scanned.skills.length} Skill metadata entries.`);
    state.logs.push(...scanned.logs);

    const requirementMatches = await matcher.matchSkills({
      userRequest: input,
      projectContext: state.projectContext,
      agentStage: "analyzing",
    });
    state.candidateSkills.push(...requirementMatches.map((match) => `${match.skillName}:${match.confidence}`));

    state.stage = "planning";
    state.plan = await createProjectPlanWithSkills(state, requirementMatches);
    state.tasks = generateTasks(state.plan).slice(0, maxTasks);

    await runSelectedSkillsForTask({
      state,
      task: {
        id: "requirement",
        title: "Requirement-level Skill guidance",
        type: "documentation",
        description: state.requirement.summary,
        status: "completed",
        stage: "planning",
        files: [],
        dependencies: [],
        riskLevel: "low",
        skillHints: requirementMatches.map((match) => match.skillName),
      },
      matches: requirementMatches,
      discovery,
      executor,
    });

    state.stage = "coding";
    const generatedFiles: GeneratedFile[] = [];

    for (const task of state.tasks) {
      task.status = "running";
      task.stage = "coding";
      const taskStage =
        task.type === "test" ? "testing" : task.type === "review" ? "reviewing" : task.type === "deployment" ? "deploying" : "coding";
      const taskMatches = await matcher.matchSkills({
        userRequest: input,
        taskType: task.type,
        projectContext: state.projectContext,
        currentFiles: [...task.files, ...task.skillHints],
        agentStage: taskStage,
      });

      state.candidateSkills.push(...taskMatches.map((match) => `${task.id}:${match.skillName}:${match.confidence}`));
      await runSelectedSkillsForTask({ state, task, matches: taskMatches, discovery, executor });

      const result = await executeTask({
        task,
        requirement: state.requirement,
        projectContext: state.projectContext,
        runId: state.id,
        writeDraftFiles,
      });

      generatedFiles.push(...result.generatedFiles);
      state.logs.push(...result.logs, result.summary);
      task.status = result.success ? "completed" : "failed";
    }

    state.generatedFiles = generatedFiles;
    state.stage = "reviewing";
    state.reviewFindings = reviewGeneratedFiles(generatedFiles);
    state.logs.push(`Static review completed with ${state.reviewFindings.length} finding(s).`);

    state.stage = "validating";
    state.validation = await runValidation(state.projectContext, !(options.executeValidation ?? false));
    state.logs.push(state.validation.summary);

    if (!state.validation.success) {
      const failingLogs = state.validation.results.filter((result) => !result.success).map((result) => result.output);
      const repairMatches = await matcher.matchSkills({
        userRequest: input,
        projectContext: state.projectContext,
        errorLogs: failingLogs,
        agentStage: "validating",
        lastValidationFailed: true,
      });
      state.candidateSkills.push(...repairMatches.map((match) => `repair:${match.skillName}:${match.confidence}`));
    }

    state.stage = "completed";
    state.completedAt = new Date().toISOString();
    return produceFinalReport(state);
  } catch (error) {
    state.stage = "failed";
    state.logs.push(error instanceof Error ? error.message : String(error));
    state.completedAt = new Date().toISOString();
    return produceFinalReport(state);
  }
}

export async function planOnly(input: string, projectContext?: ProjectContext) {
  const context = projectContext ?? (await analyzeProjectStructure());
  const discovery = new SkillDiscoveryService();
  const matcher = new SkillMatcher(discovery);
  const requirement = analyzeRequirement(input);
  const matches = await matcher.matchSkills({
    userRequest: input,
    projectContext: context,
    agentStage: "planning",
  });

  return {
    requirement,
    plan: createProjectPlan(requirement, matches.map((match) => `${match.skillName} (${match.confidence.toFixed(2)})`)),
    skillMatches: matches,
  };
}
