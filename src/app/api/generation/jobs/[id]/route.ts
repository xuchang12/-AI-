import { NextResponse } from "next/server";
import { apiError, apiSuccess } from "@/lib/api/response";
import { getGenerationJob } from "@/lib/generation/jobStore";

export const runtime = "nodejs";

export async function GET(_: Request, context: { params: Promise<{ id: string }> }) {
  const logs: string[] = [];
  const params = await context.params;
  const job = getGenerationJob(params.id);

  if (!job) {
    return NextResponse.json(apiError(`Generation job not found: ${params.id}`, logs), { status: 404 });
  }

  logs.push(`Loaded generation job ${job.id}.`);

  return NextResponse.json(apiSuccess({ job }, logs));
}
