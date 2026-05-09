"use client";

import { useActionState } from "react";
import { Button } from "../ui/button";
import { Textarea } from "../ui/textarea";
import { GlassPanel } from "./GlassPanel";
import { requestTreasuryAdvice } from "../../../app/actions/treasury";

const initialState = {
  ok: true,
  message:
    "Allocations remain within your policy bands. Consider increasing stable reserve by 6%.",
};

export function ChatPanel() {
  const [state, formAction, isPending] = useActionState(
    requestTreasuryAdvice,
    initialState
  );

  return (
    <GlassPanel className="flex h-[520px] flex-col p-6">
      <div className="flex-1 space-y-4 overflow-y-auto pr-2">
        <div>
          <p className="text-xs uppercase tracking-[0.2em] text-slate-400">
            CipherFlow AI
          </p>
          <p className="mt-2 rounded-2xl border border-white/10 bg-white/5 p-4 text-sm text-slate-200">
            {state.message}
          </p>
        </div>
      </div>
      <form className="mt-4 space-y-3" action={formAction}>
        <Textarea
          name="summary"
          placeholder="Paste sanitized treasury summary to analyze..."
        />
        <Button className="w-full" disabled={isPending}>
          {isPending ? "Analyzing..." : "Send request"}
        </Button>
      </form>
    </GlassPanel>
  );
}
