import { NextResponse } from "next/server";
import { apiError, apiSuccess } from "@/lib/api/response";
import { getVisualSkills } from "@/lib/visual-skills/registry";

export const runtime = "nodejs";

export async function GET() {
  const logs: string[] = [];

  try {
    const skills = getVisualSkills();
    logs.push(`Loaded ${skills.length} visual skill(s).`);

    return NextResponse.json(apiSuccess({ skills }, logs));
  } catch (error) {
    return NextResponse.json(apiError(error instanceof Error ? error.message : String(error), logs), { status: 500 });
  }
}
