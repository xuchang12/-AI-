import type { AgentState } from "@/lib/agent/types";

export function finalReportPrompt(state: AgentState) {
  return `Create a concise final engineering report for this agent run.

Run ID: ${state.id}
Stage: ${state.stage}
Requirement: ${state.requirement?.summary ?? state.userRequest}
Tasks: ${state.tasks.map((task) => `${task.id}:${task.status}`).join(", ")}
Skills used: ${state.skillUsage.map((usage) => usage.selectedSkill).join(", ") || "none"}
Validation: ${state.validation?.summary ?? "not run"}

Include changed files, implemented capabilities, reserved interfaces, validation result, and next steps.`;
}
