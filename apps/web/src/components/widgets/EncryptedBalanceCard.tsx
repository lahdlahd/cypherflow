import { GlassPanel } from "./GlassPanel";

export function EncryptedBalanceCard() {
  return (
    <GlassPanel className="p-6">
      <p className="text-xs uppercase tracking-[0.3em] text-slate-400">
        Encrypted treasury
      </p>
      <div className="mt-4 text-3xl font-semibold text-slate-50">$2.5M</div>
      <p className="mt-2 text-sm text-slate-300">
        Decrypted locally for your wallet only.
      </p>
    </GlassPanel>
  );
}
