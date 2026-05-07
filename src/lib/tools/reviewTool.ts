import type { GeneratedFile, ReviewFinding } from "@/lib/agent/types";

const secretPatterns = [/sk-[A-Za-z0-9_-]{20,}/, /api[_-]?key\s*[:=]\s*["'][^"']+["']/i, /password\s*[:=]\s*["'][^"']+["']/i];

export function reviewCodeSnippet(code: string, file?: string): ReviewFinding[] {
  const findings: ReviewFinding[] = [];
  const lines = code.split(/\r?\n/);

  lines.forEach((line, index) => {
    if (secretPatterns.some((pattern) => pattern.test(line))) {
      findings.push({
        severity: "error",
        title: "Potential secret in source",
        file,
        line: index + 1,
        message: "The code appears to contain a hardcoded secret or API key.",
        recommendation: "Move secrets to environment variables and document them in .env.example only.",
      });
    }

    if (/\beval\s*\(/.test(line) || /new Function\s*\(/.test(line)) {
      findings.push({
        severity: "warning",
        title: "Dynamic code execution",
        file,
        line: index + 1,
        message: "Dynamic execution makes generated code harder to audit and can become unsafe.",
        recommendation: "Use explicit parsing or typed dispatch instead of eval/new Function.",
      });
    }

    if (/\bany\b/.test(line) && file?.endsWith(".ts")) {
      findings.push({
        severity: "info",
        title: "Loose TypeScript type",
        file,
        line: index + 1,
        message: "The code uses any, which weakens type safety.",
        recommendation: "Replace any with a specific interface or unknown plus narrowing.",
      });
    }

    if (/rm -rf|Remove-Item|format\s+[a-z]:/i.test(line)) {
      findings.push({
        severity: "error",
        title: "Dangerous shell operation",
        file,
        line: index + 1,
        message: "The code references a destructive command.",
        recommendation: "Block destructive operations and require explicit human approval.",
      });
    }
  });

  return findings;
}

export function reviewGeneratedFiles(files: GeneratedFile[]): ReviewFinding[] {
  return files.flatMap((file) => reviewCodeSnippet(file.content, file.path));
}
