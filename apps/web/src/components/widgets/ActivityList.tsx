import { GlassPanel } from "./GlassPanel";

const activity = [
  {
    title: "Encrypted deposit confirmed",
    time: "2m ago",
    detail: "2.5M treasury units encrypted",
  },
  {
    title: "Allocation update queued",
    time: "12m ago",
    detail: "LST exposure +3%",
  },
  {
    title: "AI recommendation accepted",
    time: "1h ago",
    detail: "Diversify to stables",
  },
];

export function ActivityList() {
  return (
    <GlassPanel className="p-6">
      <h3 className="text-lg font-semibold">Transaction activity</h3>
      <div className="mt-6 space-y-4">
        {activity.map((item) => (
          <div key={item.title} className="space-y-1">
            <p className="text-sm text-slate-100">{item.title}</p>
            <p className="text-xs text-slate-400">{item.detail}</p>
            <p className="text-xs text-slate-500">{item.time}</p>
          </div>
        ))}
      </div>
    </GlassPanel>
  );
}
