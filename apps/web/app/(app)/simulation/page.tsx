import { RebalancePanel } from "../../../src/components/widgets/RebalancePanel";
import { SectionHeader } from "../../../src/components/widgets/SectionHeader";
import { StatCard } from "../../../src/components/widgets/StatCard";

export default function SimulationPage() {
  return (
    <div className="space-y-8">
      <SectionHeader
        kicker="Rebalance lab"
        title="Encrypted simulation engine"
        subtitle="Model confidential rebalances and submit relay-ready transactions."
      />
      <div className="grid gap-6 lg:grid-cols-3">
        <RebalancePanel />
        <StatCard label="Simulations" value="3" hint="Pending review" />
        <StatCard label="Risk delta" value="-12" hint="Projected drawdown" />
      </div>
    </div>
  );
}
