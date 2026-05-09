import { NextResponse } from "next/server";
import { getTreasuryRecommendation } from "../../../src/lib/ai/treasury-ai";

export async function POST(request: Request) {
  const body = await request.json();
  const summary = typeof body?.summary === "string" ? body.summary : "";

  if (!summary) {
    return NextResponse.json({ error: "Summary required." }, { status: 400 });
  }

  try {
    const message = await getTreasuryRecommendation(summary);
    return NextResponse.json({ message });
  } catch (err) {
    const error = err instanceof Error ? err.message : "AI request failed.";
    return NextResponse.json({ error }, { status: 500 });
  }
}
