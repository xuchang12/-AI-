import type { ProjectContext, ValidationResult } from "@/lib/agent/types";
import { runAllowedCommand } from "@/lib/tools/shellTool";

export async function runLint(projectContext: ProjectContext, dryRun = false) {
  if (!projectContext.scripts.lint) {
    return runAllowedCommand("npm run lint", { dryRun: true });
  }

  return runAllowedCommand("npm run lint", { dryRun });
}

export async function runTypeCheck(projectContext: ProjectContext, dryRun = false) {
  if (projectContext.scripts.typecheck) {
    return runAllowedCommand("npm run typecheck", { dryRun });
  }

  return runAllowedCommand("npx tsc --noEmit", { dryRun });
}

export async function runTests(projectContext: ProjectContext, dryRun = false) {
  if (!projectContext.scripts.test) {
    return {
      command: "npm test",
      success: true,
      skipped: true,
      output: "No test script was found.",
      durationMs: 0,
    };
  }

  return runAllowedCommand("npm test", { dryRun });
}

export async function runBuild(projectContext: ProjectContext, dryRun = false) {
  if (!projectContext.scripts.build) {
    return {
      command: "npm run build",
      success: true,
      skipped: true,
      output: "No build script was found.",
      durationMs: 0,
    };
  }

  return runAllowedCommand("npm run build", { dryRun, timeoutMs: 180_000 });
}

export function summarizeValidation(results: ValidationResult["results"]): ValidationResult {
  const blockingFailures = results.filter((result) => !result.success && !result.skipped);
  const skipped = results.filter((result) => result.skipped);

  return {
    success: blockingFailures.length === 0,
    results,
    summary:
      blockingFailures.length === 0
        ? `Validation passed with ${skipped.length} skipped command(s).`
        : `Validation failed in ${blockingFailures.map((result) => result.command).join(", ")}.`,
  };
}

export async function runValidation(projectContext: ProjectContext, dryRun = false): Promise<ValidationResult> {
  const results = [
    await runLint(projectContext, dryRun),
    await runTypeCheck(projectContext, dryRun),
    await runTests(projectContext, dryRun),
    await runBuild(projectContext, dryRun),
  ];

  return summarizeValidation(results);
}
