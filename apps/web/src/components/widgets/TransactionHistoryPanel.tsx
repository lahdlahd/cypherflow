"use client";

import { GlassPanel } from "./GlassPanel";
import { useTxHistory } from "../../hooks/useTxHistory";

export function TransactionHistoryPanel() {
  const { items } = useTxHistory();

  return (
    <GlassPanel className="p-6">
      <h3 className="text-lg font-semibold">Transaction history</h3>
      <div className="mt-6 space-y-4">
        {items.length === 0 ? (
          <p className="text-sm text-slate-400">No transactions yet.</p>
        ) : (
          items.map((item) => (
            <div key={item.id} className="space-y-1">
              <p className="text-sm text-slate-100">{item.title}</p>
              <p className="text-xs text-slate-400">
                {new Date(item.timestamp).toLocaleString()}
              </p>
              {item.hash ? (
                <p className="text-xs text-slate-500">{item.hash}</p>
              ) : null}
            </div>
          ))
        )}
      </div>
    </GlassPanel>
  );
}
