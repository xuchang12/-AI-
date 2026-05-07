import type { SkillAssetInput, SkillPromptBuildInput, SkillPromptBuildResult, VisualSkillInput } from "@/lib/visual-skills/types";

function assetsByType(assets: SkillAssetInput[], type: string) {
  return assets.filter((asset) => asset.type === type);
}

function describeAssetRefs(assets: SkillAssetInput[], type: string) {
  const matched = assetsByType(assets, type);
  if (matched.length === 0) {
    return `[${type} reference missing]`;
  }

  return matched.map((asset) => `${asset.name} (${asset.type})`).join(", ");
}

export function getMissingRequiredInputs(input: SkillPromptBuildInput): VisualSkillInput[] {
  return input.skill.requiredInputs.filter((slot) => assetsByType(input.assets, slot.type).length === 0);
}

export function buildVisualSkillPrompt(input: SkillPromptBuildInput): SkillPromptBuildResult {
  const missingInputs = getMissingRequiredInputs(input);
  const usedAssets = input.assets.filter((asset) =>
    [...input.skill.requiredInputs, ...input.skill.optionalInputs].some((slot) => slot.type === asset.type),
  );

  const prompt = input.skill.promptTemplate
    .replaceAll("{garment}", describeAssetRefs(input.assets, "garment"))
    .replaceAll("{model}", describeAssetRefs(input.assets, "model"))
    .replaceAll("{face}", describeAssetRefs(input.assets, "face"))
    .replaceAll("{background}", describeAssetRefs(input.assets, "background"))
    .replaceAll("{pose}", describeAssetRefs(input.assets, "pose"))
    .replaceAll("{product}", describeAssetRefs(input.assets, "product"))
    .replaceAll("{style}", describeAssetRefs(input.assets, "style"))
    .replaceAll("{userPrompt}", input.userPrompt?.trim() ? `User direction: ${input.userPrompt.trim()}` : "")
    .trim();

  return {
    prompt,
    negativePrompt: input.skill.negativePrompt,
    missingInputs,
    usedAssets,
    params: {
      ...input.skill.defaultParams,
      ...input.params,
      skillId: input.skill.id,
      outputType: input.skill.outputType,
    },
  };
}
