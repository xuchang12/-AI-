import type { AgentReport, AgentState, ValidationResult } from "@/lib/agent/types";

const skippedValidation: ValidationResult = {
  success: true,
  results: [],
  summary: "Validation was not requested for this run.",
};

export function produceFinalReport(state: AgentState): AgentReport {
  const generatedFiles = state.generatedFiles;

  return {
    id: state.id,
    status: state.stage === "failed" ? "failed" : "completed",
    requirementSummary: state.requirement?.summary ?? state.userRequest,
    planSummary: state.plan?.overview ?? "No plan was generated.",
    tasks: state.tasks,
    filesChanged: generatedFiles.filter((file) => file.written).map((file) => file.path),
    generatedFiles,
    reviewFindings: state.reviewFindings,
    validation: state.validation ?? skippedValidation,
    skillUsage: state.skillUsage,
    candidateSkills: state.candidateSkills,
    logs: state.logs,
    nextSteps: [
      "Connect the LLM adapter to the chosen model and add streaming progress events.",
      "Move draft code application behind a human approval step with file-level diffs.",
      "Persist Agent runs and Skill usage through a real SQLite or PostgreSQL adapter.",
      "Add GitHub PR creation and deployment integrations once validation is green.",
      "Expand semantic Skill matching with embeddings while keeping metadata-first discovery.",
    ],
    reservedInterfaces: [
      "OpenAI-compatible LLM client",
      "DatabaseAdapter for SQLite/PostgreSQL replacement",
      "SkillCreator.suggestNewSkill for repeated unmatched tasks",
      "ShellTool allowlist for sandboxed validation",
      "Deployment Skill for Vercel/Netlify/Docker documentation and future guarded deploys",
    ],
  };
}
