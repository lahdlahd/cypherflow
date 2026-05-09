import { AllocationChart } from "../../../src/components/widgets/AllocationChart";
import { HealthScore } from "../../../src/components/widgets/HealthScore";
import { SectionHeader } from "../../../src/components/widgets/SectionHeader";
import { StatCard } from "../../../src/components/widgets/StatCard";

export default function AnalyticsPage() {
  return (
    <div className="space-y-8">
      <SectionHeader
        kicker="Portfolio intelligence"
        title="Encrypted analytics suite"
        subtitle="Track confidential performance signals and AI-predicted volatility bands."
      />
      <div className="grid gap-6 lg:grid-cols-3">
        <StatCard label="Volatility" value="Low" hint="12h trend stable" />
        <StatCard label="Exposure" value="62%" hint="Risk-adjusted target" />
        <HealthScore />
      </div>
      <div className="grid gap-6 lg:grid-cols-2">
        <AllocationChart />
        <StatCard label="Encrypted yield" value="5.2%" hint="APR on staked assets" />
      </div>
    </div>
  );
}
