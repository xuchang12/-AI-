import { NextResponse } from "next/server";
import { apiSuccess } from "@/lib/api/response";
import { listGenerationJobs } from "@/lib/generation/jobStore";

export const runtime = "nodejs";

export async function GET() {
  const jobs = listGenerationJobs();
  return NextResponse.json(apiSuccess({ jobs }, [`Loaded ${jobs.length} generation job(s).`]));
}
