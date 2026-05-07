import type { GenerationProvider, ImageGenerationAdapter, ImageGenerationRequest } from "@/lib/generation/types";
import { MockImageGenerationAdapter } from "@/lib/generation/adapters/mockAdapter";
import { NanoBananaImageAdapter } from "@/lib/generation/adapters/nanoBananaAdapter";
import { ProxyImageGenerationAdapter } from "@/lib/generation/adapters/proxyAdapter";
import { completeGenerationJob, createGenerationJob, failGenerationJob, markJobRunning } from "@/lib/generation/jobStore";
import { buildVisualSkillPrompt } from "@/lib/visual-skills/promptBuilder";
import { getVisualSkillById } from "@/lib/visual-skills/registry";
import type { SkillAssetInput } from "@/lib/visual-skills/types";

const adapters: Record<GenerationProvider, ImageGenerationAdapter> = {
  mock: new MockImageGenerationAdapter(),
  "nano-banana": new NanoBananaImageAdapter(),
  proxy: new ProxyImageGenerationAdapter(),
};

export interface RunVisualGenerationInput {
  skillId: string;
  assets: SkillAssetInput[];
  userPrompt?: string;
  provider?: GenerationProvider;
  params?: Record<string, unknown>;
}

export async function runVisualGeneration(input: RunVisualGenerationInput) {
  const skill = getVisualSkillById(input.skillId);

  if (!skill) {
    throw new Error(`Unknown visual skill: ${input.skillId}`);
  }

  const promptBuild = buildVisualSkillPrompt({
    skill,
    assets: input.assets,
    userPrompt: input.userPrompt,
    params: input.params,
  });

  if (promptBuild.missingInputs.length > 0) {
    return {
      job: null,
      promptBuild,
      result: null,
      validationError: `Missing required inputs: ${promptBuild.missingInputs.map((slot) => slot.label).join(", ")}`,
    };
  }

  const provider = input.provider ?? (process.env.DEFAULT_IMAGE_PROVIDER as GenerationProvider | undefined) ?? "mock";
  const adapter = adapters[provider] ?? adapters.mock;
  const count = Number(promptBuild.params.count ?? skill.defaultParams.count ?? 1);

  const request: ImageGenerationRequest = {
    skillId: skill.id,
    prompt: promptBuild.prompt,
    negativePrompt: promptBuild.negativePrompt,
    inputImages: promptBuild.usedAssets,
    provider: adapter.name,
    model: skill.defaultModel,
    count,
    params: promptBuild.params,
  };
  const job = createGenerationJob(request);
  markJobRunning(job.id);

  try {
    const providerResult = await adapter.generateImage(request);
    const completed = completeGenerationJob(job.id, {
      ...providerResult,
      jobId: job.id,
    });

    return {
      job: completed,
      promptBuild,
      result: providerResult,
      validationError: null,
    };
  } catch (error) {
    const failed = failGenerationJob(job.id, error instanceof Error ? error.message : String(error));
    return {
      job: failed,
      promptBuild,
      result: null,
      validationError: null,
    };
  }
}
