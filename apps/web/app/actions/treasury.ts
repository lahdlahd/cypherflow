"use server";

import { getTreasuryRecommendation } from "../../src/lib/ai/treasury-ai";

type TreasuryActionState = {
  ok: boolean;
  message: string;
};

export async function requestTreasuryAdvice(
  _prevState: TreasuryActionState,
  formData: FormData
): Promise<TreasuryActionState> {
  const summary = String(formData.get("summary") ?? "").trim();
  if (!summary) {
    return { ok: false, message: "Provide a sanitized summary before sending." };
  }

  try {
    const message = await getTreasuryRecommendation(summary);
    return { ok: true, message };
  } catch (err) {
    const error = err instanceof Error ? err.message : "AI request failed.";
    return { ok: false, message: error };
  }
}
