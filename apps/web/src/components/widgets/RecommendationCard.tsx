import { GlassPanel } from "./GlassPanel";

export function RecommendationCard() {
  return (
    <GlassPanel className="p-6">
      <h3 className="text-lg font-semibold">AI recommendations</h3>
      <p className="mt-3 text-sm text-slate-300">
        Rotate 6% of volatile exposure into stables to stabilize drawdown risk.
      </p>
      <div className="mt-4 rounded-2xl border border-white/10 bg-white/5 p-4 text-xs text-slate-300">
        AI model uses sanitized decrypted summaries only.
      </div>
    </GlassPanel>
  );
}
