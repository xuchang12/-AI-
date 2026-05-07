import type { GenerationJob, ImageGenerationRequest, ImageGenerationResult } from "@/lib/generation/types";

const jobs = new Map<string, GenerationJob>();

export function createGenerationJob(request: ImageGenerationRequest) {
  const now = new Date().toISOString();
  const id = `job-${Date.now()}-${Math.random().toString(36).slice(2, 8)}`;
  const job: GenerationJob = {
    id,
    skillId: request.skillId,
    status: "queued",
    provider: request.provider,
    prompt: request.prompt,
    negativePrompt: request.negativePrompt,
    inputImages: request.inputImages,
    images: [],
    createdAt: now,
    updatedAt: now,
  };

  jobs.set(id, job);
  return job;
}

export function markJobRunning(id: string) {
  const job = jobs.get(id);
  if (!job) return null;

  const updated: GenerationJob = {
    ...job,
    status: "running",
    updatedAt: new Date().toISOString(),
  };
  jobs.set(id, updated);
  return updated;
}

export function completeGenerationJob(id: string, result: ImageGenerationResult) {
  const job = jobs.get(id);
  if (!job) return null;

  const updated: GenerationJob = {
    ...job,
    status: result.status,
    images: result.images,
    error: result.error,
    updatedAt: new Date().toISOString(),
  };
  jobs.set(id, updated);
  return updated;
}

export function failGenerationJob(id: string, error: string) {
  const job = jobs.get(id);
  if (!job) return null;

  const updated: GenerationJob = {
    ...job,
    status: "failed",
    error,
    updatedAt: new Date().toISOString(),
  };
  jobs.set(id, updated);
  return updated;
}

export function getGenerationJob(id: string) {
  return jobs.get(id) ?? null;
}

export function listGenerationJobs() {
  return [...jobs.values()].sort((a, b) => b.createdAt.localeCompare(a.createdAt));
}
