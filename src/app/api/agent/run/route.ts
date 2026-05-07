import { NextResponse } from "next/server";
import { apiError, apiSuccess } from "@/lib/api/response";
import { runAgent } from "@/lib/agent/orchestrator";

export const runtime = "nodejs";

export async function POST(request: Request) {
  const logs: string[] = [];

  try {
    const body = (await request.json()) as {
      input?: string;
      writeDraftFiles?: boolean;
      executeValidation?: boolean;
    };

    if (!body.input?.trim()) {
      return NextResponse.json(apiError("input is required", logs), { status: 400 });
    }

    const report = await runAgent(body.input, {
      writeDraftFiles: body.writeDraftFiles ?? true,
      executeValidation: body.executeValidation ?? false,
    });

    return NextResponse.json(apiSuccess(report, report.logs));
  } catch (error) {
    return NextResponse.json(apiError(error instanceof Error ? error.message : String(error), logs), { status: 500 });
  }
}
