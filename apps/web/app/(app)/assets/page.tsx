import { DecryptionNotice } from "../../../src/components/widgets/DecryptionNotice";
import { EncryptedBalanceCard } from "../../../src/components/widgets/EncryptedBalanceCard";
import { SectionHeader } from "../../../src/components/widgets/SectionHeader";
import { StatCard } from "../../../src/components/widgets/StatCard";

export default function AssetsPage() {
  return (
    <div className="space-y-8">
      <SectionHeader
        kicker="Encrypted assets"
        title="Confidential asset registry"
        subtitle="Review asset mix and decrypt balances only when you authorize it."
      />
      <div className="grid gap-6 lg:grid-cols-3">
        <EncryptedBalanceCard />
        <StatCard label="Vaults" value="6" hint="Active encrypted strategies" />
        <StatCard label="Decryption" value="Enabled" hint="Wallet approval required" />
      </div>
      <DecryptionNotice />
    </div>
  );
}
