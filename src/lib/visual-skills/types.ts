export type VisualSkillCategory = "fashion" | "commerce" | "image-edit" | "video";

export type VisualSkillInputType =
  | "garment"
  | "model"
  | "face"
  | "background"
  | "pose"
  | "product"
  | "style"
  | "accessory"
  | "text";

export type VisualSkillOutputType = "image" | "video" | "detail-page";

export interface VisualSkillInput {
  id: string;
  label: string;
  type: VisualSkillInputType;
  required: boolean;
  maxCount?: number;
  helperText: string;
}

export interface VisualSkillExample {
  title: string;
  description: string;
}

export interface VisualSkill {
  id: string;
  name: string;
  shortName: string;
  description: string;
  category: VisualSkillCategory;
  requiredInputs: VisualSkillInput[];
  optionalInputs: VisualSkillInput[];
  outputType: VisualSkillOutputType;
  defaultModel: string;
  defaultParams: {
    aspectRatio: string;
    resolution: string;
    count: number;
    quality: "draft" | "standard" | "high";
  };
  promptTemplate: string;
  negativePrompt?: string;
  examples: VisualSkillExample[];
  status: "ready" | "mock" | "planned";
}

export interface SkillAssetInput {
  id: string;
  type: VisualSkillInputType;
  name: string;
  url: string;
}

export interface SkillPromptBuildInput {
  skill: VisualSkill;
  assets: SkillAssetInput[];
  userPrompt?: string;
  params?: Record<string, unknown>;
}

export interface SkillPromptBuildResult {
  prompt: string;
  negativePrompt?: string;
  missingInputs: VisualSkillInput[];
  usedAssets: SkillAssetInput[];
  params: Record<string, unknown>;
}
