export interface CodeReviewPromptInput {
  code: string;
  filePath?: string;
}

export function codeReviewPrompt(input: CodeReviewPromptInput) {
  return `Review the following code for bugs, type issues, edge cases, performance, and security.

File: ${input.filePath || "inline snippet"}

\`\`\`
${input.code}
\`\`\`

Return findings with severity, line reference when possible, explanation, and recommendation.`;
}
