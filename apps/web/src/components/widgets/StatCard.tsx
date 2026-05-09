"use client";

import { motion } from "framer-motion";
import { GlassPanel } from "./GlassPanel";

export function StatCard({
  label,
  value,
  hint,
}: {
  label: string;
  value: string;
  hint: string;
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 14 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4 }}
    >
      <GlassPanel className="p-6">
        <p className="text-xs uppercase tracking-[0.3em] text-slate-400">
          {label}
        </p>
        <h3 className="mt-4 text-3xl font-semibold text-slate-50">{value}</h3>
        <p className="mt-2 text-sm text-slate-300">{hint}</p>
      </GlassPanel>
    </motion.div>
  );
}
