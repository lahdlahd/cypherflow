import { GlassPanel } from "./GlassPanel";

export function HealthScore() {
  return (
    <GlassPanel className="p-6">
      <p className="text-xs uppercase tracking-[0.3em] text-slate-400">
        Treasury health
      </p>
      <div className="mt-4 flex items-center gap-4">
        <div className="text-3xl font-semibold text-slate-50">82</div>
        <div className="text-xs text-slate-400">
          Stable trend
          <span className="block text-slate-500">Low risk</span>
        </div>
      </div>
      <div className="mt-4 h-2 rounded-full bg-white/10">
        <div className="h-2 w-4/5 rounded-full bg-gradient-to-r from-emerald-400/80 to-sky-300/80" />
      </div>
    </GlassPanel>
  );
}
