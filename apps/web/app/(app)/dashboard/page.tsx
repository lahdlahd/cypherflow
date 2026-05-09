import { AllocationChart } from "../../../src/components/widgets/AllocationChart";
import { ActivityList } from "../../../src/components/widgets/ActivityList";
import { EncryptedBalanceCard } from "../../../src/components/widgets/EncryptedBalanceCard";
import { HealthScore } from "../../../src/components/widgets/HealthScore";
import { RecommendationCard } from "../../../src/components/widgets/RecommendationCard";
import { SectionHeader } from "../../../src/components/widgets/SectionHeader";
import { StatCard } from "../../../src/components/widgets/StatCard";
import { TreasuryActionsPanel } from "../../../src/components/widgets/TreasuryActionsPanel";
import { TreasuryDecryptPanel } from "../../../src/components/widgets/TreasuryDecryptPanel";
import { TransactionHistoryPanel } from "../../../src/components/widgets/TransactionHistoryPanel";

export default function DashboardPage() {
  return (
    <div className="space-y-8">
      <SectionHeader
        kicker="Treasury overview"
        title="Encrypted treasury command center"
        subtitle="Monitor confidential balances, policy scores, and AI-led guidance in real time."
      />
      <div className="grid gap-6 lg:grid-cols-3">
        <EncryptedBalanceCard />
        <HealthScore />
        <StatCard
          label="Liquidity"
          value="30%"
          hint="Reserve stable drawdown buffer"
        />
      </div>
      <div className="grid gap-6 lg:grid-cols-3">
        <div className="lg:col-span-2">
          <AllocationChart />
        </div>
        <RecommendationCard />
      </div>
      <div className="grid gap-6 lg:grid-cols-3">
        <div className="lg:col-span-2">
          <ActivityList />
        </div>
        <StatCard
          label="Encrypted actions"
          value="14"
          hint="Last 24h relay transactions"
        />
      </div>
      <div className="grid gap-6 lg:grid-cols-2">
        <TreasuryDecryptPanel />
        <TransactionHistoryPanel />
      </div>
      <TreasuryActionsPanel />
    </div>
  );
}
