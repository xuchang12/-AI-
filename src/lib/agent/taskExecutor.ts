import path from "node:path";
import type { GeneratedFile, ProjectContext, Requirement, Task, TaskExecutionResult } from "@/lib/agent/types";
import { createApiRouteDraft, createDatabaseSchemaDraft, createFrontendDraft, createTestDraft } from "@/lib/tools/codeTool";
import { writeFileSafe } from "@/lib/tools/fileTool";

interface ExecuteTaskInput {
  task: Task;
  requirement: Requirement;
  projectContext: ProjectContext;
  runId: string;
  writeDraftFiles: boolean;
}

function draftForTask(task: Task, requirement: Requirement): GeneratedFile[] {
  if (task.type === "frontend") {
    return [createFrontendDraft(requirement)];
  }

  if (task.type === "backend") {
    return [createApiRouteDraft(requirement)];
  }

  if (task.type === "database") {
    return [createDatabaseSchemaDraft(requirement)];
  }

  if (task.type === "test") {
    return [createTestDraft(requirement)];
  }

  return [];
}

export async function executeTask(input: ExecuteTaskInput): Promise<TaskExecutionResult> {
  const generatedFiles = draftForTask(input.task, input.requirement);
  const logs: string[] = [];

  if (input.writeDraftFiles) {
    for (const file of generatedFiles) {
      const draftPath = path.join(".agent-output", input.runId, file.path);
      await writeFileSafe(draftPath, file.content, {
        allowOverwrite: true,
        purpose: `Draft output for ${input.task.title}`,
      });
      file.path = draftPath;
      file.written = true;
      logs.push(`Wrote safe draft file ${draftPath}`);
    }
  } else {
    logs.push(`Generated ${generatedFiles.length} draft files without writing to disk`);
  }

  return {
    taskId: input.task.id,
    success: true,
    summary:
      generatedFiles.length > 0
        ? `Generated ${generatedFiles.length} draft artifact(s) for ${input.task.title}.`
        : `No file artifact needed for ${input.task.title}.`,
    generatedFiles,
    logs,
  };
}
