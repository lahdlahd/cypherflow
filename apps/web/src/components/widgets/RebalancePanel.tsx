import { Button } from "../ui/button";
import { GlassPanel } from "./GlassPanel";

export function RebalancePanel() {
  return (
    <GlassPanel className="p-6">
      <h3 className="text-lg font-semibold">Rebalance simulation</h3>
      <p className="mt-2 text-sm text-slate-300">
        Simulate an encrypted rebalance before submitting to the relayer.
      </p>
      <div className="mt-6 space-y-4">
        <div>
          <div className="flex items-center justify-between text-xs uppercase tracking-[0.2em] text-slate-400">
            <span>Risk tilt</span>
            <span>Low</span>
          </div>
          <div className="mt-3 h-2 rounded-full bg-white/10">
            <div className="h-2 w-2/3 rounded-full bg-amber-300/80" />
          </div>
        </div>
        <div>
          <div className="flex items-center justify-between text-xs uppercase tracking-[0.2em] text-slate-400">
            <span>Liquidity reserve</span>
            <span>30%</span>
          </div>
          <div className="mt-3 h-2 rounded-full bg-white/10">
            <div className="h-2 w-1/3 rounded-full bg-sky-300/80" />
          </div>
        </div>
      </div>
      <Button className="mt-6 w-full">Generate encrypted tx</Button>
    </GlassPanel>
  );
}
