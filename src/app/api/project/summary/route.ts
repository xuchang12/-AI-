import { NextResponse } from "next/server";
import { apiError, apiSuccess } from "@/lib/api/response";
import { analyzeProjectStructure } from "@/lib/tools/projectTool";

export const runtime = "nodejs";

export async function GET() {
  const logs: string[] = [];

  try {
    const summary = await analyzeProjectStructure();
    logs.push(`Project summary detected ${summary.files.length} file(s).`);

    return NextResponse.json(apiSuccess(summary, logs));
  } catch (error) {
    return NextResponse.json(apiError(error instanceof Error ? error.message : String(error), logs), { status: 500 });
  }
}
