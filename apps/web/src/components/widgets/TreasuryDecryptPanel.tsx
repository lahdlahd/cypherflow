"use client";

import { Button } from "../ui/button";
import { GlassPanel } from "./GlassPanel";
import { useRelayer } from "../../hooks/useRelayer";
import { useTreasuryReads } from "../../hooks/useTreasuryReads";

export function TreasuryDecryptPanel() {
  const { isReady, error: relayerError } = useRelayer();
  const {
    decrypted,
    isLoading,
    isDecrypting,
    error,
    decryptAll,
    refetch,
    isConfigured,
  } = useTreasuryReads();

  const status = relayerError ?? error;

  return (
    <GlassPanel className="p-6">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h3 className="text-lg font-semibold">Decrypt treasury state</h3>
          <p className="mt-2 text-sm text-slate-300">
            Decrypt locally to reveal balances and analytics.
          </p>
        </div>
        <div className="flex gap-2">
          <Button variant="outline" size="sm" onClick={() => refetch()}>
            Refresh
          </Button>
          <Button
            size="sm"
            disabled={!isReady || isLoading || isDecrypting || !isConfigured}
            onClick={decryptAll}
          >
            Decrypt
          </Button>
        </div>
      </div>
      <div className="mt-6 grid gap-4 md:grid-cols-2">
        <div className="rounded-2xl border border-white/10 bg-white/5 p-4">
          <p className="text-xs uppercase tracking-[0.2em] text-slate-400">Balance</p>
          <p className="mt-2 text-2xl font-semibold text-slate-50">
            {decrypted ? `$${Number(decrypted.balance).toLocaleString()}` : "Encrypted"}
          </p>
        </div>
        <div className="rounded-2xl border border-white/10 bg-white/5 p-4">
          <p className="text-xs uppercase tracking-[0.2em] text-slate-400">Allocation</p>
          <p className="mt-2 text-2xl font-semibold text-slate-50">
            {decrypted ? `${decrypted.allocationPct.toString()}%` : "Encrypted"}
          </p>
        </div>
        <div className="rounded-2xl border border-white/10 bg-white/5 p-4">
          <p className="text-xs uppercase tracking-[0.2em] text-slate-400">Treasury score</p>
          <p className="mt-2 text-2xl font-semibold text-slate-50">
            {decrypted ? decrypted.treasuryScore.toString() : "Encrypted"}
          </p>
        </div>
        <div className="rounded-2xl border border-white/10 bg-white/5 p-4">
          <p className="text-xs uppercase tracking-[0.2em] text-slate-400">Risk level</p>
          <p className="mt-2 text-2xl font-semibold text-slate-50">
            {decrypted ? decrypted.riskLevel.toString() : "Encrypted"}
          </p>
        </div>
      </div>
      {status ? <p className="mt-4 text-xs text-amber-300">{status}</p> : null}
    </GlassPanel>
  );
}
