import { NextResponse } from "next/server";
import { apiError, apiSuccess } from "@/lib/api/response";
import { runVisualGeneration } from "@/lib/generation/generationService";
import type { GenerationProvider } from "@/lib/generation/types";
import type { SkillAssetInput } from "@/lib/visual-skills/types";

export const runtime = "nodejs";

export async function POST(request: Request) {
  const logs: string[] = [];

  try {
    const body = (await request.json()) as {
      skillId?: string;
      assets?: SkillAssetInput[];
      userPrompt?: string;
      provider?: GenerationProvider;
      params?: Record<string, unknown>;
    };

    if (!body.skillId) {
      return NextResponse.json(apiError("skillId is required", logs), { status: 400 });
    }

    const data = await runVisualGeneration({
      skillId: body.skillId,
      assets: body.assets ?? [],
      userPrompt: body.userPrompt,
      provider: body.provider,
      params: body.params,
    });

    if (data.validationError) {
      return NextResponse.json(apiError(data.validationError, logs), { status: 400 });
    }

    logs.push(`Generation job ${data.job?.id ?? "unknown"} finished with status ${data.job?.status ?? "unknown"}.`);

    return NextResponse.json(apiSuccess(data, logs));
  } catch (error) {
    return NextResponse.json(apiError(error instanceof Error ? error.message : String(error), logs), { status: 500 });
  }
}
