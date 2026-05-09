"use client";

import { useMemo, useState } from "react";
import { type Address } from "viem";
import { useAccount } from "wagmi";
import { Button } from "../ui/button";
import { Input } from "../ui/input";
import { GlassPanel } from "./GlassPanel";
import { encryptUint64 } from "../../lib/relayer-helpers";
import { useRelayer } from "../../hooks/useRelayer";
import { useTreasuryWrites } from "../../hooks/useTreasuryWrites";
import { useTxHistory } from "../../hooks/useTxHistory";

export function TreasuryActionsPanel() {
  const { address } = useAccount();
  const { isLoading, isReady, error, refresh } = useRelayer();
  const {
    isPending,
    isConfigured,
    depositEncrypted,
    updateAllocation,
    rebalance,
    updateAnalytics,
    storeMemory,
    grantViewer,
  } = useTreasuryWrites();
  const { addItem } = useTxHistory();

  const [depositValue, setDepositValue] = useState("2500000");
  const [allocationValue, setAllocationValue] = useState("45");
  const [scoreValue, setScoreValue] = useState("82");
  const [riskValue, setRiskValue] = useState("18");
  const [memoryValue, setMemoryValue] = useState("1337");
  const [viewerValue, setViewerValue] = useState("");
  const [status, setStatus] = useState<string | null>(null);

  const disabled = isLoading || !isReady || isPending || !isConfigured;

  const summary = useMemo(() => {
    if (!isConfigured) return "Set NEXT_PUBLIC_TREASURY_ADDRESS in .env.";
    if (isLoading) return "Initializing relayer...";
    if (error) return error;
    if (!isReady) return "Relayer not ready.";
    return "Ready to encrypt and submit.";
  }, [isConfigured, isLoading, error, isReady]);

  const handleAction = async (label: string, fn: () => Promise<unknown>) => {
    setStatus(`${label} pending...`);
    try {
      const hash = await fn();
      addItem(label, typeof hash === "string" ? hash : null);
      setStatus(`${label} submitted.`);
    } catch (err) {
      const message = err instanceof Error ? err.message : "Transaction failed.";
      setStatus(message);
    }
  };

  return (
    <GlassPanel className="p-6">
      <div className="flex items-center justify-between">
        <div>
          <h3 className="text-lg font-semibold">Encrypted actions</h3>
          <p className="mt-2 text-sm text-slate-300">{summary}</p>
        </div>
        <Button variant="outline" size="sm" onClick={refresh}>
          Refresh
        </Button>
      </div>

      <div className="mt-6 grid gap-4 lg:grid-cols-2">
        <div className="space-y-3">
          <p className="text-xs uppercase tracking-[0.2em] text-slate-400">
            Encrypted deposit
          </p>
          <Input
            value={depositValue}
            onChange={(event) => setDepositValue(event.target.value)}
            placeholder="Deposit amount"
          />
          <Button
            className="w-full"
            disabled={disabled}
            onClick={() =>
              handleAction("Deposit", async () => {
                const encrypted = await encryptUint64(Number(depositValue));
                await depositEncrypted(encrypted);
              })
            }
          >
            Submit deposit
          </Button>
        </div>
        <div className="space-y-3">
          <p className="text-xs uppercase tracking-[0.2em] text-slate-400">
            Allocation update
          </p>
          <Input
            value={allocationValue}
            onChange={(event) => setAllocationValue(event.target.value)}
            placeholder="Allocation %"
          />
          <Button
            className="w-full"
            disabled={disabled}
            onClick={() =>
              handleAction("Allocation", async () => {
                const encrypted = await encryptUint64(Number(allocationValue));
                await updateAllocation(encrypted);
              })
            }
          >
            Update allocation
          </Button>
        </div>
        <div className="space-y-3">
          <p className="text-xs uppercase tracking-[0.2em] text-slate-400">
            Rebalance simulation
          </p>
          <Input
            value={allocationValue}
            onChange={(event) => setAllocationValue(event.target.value)}
            placeholder="New allocation %"
          />
          <Button
            className="w-full"
            disabled={disabled}
            onClick={() =>
              handleAction("Rebalance", async () => {
                const encrypted = await encryptUint64(Number(allocationValue));
                await rebalance(encrypted);
              })
            }
          >
            Submit rebalance
          </Button>
        </div>
        <div className="space-y-3">
          <p className="text-xs uppercase tracking-[0.2em] text-slate-400">
            Analytics update
          </p>
          <div className="grid gap-2 sm:grid-cols-2">
            <Input
              value={scoreValue}
              onChange={(event) => setScoreValue(event.target.value)}
              placeholder="Score"
            />
            <Input
              value={riskValue}
              onChange={(event) => setRiskValue(event.target.value)}
              placeholder="Risk"
            />
          </div>
          <Button
            className="w-full"
            disabled={disabled}
            onClick={() =>
              handleAction("Analytics", async () => {
                const encryptedScore = await encryptUint64(Number(scoreValue));
                const encryptedRisk = await encryptUint64(Number(riskValue));
                await updateAnalytics(encryptedScore, encryptedRisk);
              })
            }
          >
            Submit analytics
          </Button>
        </div>
        <div className="space-y-3">
          <p className="text-xs uppercase tracking-[0.2em] text-slate-400">
            Confidential memory
          </p>
          <Input
            value={memoryValue}
            onChange={(event) => setMemoryValue(event.target.value)}
            placeholder="Memory slot"
          />
          <Button
            className="w-full"
            disabled={disabled}
            onClick={() =>
              handleAction("Memory", async () => {
                const encrypted = await encryptUint64(Number(memoryValue));
                await storeMemory(encrypted);
              })
            }
          >
            Store memory
          </Button>
        </div>
        <div className="space-y-3">
          <p className="text-xs uppercase tracking-[0.2em] text-slate-400">
            Grant viewer
          </p>
          <Input
            value={viewerValue}
            onChange={(event) => setViewerValue(event.target.value)}
            placeholder="Viewer address"
          />
          <Button
            className="w-full"
            disabled={disabled || !viewerValue}
            onClick={() =>
              handleAction("Grant viewer", async () => {
                if (!viewerValue.startsWith("0x")) {
                  throw new Error("Viewer address must be hex.");
                }
                await grantViewer(viewerValue as Address);
              })
            }
          >
            Grant access
          </Button>
        </div>
      </div>

      <div className="mt-5 text-xs text-slate-400">
        Active wallet: {address ?? "Not connected"}
      </div>
      {status ? <div className="mt-2 text-xs text-slate-200">{status}</div> : null}
    </GlassPanel>
  );
}
