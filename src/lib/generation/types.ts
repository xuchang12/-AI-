import type { SkillAssetInput } from "@/lib/visual-skills/types";

export type GenerationProvider = "mock" | "nano-banana" | "proxy";

export type GenerationJobStatus = "queued" | "running" | "completed" | "failed";

export interface ImageGenerationRequest {
  skillId: string;
  prompt: string;
  negativePrompt?: string;
  inputImages: SkillAssetInput[];
  provider: GenerationProvider;
  model: string;
  width?: number;
  height?: number;
  count: number;
  params: Record<string, unknown>;
}

export interface GeneratedImage {
  id: string;
  url: string;
  width: number;
  height: number;
  alt: string;
}

export interface ImageGenerationResult {
  jobId: string;
  status: GenerationJobStatus;
  images: GeneratedImage[];
  provider: GenerationProvider;
  rawResponse?: unknown;
  error?: string;
}

export interface ImageGenerationAdapter {
  name: GenerationProvider;
  generateImage(input: ImageGenerationRequest): Promise<ImageGenerationResult>;
}

export interface GenerationJob {
  id: string;
  skillId: string;
  status: GenerationJobStatus;
  provider: GenerationProvider;
  prompt: string;
  negativePrompt?: string;
  inputImages: SkillAssetInput[];
  images: GeneratedImage[];
  error?: string;
  createdAt: string;
  updatedAt: string;
}
