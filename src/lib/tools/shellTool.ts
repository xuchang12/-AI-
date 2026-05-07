import { exec } from "node:child_process";
import { promisify } from "node:util";
import type { ValidationCommandResult } from "@/lib/agent/types";

const execAsync = promisify(exec);

const allowedCommands = new Set([
  "npm install",
  "npm run lint",
  "npm run typecheck",
  "npm test",
  "npm run test",
  "npm run build",
  "npx tsc --noEmit",
]);

const dangerousPattern =
  /(\brm\b|\brmdir\b|\bdel\b|\bformat\b|\bshutdown\b|\bRemove-Item\b|\bInvoke-WebRequest\b|\bcurl\b|\bwget\b|&&|\|\||;|`|\$\()/i;

export interface RunAllowedCommandOptions {
  dryRun?: boolean;
  timeoutMs?: number;
}

export function isCommandAllowed(command: string) {
  const trimmed = command.trim();
  if (dangerousPattern.test(trimmed)) {
    return false;
  }

  return allowedCommands.has(trimmed);
}

export async function runAllowedCommand(
  command: string,
  options: RunAllowedCommandOptions = {},
): Promise<ValidationCommandResult> {
  const startedAt = Date.now();
  const trimmed = command.trim();

  if (!isCommandAllowed(trimmed)) {
    return {
      command: trimmed,
      success: false,
      skipped: true,
      output: `Command is not in the allowlist: ${trimmed}`,
      durationMs: Date.now() - startedAt,
    };
  }

  if (options.dryRun) {
    return {
      command: trimmed,
      success: true,
      skipped: true,
      output: `Dry run: ${trimmed}`,
      durationMs: Date.now() - startedAt,
    };
  }

  try {
    const result = await execAsync(trimmed, {
      cwd: process.cwd(),
      timeout: options.timeoutMs ?? 120_000,
      maxBuffer: 1024 * 1024 * 6,
    });

    return {
      command: trimmed,
      success: true,
      skipped: false,
      output: `${result.stdout}${result.stderr}`.trim(),
      durationMs: Date.now() - startedAt,
    };
  } catch (error) {
    const output =
      error instanceof Error && "stdout" in error
        ? `${String((error as Error & { stdout?: string }).stdout ?? "")}${String(
            (error as Error & { stderr?: string }).stderr ?? "",
          )}`.trim()
        : error instanceof Error
          ? error.message
          : String(error);

    return {
      command: trimmed,
      success: false,
      skipped: false,
      output,
      durationMs: Date.now() - startedAt,
    };
  }
}
