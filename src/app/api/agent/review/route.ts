import { NextResponse } from "next/server";
import { apiError, apiSuccess } from "@/lib/api/response";
import { readFileSafe } from "@/lib/tools/fileTool";
import { reviewCodeSnippet } from "@/lib/tools/reviewTool";

export const runtime = "nodejs";

export async function POST(request: Request) {
  const logs: string[] = [];

  try {
    const body = (await request.json()) as {
      code?: string;
      filePath?: string;
    };

    const code = body.filePath ? await readFileSafe(body.filePath) : body.code;

    if (!code?.trim()) {
      return NextResponse.json(apiError("code or filePath is required", logs), { status: 400 });
    }

    const findings = reviewCodeSnippet(code, body.filePath);
    logs.push(`Review completed with ${findings.length} finding(s).`);

    return NextResponse.json(apiSuccess({ findings }, logs));
  } catch (error) {
    return NextResponse.json(apiError(error instanceof Error ? error.message : String(error), logs), { status: 500 });
  }
}
