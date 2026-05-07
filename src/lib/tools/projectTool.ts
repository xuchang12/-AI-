import fs from "node:fs/promises";
import path from "node:path";
import type { ProjectContext } from "@/lib/agent/types";

const ignoredDirectories = new Set(["node_modules", ".next", ".git", ".agent-output"]);

async function exists(relativePath: string) {
  return fs
    .access(path.join(/*turbopackIgnore: true*/ process.cwd(), relativePath))
    .then(() => true)
    .catch(() => false);
}

async function readPackageJson() {
  try {
    const raw = await fs.readFile(path.join(/*turbopackIgnore: true*/ process.cwd(), "package.json"), "utf8");
    return JSON.parse(raw) as {
      scripts?: Record<string, string>;
      dependencies?: Record<string, string>;
      devDependencies?: Record<string, string>;
    };
  } catch {
    return {};
  }
}

async function walkFiles(dir: string, limit = 240): Promise<string[]> {
  const root = /*turbopackIgnore: true*/ process.cwd();
  const files: string[] = [];

  async function walk(current: string) {
    if (files.length >= limit) {
      return;
    }

    const entries = await fs.readdir(current, { withFileTypes: true }).catch(() => []);
    for (const entry of entries) {
      if (files.length >= limit) {
        return;
      }

      if (entry.isDirectory() && ignoredDirectories.has(entry.name)) {
        continue;
      }

      const absolute = path.join(current, entry.name);
      if (entry.isDirectory()) {
        await walk(absolute);
      } else {
        files.push(path.relative(root, absolute).replaceAll("\\", "/"));
      }
    }
  }

  await walk(dir);
  return files;
}

function detectPackageManager(files: string[]): ProjectContext["packageManager"] {
  if (files.includes("pnpm-lock.yaml")) return "pnpm";
  if (files.includes("yarn.lock")) return "yarn";
  if (files.includes("bun.lockb") || files.includes("bun.lock")) return "bun";
  if (files.includes("package-lock.json") || files.includes("package.json")) return "npm";
  return "unknown";
}

export async function analyzeProjectStructure(): Promise<ProjectContext> {
  const packageJson = await readPackageJson();
  const files = await walkFiles(/*turbopackIgnore: true*/ process.cwd());
  const dependencies = packageJson.dependencies ?? {};
  const devDependencies = packageJson.devDependencies ?? {};
  const allDeps = { ...dependencies, ...devDependencies };
  const hasNext = Boolean(allDeps.next) || (await exists("next.config.ts")) || (await exists("next.config.js"));
  const hasTailwind = Boolean(allDeps.tailwindcss) || files.some((file) => file.includes("tailwind"));
  const routes = files.filter((file) => file.match(/src\/app\/.+\/(page|route)\.tsx?$/) || file.match(/src\/app\/(page|route)\.tsx?$/));
  const componentDirectories = files
    .filter((file) => file.includes("/components/") || file.startsWith("src/components/"))
    .map((file) => file.split("/").slice(0, -1).join("/"));

  return {
    rootDir: process.cwd(),
    packageManager: detectPackageManager(files),
    framework: hasNext ? "Next.js App Router" : "Unknown",
    language: files.some((file) => file.endsWith(".ts") || file.endsWith(".tsx")) ? "TypeScript" : "Unknown",
    styling: hasTailwind ? "Tailwind CSS" : "Unknown",
    scripts: packageJson.scripts ?? {},
    dependencies,
    devDependencies,
    routes,
    componentDirectories: [...new Set(componentDirectories)],
    sourceDirectories: [...new Set(files.filter((file) => file.startsWith("src/")).map((file) => file.split("/").slice(0, 2).join("/")))],
    files,
    deployment: files.some((file) => file === "vercel.json") ? "Vercel config detected" : "No deployment config detected",
    notes: [
      hasNext ? "Next.js detected from dependencies/config." : "No framework-specific dependency detected.",
      hasTailwind ? "Tailwind CSS detected." : "No Tailwind config detected.",
    ],
  };
}
