import { NextResponse } from "next/server";
import { apiError, apiSuccess } from "@/lib/api/response";
import { planOnly } from "@/lib/agent/orchestrator";

export const runtime = "nodejs";

export async function POST(request: Request) {
  const logs: string[] = [];

  try {
    const body = (await request.json()) as { input?: string };

    if (!body.input?.trim()) {
      return NextResponse.json(apiError("input is required", logs), { status: 400 });
    }

    const data = await planOnly(body.input);
    logs.push(`Plan generated with ${data.skillMatches.length} Skill candidate(s).`);

    return NextResponse.json(apiSuccess(data, logs));
  } catch (error) {
    return NextResponse.json(apiError(error instanceof Error ? error.message : String(error), logs), { status: 500 });
  }
}
