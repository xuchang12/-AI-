import fs from "node:fs/promises";
import path from "node:path";

export interface SafeFileWriteOptions {
  allowOverwrite?: boolean;
  purpose: string;
}

const deniedBasenames = new Set([".env", "id_rsa", "id_dsa", "id_ed25519", "known_hosts"]);
const deniedSegments = new Set(["node_modules", ".git", ".next", ".ssh"]);
const sensitivePattern = /(secret|password|passwd|token|private[_-]?key|credential)/i;

export function getProjectRoot() {
  return process.cwd();
}

export function resolveSafePath(relativePath: string) {
  if (!relativePath || path.isAbsolute(relativePath)) {
    throw new Error("Only project-relative paths are allowed.");
  }

  const normalized = path.normalize(relativePath);
  const absolute = path.resolve(/* turbopackIgnore: true */ getProjectRoot(), normalized);
  const relative = path.relative(/* turbopackIgnore: true */ getProjectRoot(), absolute);
  const segments = relative.split(path.sep).filter(Boolean);
  const basename = path.basename(relative);

  if (relative.startsWith("..") || path.isAbsolute(relative)) {
    throw new Error(`Path escapes project root: ${relativePath}`);
  }

  if (deniedBasenames.has(basename) && basename !== ".env.example") {
    throw new Error(`Sensitive file access is blocked: ${basename}`);
  }

  if (segments.some((segment) => deniedSegments.has(segment))) {
    throw new Error(`Access to protected project directory is blocked: ${relativePath}`);
  }

  if (sensitivePattern.test(basename) && basename !== ".env.example") {
    throw new Error(`Potential secret file access is blocked: ${basename}`);
  }

  return absolute;
}

export async function readFileSafe(relativePath: string) {
  const absolute = resolveSafePath(relativePath);
  return fs.readFile(absolute, "utf8");
}

export async function writeFileSafe(relativePath: string, content: string, options: SafeFileWriteOptions) {
  const absolute = resolveSafePath(relativePath);
  const existing = await fs
    .access(absolute)
    .then(() => true)
    .catch(() => false);

  if (existing && !options.allowOverwrite) {
    throw new Error(`Refusing to overwrite ${relativePath} without an explicit overwrite allowance.`);
  }

  if (/OPENAI_API_KEY\s*=\s*["'][^"']+["']/.test(content) || /sk-[A-Za-z0-9_-]{20,}/.test(content)) {
    throw new Error("Refusing to write content that appears to contain an API key.");
  }

  await fs.mkdir(path.dirname(absolute), { recursive: true });
  await fs.writeFile(absolute, content, "utf8");

  return {
    path: relativePath,
    absolutePath: absolute,
    purpose: options.purpose,
    overwritten: existing,
  };
}

export async function createDirectorySafe(relativePath: string) {
  const absolute = resolveSafePath(relativePath);
  await fs.mkdir(absolute, { recursive: true });
  return absolute;
}
