import { GlassPanel } from "./GlassPanel";

const allocations = [
  { label: "ETH", value: 45 },
  { label: "LST", value: 28 },
  { label: "Stable", value: 17 },
  { label: "ALT", value: 10 },
];

export function AllocationChart() {
  return (
    <GlassPanel className="p-6">
      <div className="flex items-center justify-between">
        <h3 className="text-lg font-semibold">Encrypted allocations</h3>
        <p className="text-xs uppercase tracking-[0.2em] text-slate-400">
          Last decrypt 4m ago
        </p>
      </div>
      <div className="mt-6 space-y-3">
        {allocations.map((item) => (
          <div key={item.label} className="space-y-2">
            <div className="flex items-center justify-between text-sm text-slate-200">
              <span>{item.label}</span>
              <span className="text-slate-400">{item.value}%</span>
            </div>
            <div className="h-2 rounded-full bg-white/5">
              <div
                className="h-2 rounded-full bg-gradient-to-r from-sky-400/80 via-sky-200/80 to-amber-300/80"
                style={{ width: `${item.value}%` }}
              />
            </div>
          </div>
        ))}
      </div>
    </GlassPanel>
  );
}
