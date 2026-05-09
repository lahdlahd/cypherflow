import Link from "next/link";

export default function HomePage() {
  return (
    <main className="relative overflow-hidden">
      <section className="px-6 pb-24 pt-20">
        <div className="mx-auto max-w-6xl">
          <div className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-4 py-1 text-xs uppercase tracking-[0.2em] text-slate-200">
            Confidential AI Treasury
          </div>
          <h1 className="mt-6 text-balance text-5xl font-semibold leading-tight text-slate-50 md:text-6xl">
            CipherFlow AI Treasury
          </h1>
          <p className="mt-6 max-w-2xl text-lg text-slate-300">
            Institutional-grade treasury management with encrypted allocations,
            AI strategy, and private balance analytics on Zama FHEVM.
          </p>
          <div className="mt-8 flex flex-wrap gap-4">
            <Link
              className="rounded-full bg-sky-300 px-6 py-3 text-sm font-semibold text-slate-900"
              href="/dashboard"
            >
              Launch dashboard
            </Link>
            <Link
              className="rounded-full border border-white/15 px-6 py-3 text-sm font-semibold text-slate-100"
              href="/analytics"
            >
              Explore analytics
            </Link>
          </div>
        </div>
      </section>
      <section className="px-6 pb-20">
        <div className="mx-auto grid max-w-6xl gap-6 md:grid-cols-3">
          <div className="glass-panel rounded-3xl p-6">
            <p className="text-xs uppercase tracking-[0.3em] text-slate-400">
              Privacy layer
            </p>
            <h3 className="mt-3 text-xl font-semibold">Encrypted capital</h3>
            <p className="mt-2 text-sm text-slate-300">
              Holdings, allocations, and insights stay shielded by FHEVM
              encryption on Sepolia.
            </p>
          </div>
          <div className="glass-panel rounded-3xl p-6">
            <p className="text-xs uppercase tracking-[0.3em] text-slate-400">
              AI engine
            </p>
            <h3 className="mt-3 text-xl font-semibold">Treasury intelligence</h3>
            <p className="mt-2 text-sm text-slate-300">
              AI copilots analyze sanitized summaries only, never raw balances.
            </p>
          </div>
          <div className="glass-panel rounded-3xl p-6">
            <p className="text-xs uppercase tracking-[0.3em] text-slate-400">
              Execution
            </p>
            <h3 className="mt-3 text-xl font-semibold">Secure rebalancing</h3>
            <p className="mt-2 text-sm text-slate-300">
              Simulate and submit encrypted transactions with relayer-backed UX.
            </p>
          </div>
        </div>
      </section>
      <div className="pointer-events-none absolute inset-0">
        <div className="absolute left-1/2 top-0 h-[520px] w-[520px] -translate-x-1/2 rounded-full bg-sky-500/10 blur-[160px]" />
        <div className="absolute right-0 top-1/3 h-[420px] w-[420px] rounded-full bg-amber-400/10 blur-[150px]" />
      </div>
    </main>
  );
}
