import { NextResponse } from "next/server";
import { apiSuccess } from "@/lib/api/response";
import { mockAssets } from "@/lib/assets/mockAssets";

export const runtime = "nodejs";

export async function GET() {
  return NextResponse.json(apiSuccess({ assets: mockAssets }, [`Loaded ${mockAssets.length} mock asset(s).`]));
}
