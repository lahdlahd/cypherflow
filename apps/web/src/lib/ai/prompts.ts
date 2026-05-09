export const systemPrompt = `You are the CipherFlow AI Treasury strategist.\nYou receive sanitized portfolio summaries (no raw balances).\nNever request or assume decrypted on-chain state.\nRespond with clear, concise treasury guidance, risk scoring, and next actions.`;

export function buildTreasuryPrompt(summary: string) {
  return `Treasury summary (sanitized):\n${summary}\n\nProvide:\n- Key risks\n- Diversification guidance\n- 3 next actions\n- A 0-100 health score and short explanation`;
}
