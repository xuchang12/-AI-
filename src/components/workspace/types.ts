import type { GenerationJob } from "@/lib/generation/types";
import type { SkillAssetInput, VisualSkill } from "@/lib/visual-skills/types";

export type WorkspaceTab = "skills" | "assets" | "results";

export interface CanvasNode {
  id: string;
  kind: "asset" | "result";
  title: string;
  subtitle: string;
  imageUrl?: string;
  x: number;
  y: number;
}

export interface WorkspaceState {
  skills: VisualSkill[];
  assets: SkillAssetInput[];
  selectedSkillId: string;
  selectedAssetIds: string[];
  nodes: CanvasNode[];
  jobs: GenerationJob[];
  prompt: string;
  activeTab: WorkspaceTab;
  status: string;
  isGenerating: boolean;
}
